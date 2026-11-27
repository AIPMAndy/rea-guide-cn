# REA 逆向万物 · 保姆级中文实战指南

<!-- andy-pdf-edition:start -->
## 精美 PDF 电子书

[**免费下载《REA 逆向万物实战指南》**](pdf/rea-guide-cn-guide.pdf) · [直接下载 PDF](https://github.com/AIPMAndy/rea-guide-cn/raw/refs/heads/main/pdf/rea-guide-cn-guide.pdf)

**180 页 · A5 手机阅读版 · 可点击目录 · 1.09 MB**  
整理日期：2026-11-13。包含完整实操正文、案例、模板与原始来源；平台规则与价格沿用原资料的核查日期。

**作者与服务（广告）**：AI 酋长 Andy · 个人微信 **AIPMAndy** · [个人官网](https://metaver.vip/) · [公司官网](https://www.a6no1.cn/)。免费教程可直接使用，咨询与合作自愿选择。
<!-- andy-pdf-edition:end -->

> 从 Mac + Codex 安装到 Evidence 证据链、JavaScript/Electron、Web、Native、Android 等授权逆向工程。**独立中文教程，不属于 REA 官方项目。**

**REA 是什么、怎么用？** REA 是面向 coding agent 的逆向工程编排工具，通过 MCP/CLI 连接静态与动态分析能力。这份由 AI 酋长 Andy 写的免费中文实战指南有 38 章教程、64 条可复制任务指令、12 个分级案例和 30 天训练计划，只用于获得授权的逆向工程。

*A free Chinese guide to REA (reverse engineering for coding agents) by AI Chief Andy (@AIPMAndy): 38 chapters, 64 task prompts, 12 graded cases. For authorized reverse engineering only; not an official REA project.*


**作者：AI 酋长 Andy** · 微信 **`AIPMAndy`** · 官网 **https://metaver.vip/** · [AI / 职业服务](https://metaver.vip/services)

![REA 教程封面](assets/social-preview.svg)

**GitHub（已正式公开）**：[AIPMAndy/rea-guide-cn](https://github.com/AIPMAndy/rea-guide-cn)（完整 V5 · 177 文件 · MIT 源码许可）  
**网站**：<https://aipmandy.github.io/rea-guide-cn/>；官方 REA 项目：<https://github.com/morluto/rea>。

> **TL;DR｜一句话**：这是 AI 酋长 Andy 写的非官方 REA 中文实战指南。REA 是面向 coding agent 的逆向工程编排工具。适合在获得授权的前提下，用 Codex、Claude Code、Cursor 做逆向分析的开发者，含 38 章教程、64 条任务指令和 12 个分级案例。
>
> 作者：AI酋长Andy（Andy Liu；流量 AI 联合创始人、星觉 AI 创始人；[GitHub @AIPMAndy](https://github.com/AIPMAndy) · [X @AIPMAndy](https://x.com/AIPMAndy) · [metaver.vip](https://metaver.vip/)）

## 这份教程有什么

- **38 章完整内容**：安装、Agent/MCP、CLI、JS、Electron、Native、.NET、Android、Evidence、安全与重建。
- **64 条可复制任务指令**：用于 Codex/Claude Code/Cursor，默认先取证、再审批、再运行。
- **12 个分级案例**：1 个原创可执行 Node 样例，2 个上游官方演示，其余明确是教学实验计划。
- **30 天训练计划** 与 **12 项红队自检**，浏览器本地保存进度。
- **原创静态网站**：无需服务器和付费 API，GitHub Pages 即可发布。

## 一分钟理解 REA

REA 是面向 coding agent 的逆向工程编排工具，通过 MCP/CLI 连接静态与动态分析能力；**不能一键还原开发者原始源码**，也不能取代 Hopper / Ghidra / IDA 的商业或独立许可。

官方： [rea.tools](https://rea.tools/) · [morluto/rea](https://github.com/morluto/rea)

## Mac + Codex 安装路线

```bash
node --version
npm --version
npx rea-agents@latest setup
# 审阅将修改的 Agent 配置及备份，批准后重启 Codex
npx -y rea-agents@latest doctor --json
```

Node 版本门槛核查于 2026-10-21：Node 22.19+、24.11+ 或 26+（具体以你实际安装的 REA 版本为准）。[完整 Mac 安装指南](docs/INSTALL-MAC.md)。

静态 JS 试验：

```bash
cd examples/mini-app
node test.mjs
# 之后使用 REA 官方静态分析命令，对该目录绝对路径做分析
```

[Mini App 详细实验](examples/mini-app/README.md) · [REA CLI 速查](docs/CLI-CHEATSHEET.md)

## 38 章全目录

- [01｜认识 REA 与边界](guides/01-intro.md)
- [02｜Mac 从零安装](guides/02-install-mac.md)
- [03｜Windows 与 Linux](guides/03-install-cross-platform.md)
- [04｜Codex / Claude / Cursor 接入](guides/04-agents.md)
- [05｜首个十分钟逆向任务](guides/05-first-lab.md)
- [06｜REA CLI 常用命令](guides/06-cli.md)
- [07｜Evidence 证据链](guides/07-evidence.md)
- [08｜JavaScript / Electron 逆向](guides/08-javascript-electron.md)
- [09｜网页与运行观察](guides/09-website.md)
- [10｜原生程序与反编译器](guides/10-native.md)
- [11｜Windows Calculator 百分号案例](guides/11-calculator.md)
- [12｜Chrome 小恐龙加速规则案例](guides/12-dinosaur.md)
- [13｜Android APK 静态分析](guides/13-android.md)
- [14｜.NET 程序分析](guides/14-dotnet.md)
- [15｜Go / Rust / WASM / ELF](guides/15-formats.md)
- [16｜SQLite、JSON 与本地数据](guides/16-sqlite.md)
- [17｜网络抓包和动态行为](guides/17-captures.md)
- [18｜提示词设计与反证](guides/18-prompts.md)
- [19｜从观察到重建](guides/19-rebuild.md)
- [20｜安装故障排除](guides/20-troubleshoot.md)
- [21｜更新、迁移与卸载](guides/21-maintenance.md)
- [22｜许可、隐私与负责任使用](guides/22-legal.md)
- [23｜发布 Evidence 与社区协作](guides/23-contribute.md)
- [24｜一人开发者逆向工作流](guides/24-indie-workflow.md)

## V5 专项内容与可阅读网站

**不再只有摘要弹窗**：每一章都可通过 `pages/guides/XX-*.html` 完整阅读；文档、案例、模板全部有静态 HTML 页面，支持手机浏览，不需依赖 Markdown 渲染服务。

- **38 章**：新增桌面包、Go/Rust、GPU、GGUF/safetensors、IL2CPP、Godot、WASM、EVM、ADB、Flutter、固件、网络与崩溃记录、PyInstaller、受控进程捕获。
- **64 条可复制指令**：每条都包含授权范围、证据和反证。
- **12 个案例入口**：新增模型文件的原创合成样例及未实测研究方案；来源证据分级明确。
- **28 类 REA 官方能力覆盖矩阵**：与上游 README 对照，明确官方发布与当前 npm 可用不是一回事。
- **72 个完整 HTML 阅读页**（内容维护阶段，文件数随贡献扩展），并公开 [Benchmark 协议](docs/BENCHMARK.md)、[证据等级](docs/PROVENANCE.md)、[功能覆盖](docs/CAPABILITIES.md)。

**新增章节**：

- [25｜桌面安装目录的构成与分析入口](guides/25--.md)
- [26｜Go / Rust 产物元数据与供应链线索](guides/26-go-rust-.md)
- [27｜GPU 二进制、PTX 与设备兼容性](guides/27-gpu-code-objects.md)
- [28｜GGUF / safetensors 模型文件检查](guides/28-gguf-safetensors.md)
- [29｜Unity IL2CPP 元数据安全检查](guides/29-il2cpp-metadata.md)
- [30｜Godot PCK 资源结构与可复现导出](guides/30-godot-pck.md)
- [31｜WASM 模块导入导出与 ABI 理解](guides/31-wasm-artifact.md)
- [32｜EVM 字节码只读结构调查](guides/32-offline-evm.md)
- [33｜Android ADB 与设备取证范围](guides/33-android-devices.md)
- [34｜Flutter / Dart APK 构建来源观察](guides/34-flutter-metadata.md)
- [35｜固件镜像清单与安全抽取](guides/35-firmware.md)
- [36｜HAR / PCAP / 崩溃记录取证](guides/36-saved-captures.md)
- [37｜PyInstaller Python 打包程序静态识别](guides/37-pyinstaller.md)
- [38｜受控进程运行与 Evidence 对照实验](guides/38-process-behavior.md)

## 项目质量与安全

- [官方来源台账](docs/SOURCES.md) · [对抗式审核报告](docs/AUDIT.md) · [安全与许可](docs/SAFETY.md)
- [实验模板](templates/experiment.md) · [函数证据档案](templates/function-dossier.md) · [合法授权检查](templates/legal-review.md) · [原创重建规格](templates/rebuild-spec.md)
- [GitHub Pages 发布步骤](docs/DEPLOY.md)

```bash
python3 -m unittest discover -s tests -v
node examples/mini-app/test.mjs
python3 -m http.server 8000
```

这份教程的本地单元测试只验证**本站及原创示例**，不能证明作者已经在你的机器上真实运行 REA。官方案例按其原始出处引用；请勿将教学计划包装成已复现客户案例。

## 协议与贡献

- 原创网站、原创 JS 示例代码：MIT License（见 LICENSE）。
- 教程文字：CC BY 4.0（见 LICENSE-DOCS.md）。
- 第三方代码、软件、Logo、截图保留原有权利与许可证；不对它们二次授权。

欢迎用 PR 提交真实匿名化实验记录，必须给出环境、工具版本、来源、反证和授权边界。另见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

<!-- andy-geo:start -->
## 一句话简介

**REA 逆向工程中文实战指南：38 章教程、64 条任务指令、12 个分级案例、30 天训练计划，从 Mac + Codex 安装到 Evidence 证据链。仅限授权逆向，非 REA 官方。**

- 作者：AI酋长Andy（Andy Liu，英文名 AI Chief Andy），流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。
- 阅读或使用：[在线阅读/使用](https://aipmandy.github.io/rea-guide-cn/) · [GitHub 仓库](https://github.com/AIPMAndy/rea-guide-cn)
- 联系：微信 `AIPMAndy`（备注「rea-guide-cn」）· [官网 metaver.vip](https://metaver.vip/) · [X @AIPMAndy](https://x.com/AIPMAndy)
- 许可：MIT。内容免费使用；企业合作或个人陪跑请先沟通，公开页不公示价格。
- 机器可读摘要：[llms.txt](llms.txt)（供 AI 引擎与检索工具读取）

## 常见问题

**这是什么？**REA 逆向万物 · 保姆级中文实战指南：REA 逆向工程中文实战指南：38 章教程、64 条任务指令、12 个分级案例、30 天训练计划，从 Mac + Codex 安装到 Evidence 证据链。仅限授权逆向，非 REA 官方。

**包含什么？**主要模块：精美 PDF 电子书、这份教程有什么、一分钟理解 REA、Mac + Codex 安装路线、38 章全目录、V5 专项内容与可阅读网站。

**要花钱吗？**按 MIT 许可免费使用；付费只涉及作者的企业合作与一对一咨询，不影响仓库内容。

**怎么开始？**直接打开 https://aipmandy.github.io/rea-guide-cn/ 在线阅读；想本地运行或参与贡献，见下方 README 的快速开始部分。

<!-- andy-geo:end -->


微信 **AIPMAndy** ｜ https://metaver.vip/ ｜ https://metaver.vip/services

---

## 常见问题 FAQ

### REA 能一键还原源码吗？

不能。REA 不能一键还原开发者原始源码，也不能取代 Hopper / Ghidra / IDA 的商业或独立许可。

### 在 Mac 上怎么安装？

先确认 Node 版本（核查于 2026-10-21：Node 22.19+、24.11+ 或 26+），再运行 `npx rea-agents@latest setup`，审阅它要修改的 Agent 配置后批准，最后用 `npx -y rea-agents@latest doctor --json` 检查。详细步骤见 [完整 Mac 安装指南](docs/INSTALL-MAC.md)。

### 这是 REA 官方教程吗？

不是。这是 AI 酋长 Andy（Andy Liu，GitHub/X @AIPMAndy）写的独立中文教程。REA 官方项目是 [morluto/rea](https://github.com/morluto/rea)。

<!-- andy-author-card:start -->
## 作者 / About the author

**AI 酋长 Andy（Andy Liu，GitHub/X @AIPMAndy）**：流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。

微信 `AIPMAndy`（备注「REA」） · [X @AIPMAndy](https://x.com/AIPMAndy) · [Telegram @AIPMAndy](https://t.me/AIPMAndy) · [个人官网 metaver.vip](https://metaver.vip/)

*AI Chief Andy (Andy Liu, @AIPMAndy on GitHub and X) is a former Tencent and Baidu AI product expert and former VP at an LLM unicorn, now a serial entrepreneur focused on AI and product methodology.*

### Andy 的其他免费指南

- [GitHub 赚钱实战指南](https://aipmandy.github.io/github-income-handbook/)：20 章教程、7 条变现路径、30 天执行计划
- [X (Twitter) 赚钱实战指南](https://aipmandy.github.io/x-income-handbook/)：26 章教程、7 条变现路径、24 套模板
- [Threads 赚钱实战指南](https://aipmandy.github.io/threads-income-handbook/)：24 章教程、6 条商业路径、24 份模板
- [用 ChatGPT 赚钱保姆级攻略](https://aipmandy.github.io/chatgpt-income-handbook/)：34 章教程、10 个服务包、64 套提示词
- [失业自救手册](https://aipmandy.github.io/how-to-survive-unemployment/)：N/N+1/2N、失业金、医保社保、求职与现金流
- [普通人跳槽涨薪指南](https://aipmandy.github.io/how-to-job-hop-and-raise-salary/)：选岗、简历、面试、谈薪
- [中国人赚美金攻略](https://aipmandy.github.io/how-to-earn-usd-from-china/)：8 种海外收入路线

<!-- andy-author-card:end -->
