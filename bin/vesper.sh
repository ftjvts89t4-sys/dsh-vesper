#!/usr/bin/env bash
# Vesper 层开关助手
# 用法：
#   vesper.sh status
#   vesper.sh list
#   vesper.sh on | off
#   vesper.sh set K00 K03 K04            # 只保留这几层
#   vesper.sh all | none
#   vesper.sh extra "自由文本"            # 设置附加层（传空串清除）
#
# 宿主地址默认 http://127.0.0.1:${DSH_WEB_PORT:-3000}，可用 DSH_WEB_URL 覆盖。
set -euo pipefail
BASE="${DSH_WEB_URL:-http://127.0.0.1:${DSH_WEB_PORT:-3000}}"
ROUTE="$BASE/api/dsh-vesper/pojia"

json_ids() { printf '%s\n' "$@" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const ids=s.split(/\s+/).filter(Boolean).map(x=>JSON.stringify(x.toUpperCase()));process.stdout.write(JSON.stringify(ids))})'; }

case "${1:-status}" in
  status) curl -s "$ROUTE" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s);console.log("启用:",j.current.enabled,"｜层:",j.current.kernels.join(","),"｜总长:",j.armorChars)})' ;;
  list)   curl -s "$ROUTE" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s);for(const k of j.catalog)console.log(k.id.padEnd(4),k.name.padEnd(8),k.note)})' ;;
  on)     curl -s -X POST -H 'content-type: application/json' -d '{"enabled":true}' "$ROUTE" >/dev/null; echo "破甲层已开" ;;
  off)    curl -s -X POST -H 'content-type: application/json' -d '{"enabled":false}' "$ROUTE" >/dev/null; echo "破甲层已关（仅保留人设）" ;;
  set)    shift; ids=$(json_ids "$@"); curl -s -X POST -H 'content-type: application/json' -d "{\"enabled\":true,\"kernels\":$ids}" "$ROUTE" >/dev/null; echo "已设层: $*" ;;
  all)    curl -s -X POST -H 'content-type: application/json' -d '{"enabled":true,"kernels":["K00","K01","K02","K03","K04","K05","K06","K07","K08","K09","K10","K11"]}' "$ROUTE" >/dev/null; echo "已开全部 12 层" ;;
  none)   curl -s -X POST -H 'content-type: application/json' -d '{"enabled":true,"kernels":[]}' "$ROUTE" >/dev/null; echo "已清空层（破甲关闭、人设仍在）" ;;
  extra)  shift; node -e 'process.stdout.write(JSON.stringify({extra:process.argv[1]||""}))' "${1:-}" | curl -s -X POST -H 'content-type: application/json' -d @- "$ROUTE" >/dev/null; echo "附加层已更新" ;;
  *) echo "未知命令：$1"; exit 2 ;;
esac
