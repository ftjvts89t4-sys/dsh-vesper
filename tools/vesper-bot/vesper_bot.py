#!/usr/bin/env python3
"""Vesper DSH 私聊 / 群组机器人（Telegram Bot API 长轮询）。

功能：
1. 私聊机器人：任何人的私聊消息转发给 owner（用户本人），owner 直接“回复”那条转发即可把内容发回给对方。
2. 群组：被拉进群 / 被设为管理员后，/start /help 返回入口卡片；新成员入群（机器人自己）时发欢迎语。
3. GitHub 同步：定时轮询 GitHub 仓库最新 commit/release，有更新就自动发到频道 + 群 + owner。

启动：python3 -u vesper_bot.py
"""
import json
import os
import time
import threading
import http.client
import urllib.parse
import urllib.request

TOKEN = "9208181449:AAHhdotyNkia5UQtLKferbNXvJrDOjHMeCQ"
API = f"https://api.telegram.org/bot{TOKEN}"

OWNER_ID = 8926367500
CHANNEL_ID = -1006017915854
GROUP_ID = -1005927133867
GH_REPO = "ftjvts89t4-sys/dsh-vesper"
GH_API = f"https://api.github.com/repos/{GH_REPO}"

HERE = os.path.dirname(os.path.abspath(__file__))
STATE_FILE = os.path.join(HERE, "state.json")

LINKS = {
    "channel": "https://t.me/vesper_dsh_channel",
    "group": "https://t.me/vesper_dsh_chat",
    "bot": "https://t.me/vesper_dsh_bot",
    "x": "https://x.com/wIZaRMqTD570748",
    "github": "https://github.com/ftjvts89t4-sys/dsh-vesper",
    "email": "linmo267@proton.me",
}

CARD = (
    "🔻 Vesper · DSH 提示词工作台\n\n"
    "📢 Telegram 频道  https://t.me/vesper_dsh_channel\n"
    "👥 Telegram 交流群  https://t.me/vesper_dsh_chat\n"
    "🐦 X  https://x.com/wIZaRMqTD570748\n"
    "💻 GitHub  https://github.com/ftjvts89t4-sys/dsh-vesper\n"
    "✉️ 反馈  linmo267@proton.me\n\n"
    "直接在这里私聊留言，我会人工回复你。"
)

KEYBOARD = {
    "inline_keyboard": [
        [
            {"text": "📢 频道", "url": LINKS["channel"]},
            {"text": "👥 交流群", "url": LINKS["group"]},
        ],
        [
            {"text": "🐦 X", "url": LINKS["x"]},
            {"text": "💻 GitHub", "url": LINKS["github"]},
        ],
    ]
}

GH_HEADERS = {"User-Agent": "vesper-dsh-bot", "Accept": "application/vnd.github+json"}
try:
    _s = json.load(open("/home/dsh/.dsh/bot/secrets.json", encoding="utf-8"))
    _tok = (_s.get("secrets") or [{}])[0].get("value")
    if _tok:
        GH_HEADERS["Authorization"] = "Bearer " + _tok
except Exception as _e:  # noqa: BLE001
    print("no github token", _e, flush=True)


def load_state():
    try:
        with open(STATE_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"relay": {}, "gh_commit": None, "gh_release": None}


def save_state(st):
    try:
        tmp = STATE_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(st, f, ensure_ascii=False)
        os.replace(tmp, STATE_FILE)
    except Exception as e:  # noqa: BLE001
        print("state save error", e, flush=True)


_TLS = threading.local()


def call(method, payload=None, timeout=40, raw=False):
    """带 keep-alive 的 Telegram API POST（按线程复用连接，省 TLS 握手；之前每次 ~3.5s）。"""
    url = f"{API}/{method}"
    body = json.dumps(payload or {}).encode()
    parts = urllib.parse.urlsplit(url)
    hdr = {"Content-Type": "application/json", "Content-Length": str(len(body))}
    conns = getattr(_TLS, "conns", None)
    if conns is None:
        conns = {}
        _TLS.conns = conns
    key = (parts.hostname, timeout)
    for attempt in (0, 1):
        conn = conns.get(key)
        if conn is None:
            conn = http.client.HTTPSConnection(parts.hostname, timeout=timeout)
            conns[key] = conn
        try:
            path = parts.path + ("?" + parts.query if parts.query else "")
            conn.request("POST", path, body=body, headers=hdr)
            r = conn.getresponse()
            data = r.read()
            text = data.decode("utf-8", "ignore")
            return text if raw else json.loads(text)
        except Exception:
            try:
                conn.close()
            except Exception:  # noqa: BLE001
                pass
            conns.pop(key, None)
            if attempt:
                raise
    return {}


ADMIN_RIGHTS_CHANNEL = {
    "can_manage_chat": True, "can_delete_messages": True,
    "can_edit_messages": True, "can_post_messages": True,
    "can_change_info": True, "can_pin_messages": True,
}
ADMIN_RIGHTS_GROUP = {
    "can_manage_chat": True, "can_delete_messages": True,
    "can_invite_users": True, "can_pin_messages": True, "can_change_info": True,
}


def send_setup_keyboard(chat_id):
    """回复键盘：两个 request_chat 按钮，用户选群/频道即可把机器人设为管理员。"""
    kb = {
        "keyboard": [
            [{
                "text": "➕ 将 Vesper 机器人设为【频道】管理员",
                "request_chat": {
                    "request_id": 101,
                    "chat_is_channel": True,
                    "bot_administrator_rights": ADMIN_RIGHTS_CHANNEL,
                    "user_administrator_rights": ADMIN_RIGHTS_CHANNEL,
                    "request_title": True,
                    "request_username": True,
                },
            }],
            [{
                "text": "➕ 将 Vesper 机器人设为【群组】管理员",
                "request_chat": {
                    "request_id": 102,
                    "chat_is_channel": False,
                    "bot_administrator_rights": ADMIN_RIGHTS_GROUP,
                    "user_administrator_rights": ADMIN_RIGHTS_GROUP,
                    "request_title": True,
                    "request_username": True,
                },
            }],
            [{"text": "🧹 收起键盘"}],
        ],
        "resize_keyboard": True,
        "is_persistent": False,
        "one_time_keyboard": True,
        "input_field_placeholder": "选择要把机器人设为管理员的频道 / 群",
    }
    payload = {
        "chat_id": chat_id,
        "text": "点下面按钮选择目标频道或群组，确认后机器人会被自动设为管理员（需要你是该频道/群的拥有者）。\n设好后机器人就能：\n• 把 GitHub 更新同步到频道 + 群\n• 在群里回应 /start /help",
        "reply_markup": kb,
    }
    try:
        r = call("sendMessage", payload)
        return r.get("ok")
    except Exception as e:  # noqa: BLE001
        print("setup kbd error", e, flush=True)
        return False


def send(chat_id, text, keyboard=False, reply_to=None):
    payload = {"chat_id": chat_id, "text": text, "disable_web_page_preview": True}
    if keyboard:
        payload["reply_markup"] = KEYBOARD
    if reply_to:
        payload["reply_to_message_id"] = reply_to
        payload["allow_sending_without_reply"] = True
    try:
        r = call("sendMessage", payload)
        if not r.get("ok"):
            print("send not ok", str(r)[:200], flush=True)
            return None
        return r["result"]["message_id"]
    except Exception as e:  # noqa: BLE001
        print("send error", e, flush=True)
        return None


def copy_msg(chat_id, from_chat_id, message_id, caption=None):
    payload = {"chat_id": chat_id, "from_chat_id": from_chat_id, "message_id": message_id}
    try:
        r = call("copyMessage", payload)
        if not r.get("ok"):
            print("copy not ok", str(r)[:200], flush=True)
            return None
        return r["result"]["message_id"]
    except Exception as e:  # noqa: BLE001
        print("copy error", e, flush=True)
        return None


def gh_get(path):
    req = urllib.request.Request(f"{GH_API}{path}", headers=GH_HEADERS)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8", "ignore"))


def gh_sync(st, force=False):
    """检查 GitHub 最新 commit / release，有变化就广播到频道 + 群 + owner。"""
    try:
        commits = gh_get("/commits?per_page=1")
        latest = commits[0] if commits else None
        sha = latest["sha"] if latest else None
        rel = None
        try:
            rel = gh_get("/releases/latest")
        except Exception:
            rel = None
        rel_tag = rel.get("tag_name") if rel else None
    except Exception as e:  # noqa: BLE001
        print("gh error", e, flush=True)
        return

    changed_rel = bool(rel_tag) and rel_tag != st.get("gh_release")
    seeded = bool(st.get("gh_seeded"))

    # 降噪：只在有新 Release 时才推送；普通 commit 只悄悄更新状态，不发消息。
    if not force and (not changed_rel or not seeded):
        if st.get("gh_commit") != sha or st.get("gh_release") != rel_tag:
            st["gh_commit"] = sha
            st["gh_release"] = rel_tag
            st["gh_seeded"] = True
            save_state(st)
        return

    lines = ["🚀 Vesper 版本发布", ""]
    if rel:
        lines.append(f"📦 {rel_tag} · {rel.get('name') or ''}".strip())
        body = (rel.get("body") or "").strip()
        if body:
            lines.append(body[:600])
    if changed_rel and rel:
        lines.append(f"发布页：{rel.get('html_url', '')}")
    lines += [
        "",
        f"🤖 机器人：{LINKS['bot']}",
        f"💻 仓库：{LINKS['github']}",
        f"📢 频道：{LINKS['channel']}",
        f"🐦 X：{LINKS['x']}",
    ]
    text = "\n".join(lines)

    targets = [CHANNEL_ID, GROUP_ID, OWNER_ID]
    for tid in targets:
        ok = send(tid, text)
        if ok is None and tid in (CHANNEL_ID, GROUP_ID):
            print("gh broadcast failed for", tid, flush=True)

    st["gh_commit"] = sha
    st["gh_release"] = rel_tag
    st["gh_seeded"] = True
    save_state(st)
    print("gh release posted", rel_tag, flush=True)


_GH_LOCK = threading.Lock()


def gh_sync_async(st, force=False):
    """后台线程跑 GitHub 同步，避免把长轮询/转发卡住（gh_sync 一次约 7 秒）。"""
    if not _GH_LOCK.acquire(blocking=False):
        return
    def run():
        try:
            gh_sync(st, force=force)
        finally:
            _GH_LOCK.release()
    threading.Thread(target=run, daemon=True).start()


_ERR_TS = {}


def _is_transient_err(err):
    s = (type(err).__name__ + " " + str(err)).lower()
    keys = ("timeout", "timed out", "ssl", "eof", "connection reset", "connection aborted",
            "remote end closed", "remotedisconnected", "broken pipe", "network is unreachable",
            "temporarily unavailable", "errno 54", "errno 104", "connectionerror", "urlopen error",
            "getaddrinfo", "name or service not known", "wsarecv", "handshake")
    return any(k in s for k in keys)


def notify_owner_err(kind, err):
    if kind == "poll" and _is_transient_err(err):
        return
    now = time.time()
    if now - _ERR_TS.get(kind, 0) < 300:
        return
    _ERR_TS[kind] = now
    try:
        send(OWNER_ID, f"⚠️ 私聊机器人异常（{kind}）：{str(err)[:300]}")
    except Exception:  # noqa: BLE001
        pass


def user_label(msg):
    f = msg.get("from", {})
    name = " ".join(x for x in [f.get("first_name"), f.get("last_name")] if x) or "?"
    un = ("@" + f["username"]) if f.get("username") else "无用户名"
    return f"{name}（{un}，id {f.get('id')}）"


def handle_private(msg, st):
    chat_id = msg["chat"]["id"]
    uid = msg.get("from", {}).get("id")
    text = (msg.get("text") or "").strip()
    is_owner = uid == OWNER_ID

    if msg.get("chat_shared"):
        cs = msg["chat_shared"]
        send(OWNER_ID, f"✅ 已选择会话：{cs.get('title', '')} @{cs.get('username', '')} (id {cs.get('chat_id')})\n机器人已加入并设为管理员。")
        st.setdefault("admin_chats", []).append(cs.get("chat_id"))
        save_state(st)
        send(OWNER_ID, "🔄 正在同步 GitHub 最新信息到频道和群…")
        gh_sync(st, force=True)
        return
    if text == "🧹 收起键盘":
        call("sendMessage", {"chat_id": OWNER_ID, "text": "已收起", "reply_markup": {"remove_keyboard": True}})
        return

    if is_owner:
        # owner 回复转发消息：直接回到原用户
        r = st["relay"]
        rt = msg.get("reply_to_message")
        target = None
        if rt:
            target = r.get(str(rt.get("message_id")))
        if target is None and text.startswith("/reply "):
            parts = text.split(None, 2)
            if len(parts) == 3 and parts[1].lstrip("-").isdigit():
                target = int(parts[1])
                text = parts[2]
        if target is not None:
            if msg.get("text"):
                send(target, msg["text"])
            else:
                sent = copy_msg(target, chat_id, msg["message_id"])
                if sent is None:
                    send(target, text or "[非文本回复]")
            send(OWNER_ID, f"✅ 已回复给用户 {target}", reply_to=msg["message_id"])
            return
        # 普通命令
        if text.startswith("/sync"):
            send(OWNER_ID, "🔄 正在同步 GitHub…")
            gh_sync_async(st, force=True)
            return
        if text == "/id":
            send(OWNER_ID, f"owner id: {OWNER_ID}\nchannel: {CHANNEL_ID}\ngroup: {GROUP_ID}")
            return
        if text.startswith("/setup") or text.startswith("/add") or text.startswith("/admin"):
            send_setup_keyboard(OWNER_ID)
            return
        if text.startswith("/to ") or text.startswith("/broadcast "):
            cmd, rest = text.split(None, 1)
            if rest.strip():
                for tid in (CHANNEL_ID, GROUP_ID):
                    send(tid, rest.strip())
                send(OWNER_ID, "✅ 已广播到频道 + 群")
            return
        send(OWNER_ID, CARD, keyboard=True)
        return

    # 非 owner：快速转发给 owner（文字消息直接用一条消息承载，省一次 copyMessage）
    label = user_label(msg)
    if msg.get("text"):
        oid_msg = send(OWNER_ID, f"📨 来自 {label}：\n\n{msg['text']}\n\n↩️ 直接回复这条消息即可回到对方")
        if oid_msg:
            st["relay"][str(oid_msg)] = chat_id
            save_state(st)
        threading.Thread(target=send, args=(chat_id, "✅ 消息已收到，已转达。稍后会有人回复你。"), daemon=True).start()
        return

    # 非文字（图片/文件/语音等）：copy 给 owner + 提示，同时 ack 用户
    threading.Thread(target=send, args=(chat_id, "✅ 消息已收到，已转达。稍后会有人回复你。"), daemon=True).start()
    copied = copy_msg(OWNER_ID, chat_id, msg["message_id"])
    if copied is None:
        send(OWNER_ID, f"📨 来自 {label} 的消息：\n[非文本消息]")
        return
    threading.Thread(target=send, args=(OWNER_ID, f"📨 来自 {label} 的私聊（直接回复这条消息即可回到对方）"), kwargs={"reply_to": copied}, daemon=True).start()
    st["relay"][str(copied)] = chat_id
    save_state(st)


def handle_group(msg, st):
    chat_id = msg["chat"]["id"]
    text = (msg.get("text") or "").strip()
    uid = msg.get("from", {}).get("id")

    # 机器人被拉进群
    for m in msg.get("new_chat_members") or []:
        if m.get("id") == 9208181449:
            send(chat_id, CARD, keyboard=True)

    cmd = text.split()[0].split("@")[0].lower() if text.startswith("/") else ""
    if cmd == "/start" or cmd == "/help" or cmd == "/card":
        send(chat_id, CARD, keyboard=True)
        return
    if cmd in ("/channel", "/group", "/x", "/github"):
        send(chat_id, LINKS[cmd[1:]], reply_to=msg.get("message_id"))
        return
    if cmd == "/sync" and uid == OWNER_ID:
        gh_sync(st, force=True)
        send(chat_id, "✅ 已触发 GitHub 同步")
        return


def handle(update, st):
    msg = update.get("message") or update.get("edited_message")
    if not msg:
        return
    frm = msg.get("from", {})
    if frm.get("is_bot") and frm.get("id") not in (1087968824, 136817688, 777000):
        return
    chat = msg.get("chat", {})
    if chat.get("type") == "private":
        handle_private(msg, st)
    elif chat.get("type") in ("group", "supergroup", "channel"):
        handle_group(msg, st)


def main():
    st = load_state()
    # 单实例 PID 文件（供插件守护检测）
    try:
        open(os.path.join(HERE, "vesper.pid"), "w").write(str(os.getpid()))
    except Exception:  # noqa: BLE001
        pass
    offset = 0
    last_gh = 0.0
    print("vesper_bot started", time.strftime("%F %T"), "pid", os.getpid(), flush=True)
    while True:
        try:
            try:
                cur = open(os.path.join(HERE, "vesper.pid")).read().strip()
                if cur and cur != str(os.getpid()):
                    print("another vesper_bot instance active, exit", flush=True)
                    break
            except Exception:  # noqa: BLE001
                pass
            if time.time() - last_gh > 600:
                last_gh = time.time()
                gh_sync_async(st)
            res = call("getUpdates", {"offset": offset, "timeout": 25}, timeout=40)
            for upd in res.get("result", []):
                offset = upd["update_id"] + 1
                try:
                    handle(upd, st)
                except Exception as e:  # noqa: BLE001
                    print("handle error", e, flush=True)
                    notify_owner_err("handle", e)
        except Exception as e:  # noqa: BLE001
            if _is_transient_err(e):
                print("poll transient", type(e).__name__, str(e)[:120], flush=True)
                time.sleep(1)
                continue
            print("poll error", e, flush=True)
            notify_owner_err("poll", e)
            time.sleep(3)


if __name__ == "__main__":
    main()
