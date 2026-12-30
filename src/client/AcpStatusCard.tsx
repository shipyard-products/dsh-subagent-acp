import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react'
import type { AcpDetectedCli, AcpStatusResponse } from '../types.js'
import { en, zh, type AcpLocaleKey } from './locales.js'

export interface AcpStatusCardProps {
  readonly initialStatus?: AcpStatusResponse | null
  readonly fetchImpl?: typeof fetch
  readonly t?: (key: AcpLocaleKey, values?: Record<string, string | number>) => string
}

const defaultT = (key: AcpLocaleKey, values?: Record<string, string | number>) => {
  let value: string = zh[key] ?? en[key]
  for (const [name, replacement] of Object.entries(values ?? {})) value = value.replaceAll(`{${name}}`, String(replacement))
  return value
}

const STATUS_ENDPOINT = '/plugins/subagent-acp/status'

function formatCliMeta(cli: AcpDetectedCli): string {
  const cmdLabel = cli.version ? `${cli.command} ${cli.version}` : cli.command
  return `${cmdLabel} · ${cli.transport}`
}

export function AcpStatusCard({
  initialStatus = null,
  fetchImpl,
  t = defaultT,
}: AcpStatusCardProps): ReactElement {
  const [status, setStatus] = useState<AcpStatusResponse | null>(initialStatus)
  const [loading, setLoading] = useState<boolean>(initialStatus === null)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(true)
  const tRef = useRef(t)
  tRef.current = t

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const loadStatus = useCallback(async () => {
    const fetcher = fetchImpl ?? (typeof globalThis.fetch === 'function' ? globalThis.fetch.bind(globalThis) : null)
    if (!fetcher) {
      if (mountedRef.current) {
        setLoading(false)
        setError(tRef.current('requestUnsupported'))
      }
      return
    }

    if (mountedRef.current) {
      setLoading(true)
      setError(null)
    }

    try {
      const response = await fetcher(STATUS_ENDPOINT, {
        method: 'GET',
        headers: { accept: 'application/json' },
        cache: 'no-store',
      })
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const data = (await response.json()) as AcpStatusResponse
      if (mountedRef.current) {
        setStatus(data)
        setError(null)
      }
    } catch (err) {
      if (mountedRef.current) {
        const message = err instanceof Error ? err.message : String(err)
        setError(message || tRef.current('statusUnavailable'))
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }, [fetchImpl])

  useEffect(() => {
    if (initialStatus !== null) return
    void loadStatus()
  }, [initialStatus, loadStatus])

  const clis = status?.clis ?? []
  const modes = status?.modes ?? []

  return (
    <section className="acp-status-card" data-acp-status-card>
      <div className="acp-card-header">
        <div>
          <h3 className="acp-card-title">{t('title')}</h3>
          <p className="acp-card-subtitle">@ai-workspace-lab/dsh-subagent-acp</p>
        </div>
        <button
          type="button"
          className="acp-refresh-btn"
          data-acp-refresh
          disabled={loading}
          aria-label={t(loading ? 'refreshing' : 'refresh')}
          onClick={() => {
            void loadStatus()
          }}
        >
          {t(loading ? 'refreshing' : 'refresh')}
        </button>
      </div>

      {error && (
        <div className="acp-status-error" role="status">
          {t('readFailed', { error })}
        </div>
      )}

      {!error && loading && !status && (
        <div className="acp-status-hint">{t('checking')}</div>
      )}

      {clis.length > 0 && (
        <div className="acp-cli-list">
          {clis.map((cli) => (
            <div key={cli.engine} className="acp-cli-row" data-acp-cli={cli.engine}>
              <div className="acp-cli-main">
                <span className="acp-cli-engine">{cli.engine}</span>
                <span className="acp-cli-meta" title={cli.resolvedPath ?? cli.command}>
                  {formatCliMeta(cli)}
                </span>
              </div>
              <span
                className={`acp-badge ${cli.available ? 'acp-badge-available' : 'acp-badge-missing'}`}
                data-acp-available={cli.available ? 'true' : 'false'}
              >
                {t(cli.available ? 'available' : 'missing')}
              </span>
            </div>
          ))}
        </div>
      )}

      {modes.length > 0 && (
        <div className="acp-modes-row" data-acp-modes>
          <span className="acp-modes-label">{t('mode')}</span>
          {modes.map((mode) => (
            <span key={mode} className="acp-mode-pill" data-acp-mode={mode}>
              {mode}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}
