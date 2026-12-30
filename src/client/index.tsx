import { createElement, useSyncExternalStore, type ReactElement } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { AcpStatusCard } from './AcpStatusCard.js'
import { ACP_STATUS_CARD_CSS } from './styles.js'
import { en, NS, zh, type AcpLocaleKey } from './locales.js'

export * from './AcpStatusCard.js'
export * from '../types.js'

interface ClientContextLike {
  locale?: {
    register(ns: string, locale: string, dictionary: Record<string, string>): () => void
    bind(ns: string): (key: string) => string
    subscribe(listener: () => void): () => void
    getSnapshot(): { active: string }
  }
  slots: {
    inject(slotName: string, factory: () => () => void): () => void
    register(
      options: Record<string, unknown>,
      component: (props: Record<string, unknown>) => ReactElement | null,
    ): () => void
  }
  effect(fn: () => (() => void) | void, label?: string): void
}

export const inject = ['slots', 'locale']

export function apply(ctx: Context): void {
  const client = ctx as unknown as ClientContextLike
  if (!client.slots || !client.locale) return
  const locale = client.locale
  client.effect(() => locale.register(NS, 'en', en), 'dsh-subagent-acp: English copy')
  client.effect(() => locale.register(NS, 'zh', zh), 'dsh-subagent-acp: Chinese copy')

  const LocalizedCard = (): ReactElement => {
    useSyncExternalStore((listener) => locale.subscribe(listener), () => locale.getSnapshot().active, () => locale.getSnapshot().active)
    const bound = locale.bind(NS)
    const t = (key: AcpLocaleKey, values?: Record<string, string | number>): string => {
      let value = bound(key)
      for (const [name, replacement] of Object.entries(values ?? {})) value = value.replaceAll(`{${name}}`, String(replacement))
      return value
    }
    return createElement(AcpStatusCard, { t })
  }

  if (typeof document !== 'undefined') {
    client.effect(() => {
      const styleEl = document.createElement('style')
      styleEl.dataset.plugin = '@ai-workspace-lab/dsh-subagent-acp'
      styleEl.textContent = ACP_STATUS_CARD_CSS
      document.head.appendChild(styleEl)
      return () => {
        styleEl.remove()
      }
    }, 'dsh-subagent-acp: client styles')
  }

  client.slots.inject('bot-team.status-cards', () =>
    client.slots.register(
      { name: 'bot-team.status-cards', id: 'subagent-acp-status', order: 10 },
      LocalizedCard,
    ),
  )
}
