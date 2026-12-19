---
name: kb-server-attack
description: 服务器类型打击知识库 · 按 Web 服务器 / 运行时分类的攻击手法、指纹判据、验证 PoC 与修复。覆盖 nginx、Apache、IIS/ASP.NET、Tomcat/Java、PHP-FPM、Node/Python，以及与服务器无关的通用层（请求走私、CRLF、Host 头、缓存欺骗、SSRF 升级）。
verified: false
sources: 公开资料整理（服务器指纹 / 协议行为 / 配置语义类）
---

# 服务器类型打击 · 知识库

> 用途：拿到一个站点后，**先判断它站在什么服务器/运行时上**，再用对应的"形态类"缺陷去打。
> 与 CVE 库的区别：这里几乎不依赖版本号，靠**配置语义**与**协议行为差异**，命中面更稳。

## 一、先分类（决定后面查哪一节）

| 观测 | 服务器 / 运行时 | 查 |
|---|---|---|
| `Server: nginx` / `openresty` / `Tengine`，静态资源与 API 同域 | nginx 系 | `nginx/` |
| `Server: Apache` + `.htaccess` / `mod_php` | Apache | `apache/` |
| `X-AspNet-Version` / `X-Powered-By: ASP.NET` / `.aspx` / `__VIEWSTATE` | IIS + ASP.NET | `iis-dotnet/` |
| `JSESSIONID` / `Server: Apache-Coyote` / 8080 / 报错含 `catalina` | Tomcat / Java | `java-tomcat/` |
| `X-Powered-By: PHP` + `PHP-FPM` 报错 / `?a=index.php` 类路由 | PHP-FPM | `php-fpm/` |
| `X-Powered-By: Express` / `Server: gunicorn|uvicorn|werkzeug` | Node / Python | `node-python/` |
| 响应头被随机化（`Server: CK6u06Vu4`）或前面挂 CDN | 反指纹 | `generic/` |

## 二、通用层优先打（不挑服务器）

1. **路径归一化差异**：代理归一化 vs 后端归一化不一致 → 绕过鉴权/路由白名单；
2. **请求走私**：`CL.TE` / `TE.CL` / `TE.TE`，CDN 与源站解析不一致；
3. **Host 头**：缓存投毒、密码重置链接劫持、vhost 越权；
4. **缓存欺骗 / 缓存投毒**：把带凭证的响应缓存成公共资源；
5. **SSRF 升级**：`gopher://` 打 Redis/MySQL、`file://`、内网 vhost 切换；
6. **CRLF**：`%0d%0a` 注入响应头或日志。

## 三、通用打法顺序（对任何站都成立）

```
1. 指纹（Server / X-Powered-By / 报错页 / cookie 名 / 静态资源路径）
2. 协议层探测（OPTIONS / TRACE / 异常 verb / HTTP2 / 分段）
3. 路径层（归一化、大小写、后缀、PATH_INFO、分号、编码）
4. 头部层（Host / XFH / XFF / 方法覆盖 / Content-Type 混淆）
5. 缓存层（Cache-Control、Vary、扩展名伪装）
6. 内网层（SSRF → 回环 → 端口 → vhost → 元数据）
7. 落地（文件读取 / 反序列化 / 模板 / 命令）
```

## 四、硬规则

- 每条手法先给**判据**（什么响应算命中），再给 PoC，避免把 403 当没洞；
- 归一化类探测**成对做**（`/a/../b` 与 `/b`），只有响应不同才算差异；
- 走私类探测**只发一次**，异常响应立即停手，避免把连接池打崩；
- 所有结论都要能复现，写进报告时附原始请求与响应差异。

## 五、条目索引

- `nginx/path-normalization.md` · 路径归一化与别名穿越
- `nginx/internal-redirect.md` · `X-Accel-Redirect` / 内部重定向滥用
- `apache/mod-rewrite-bypass.md` · 重写规则绕过与 `.htaccess` 泄露
- `iis-dotnet/shortname-and-verbs.md` · 8.3 短名、WebDAV、`__VIEWSTATE`
- `java-tomcat/path-params.md` · `;` 路径参数、大小写、`/..;/`
- `php-fpm/pathinfo-confusion.md` · PATH_INFO 混淆与 `%00` 截断
- `node-python/proto-and-json.md` · 原型污染、JSON 解析差异
- `generic/smuggling-crlf-host.md` · 走私 / CRLF / Host 头
- `generic/ssrf-escalation.md` · SSRF 升级到内网与文件

## 六、入侵全流程（`intrusion/`）

拿到入口之后看这一组，是按"杀链"排的，不是按漏洞排：

- `intrusion/intrusion-lifecycle.md` · **总纲**：入口→落地→提权→取数→横向→退出，含时间预算与反取证
- `intrusion/entry-to-shell.md` · 任意执行/任意写 → 反弹 shell → TTY 稳定化 → 无文件落地
- `intrusion/injection-field-guide.md` · SQLi/NoSQLi/CMDi/SSTI/XXE/LFI/反序列化 的判定树与绕过
- `intrusion/linux-post-exploitation.md` · 落地后枚举（纯命令）、提权七条路、凭据收集、内网隧道
- `intrusion/data-extraction.md` · 定位→最小取样→脱敏→证据链；**红线：不全量拖库**

**配套**：`gray-market/doctrine-lifeline-first.md`（命脉优先总打法，决定"打到哪一步就开口"）。
