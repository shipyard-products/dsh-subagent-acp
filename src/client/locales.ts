export const NS = 'subagent.acp'

export const en = {
  title: 'ACP / Headless Code Agent', refresh: 'Refresh', refreshing: 'Refreshing…',
  requestUnsupported: 'Network requests are not supported in this environment',
  statusUnavailable: 'Could not retrieve ACP status', readFailed: 'Status check failed: {error}',
  checking: 'Checking local ACP CLI…', available: 'Available', missing: 'Not detected',
  mode: 'Mode',
} as const

export const zh: Record<keyof typeof en, string> = {
  title: 'ACP / 无头代码智能体', refresh: '刷新', refreshing: '刷新中…',
  requestUnsupported: '当前环境不支持网络请求', statusUnavailable: '无法获取 ACP 状态',
  readFailed: '状态检测失败：{error}', checking: '正在检测本地 ACP CLI…',
  available: '可用', missing: '未检测到', mode: '模式',
}
export type AcpLocaleKey = keyof typeof en
