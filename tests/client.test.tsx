import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Context, Service } from '@deepseek-ai/cordis'
import { describe, expect, it } from 'vitest'
import * as clientPlugin from '../src/client/index.js'
import { AcpStatusCard } from '../src/client/AcpStatusCard.js'
import { en, NS, zh } from '../src/client/locales.js'
import type { AcpStatusResponse } from '../src/types.js'

describe('dsh-subagent-acp client UI', () => {
  it('renders AcpStatusCard SSR HTML with CLIs, versions, transports, badges, modes, and refresh button', () => {
    const status: AcpStatusResponse = {
      plugin: '@ai-workspace-lab/dsh-subagent-acp',
      version: '0.1.0',
      engines: ['gemini-acp', 'codex-acp', 'custom'],
      modes: ['readonly', 'worktree_repair'],
      clis: [
        {
          engine: 'gemini-acp',
          command: 'gemini',
          resolvedPath: '/usr/local/bin/gemini',
          available: true,
          version: '0.35.3',
          transport: 'acp-stdio',
        },
        {
          engine: 'codex-acp',
          command: 'codex',
          available: false,
          version: '0.118.0',
          transport: 'codex-exec-json',
        },
      ],
    }

    const html = renderToStaticMarkup(createElement(AcpStatusCard, { initialStatus: status }))

    expect(html).toContain(zh.title)
    expect(html).toContain('@ai-workspace-lab/dsh-subagent-acp')
    expect(html).toContain('刷新')
    expect(html).toContain('gemini-acp')
    expect(html).toContain('gemini 0.35.3 · acp-stdio')
    expect(html).toContain('codex-acp')
    expect(html).toContain('codex 0.118.0 · codex-exec-json')
    expect(html).toContain('acp-badge-available')
    expect(html).toContain('acp-badge-missing')
    expect(html).toContain('readonly')
    expect(html).toContain('worktree_repair')
  })

  it('mounts clientPlugin with MockSlots on real Cordis Context and registers bot-team.status-cards', async () => {
    const ctx = new Context()
    const registered: Array<{
      options: Record<string, unknown>
      render: (props: Record<string, unknown>) => ReactElement | null
    }> = []

    class MockSlots extends Service {
      constructor(c: Context) {
        super(c, 'slots')
      }
      inject(_name: string, factory: () => () => void) {
        return factory()
      }
      register(
        options: Record<string, unknown>,
        render: (props: Record<string, unknown>) => ReactElement | null,
      ) {
        registered.push({ options, render })
        return () => {}
      }
    }

    class MockLocale extends Service {
      readonly dictionaries = new Map<string, Record<string, string>>()
      constructor(c: Context) { super(c, 'locale') }
      register(ns: string, locale: string, dictionary: Record<string, string>) {
        this.dictionaries.set(`${ns}:${locale}`, dictionary)
        return () => { this.dictionaries.delete(`${ns}:${locale}`) }
      }
      bind(ns: string) { return (key: string) => this.dictionaries.get(`${ns}:zh`)?.[key] ?? key }
      subscribe(_listener: () => void) { return () => {} }
      getSnapshot() { return { active: 'zh' } }
    }

    expect(clientPlugin.inject).toEqual(['slots', 'locale'])
    ctx.plugin(MockSlots)
    ctx.plugin(MockLocale)
    expect(() => ctx.plugin(clientPlugin)).not.toThrow()
    await new Promise((resolve) => setTimeout(resolve, 20))

    const entry = registered.find(
      (item) =>
        item.options.name === 'bot-team.status-cards' &&
        item.options.id === 'subagent-acp-status',
    )
    expect(entry).toBeDefined()
    expect(entry?.options.order).toBe(10)

    const fallbackHtml = renderToStaticMarkup(createElement(entry!.render, {}))
    expect(fallbackHtml).toContain(zh.title)
    expect(fallbackHtml).toContain('@ai-workspace-lab/dsh-subagent-acp')
    expect(fallbackHtml).toContain('刷新')
    expect(zh.title).toBe('ACP / 无头代码智能体')
    expect(en.title).toBe('ACP / Headless Code Agent')
  })
})
