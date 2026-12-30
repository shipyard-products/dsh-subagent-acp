# @ai-workspace-lab/dsh-subagent-acp

[English](./README.md) | [简体中文](./README.zh.md)

A standalone Agent Client Protocol subagent with streamed sessions, guarded permissions, scrubbed child environments, and isolated worktree repair.

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-087554) ![MITNC-1.0](https://img.shields.io/badge/Addendum-MITNC--1.0-875312) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

## 插件展示

![ACP 命令行代理与工作模式](./docs/screenshots/overview.png)

XWorkmate.app 内置运行时 · Cloud-Web · 隔离演示环境，状态来自模拟数据。

## 插件特性

- Supports standard ACP engines including Antigravity, Codex, Gemini, and Grok Build; Claude Code is rejected by policy.
- Read-only runs and isolated worktree repair use explicit permission modes and report command exit codes.
- Child processes receive a scrubbed environment; use host-managed CLI authentication and do not put credentials in patch files.

## 安装与启用

```sh
dsh plugin add @ai-workspace-lab/dsh-subagent-acp
```

在 DSH Market（`dshmarket`）搜索 `@ai-workspace-lab/dsh-subagent-acp`，核对发布者与兼容性后选择安装，并在当前 profile 中启用。

最小 `cordis.patch.yml` 示例：

```yaml
- insert:
    - id: subagent-acp
      name: "@ai-workspace-lab/dsh-subagent-acp"
```

凭据请保存在 DSH 凭据服务或主机环境中，不要提交秘密值。

## 兼容性

| 组件 | 支持范围 |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | 在本地 DSH 主机启用插件。 |
| Cloud-Web | 需 DSH 主机加载插件路由和 Web 客户端组件；Cloud-Web 实机验证待完成。 |

## 协议与合规

本包原创内容采用 Apache-2.0，并附加 `LicenseRef-MITNC-1.0` 条款。附加条款为 source-available，限制涉及 Claude 的用途，不属于 OSI 认可的开源协议。第三方内容继续适用各自许可并保留原声明。本项目不依赖 Anthropic SDK 或 Anthropic 模型。

## 关于 XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

[XWorkmate](https://xworktech.com/products/xworkmate/) 是 DeepSeek Harness 发行版。本插件面向 **XWorkmate v1.2.7 · DSH 0.4.0-rc.1 · Apache-2.0 + MITNC-1.0 · No-Anthropic · Desktop / Cloud-Web**。
