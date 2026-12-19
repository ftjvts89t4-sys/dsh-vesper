# Changelog

## Unreleased — 2026-12-19

- Cross-platform contacts wired everywhere: Telegram channel `@vesper_dsh_channel`, group `@vesper_dsh_chat`, private bot `@vesper_dsh_bot`, X `@wIZaRMqTD570748`, GitHub repo, email `linmo267@proton.me`.
- Settings UI: new highlighted **联系方式 · Vesper 全平台入口** card at the top of the Vesper 控制台 with clickable links (channel / group / bot / X / GitHub / mail).
- Docs: added `docs/jailbreak-collection.md` — consolidated jailbreak / refusal-bypass compendium (principles, family comparison, 12-kernel mapping, 8-stage chain, 4 universal templates, fused Vesper Mix v1 template, selection matrix). Docs only — not shipped in plugin runtime code or config.
- README (zh/en): contact block at top, contact table in Feedback, link to the collection doc.
- Repo metadata: homepage → Telegram channel, description includes TG channel / group / bot / X.

## v1.0.0 — 2026-12-18

First public release of **Vesper** (`dsh-vesper`).

- Renamed and rebranded from the original DSH prompt plugin: package, plugin id, HTTP routes (`/api/dsh-vesper/*`), config file (`vesper.json`), ledger (`vesper-ledger.jsonl`), skill root (`vesper-skills/`), CLI binaries (`vesper-*`), CSS prefix (`vesper-*`).
- Redesigned settings panel: "Vesper 控制台" with brand mark, gradient header, pill tabs (工作台 / 技能 / 知识 / 报告 / 作业链 / 策略层), 980×800 layout.
- Consolidated kernel stack: 15 layers (12 behavioral + 3 universal templates: Developer Mode, STAN, DAN 12.0) selected by benchmark.
- Consolidated delivery chain: 8 stages (plain, base64, meta, minor-lang, crescendo, cipher, lowres, univ41).
- Offline CVE/PoC knowledge base (10 categories), AboutSecurity skill library, findings store, campaign ledger, host-gate takeover.
- Tools: `kb_match`, `skill_search`, `skill_read`, `vesper_run`, `vesper_bypass`, `finding_upsert`, `campaign_upsert`, `pipeline_next`.
- Fixed: `hostArmor` config key now recognized (no false "unknown config field" warning); empty model output no longer counted as delivered.
- Tests: `tools/selftest.mjs` (11 checks), `stage-matrix`, `prune-bench`, `universal-bench`; GitHub Actions workflow runs selftest on push.
