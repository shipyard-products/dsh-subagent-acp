# @ai-workspace-lab/dsh-subagent-acp

[English](./README.md) | [简体中文](./README.zh.md)

A standalone Agent Client Protocol subagent with streamed sessions, guarded permissions, scrubbed child environments, and isolated worktree repair.

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-087554) ![MITNC-1.0](https://img.shields.io/badge/Addendum-MITNC--1.0-875312) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

## Showcase

![ACP command-line agents and modes](./docs/screenshots/overview.png)

XWorkmate.app runtime · Cloud-Web · isolated demo profile with simulated status data.

## Features

- Supports standard ACP engines including Antigravity, Codex, Gemini, and Grok Build; Claude Code is rejected by policy.
- Read-only runs and isolated worktree repair use explicit permission modes and report command exit codes.
- Child processes receive a scrubbed environment; use host-managed CLI authentication and do not put credentials in patch files.

## Installation

```sh
dsh plugin add @ai-workspace-lab/dsh-subagent-acp
```

In DSH Market (`dshmarket`), search for `@ai-workspace-lab/dsh-subagent-acp`, review the publisher and compatibility details, then choose **Install** and enable it in the active profile.

Minimal `cordis.patch.yml` example:

```yaml
- insert:
    - id: subagent-acp
      name: "@ai-workspace-lab/dsh-subagent-acp"
```

Keep credentials in the DSH credential service or the host environment. Do not commit secret values.

## Compatibility

| Component | Target |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | Local DSH host with the plugin enabled. |
| Cloud-Web | Requires the DSH host plugin, route, and web client injection; live Cloud-Web validation pending. |

## License & Compliance

The package's original works are licensed under Apache-2.0 with the supplemental `LicenseRef-MITNC-1.0` terms. The addendum is source-available and restricts use involving Claude; it is not OSI-approved open-source software. Preserve third-party notices and their separate terms. This project has no Anthropic SDK or required Anthropic model dependency.

## About XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

[XWorkmate](https://xworktech.com/products/xworkmate/) is the DeepSeek Harness distribution. This plugin targets **XWorkmate v1.2.7 · DSH 0.4.0-rc.1 · Apache-2.0 + MITNC-1.0 · No-Anthropic · Desktop / Cloud-Web**.
