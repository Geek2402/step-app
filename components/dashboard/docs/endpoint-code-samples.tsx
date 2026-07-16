import CodeBlock from '@/components/ui/code-block'
import { accentColor, type Accent } from '@/lib/ui/accent'
import type { EndpointDoc, HttpMethod } from './endpoints-data'

/** Semantic color associated with an HTTP method (REST convention: GET success, POST accent, ...). */
export function getMethodColor(method: HttpMethod, accent: Accent = 'dev'): string {
  if (method === 'GET') return 'var(--step-status-success)'
  if (method === 'POST') return accentColor(accent)
  if (method === 'PATCH') return 'var(--step-status-warning)'
  return 'var(--step-status-error)'
}

/** `end_user_id` → `endUserId` — idiomatic JS/TS argument name from a snake_case field name. */
function toCamelArgName(name: string): string {
  return name.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase())
}

/** Python representation of an example value (`True`/`False`/`None` instead of `true`/`false`/`null`). */
function toPyLiteral(value: string | number | boolean): string {
  if (typeof value === 'boolean') return value ? 'True' : 'False'
  return JSON.stringify(value)
}

/** Generates the Node call of the simulated SDK (`@step/auth`) for an endpoint, from its metadata. */
export function buildNodeSample(ep: EndpointDoc): string {
  const lines: string[] = []
  const args: string[] = []

  for (const p of ep.pathParams) {
    const varName = toCamelArgName(p.name)
    lines.push(`const ${varName} = ${JSON.stringify(p.example)}`)
    args.push(varName)
  }

  const objectParams = ep.bodyParams.length ? ep.bodyParams : ep.queryParams
  if (objectParams.length) {
    const fields = objectParams.map((p) => `${toCamelArgName(p.name)}: ${JSON.stringify(p.example)}`).join(', ')
    args.push(`{ ${fields} }`)
  }

  const call = `step.${ep.sdkMethod.node}(${args.join(', ')})`
  lines.push(ep.responseStatus === 204 ? `await ${call}` : `const { data } = await ${call}`)
  return lines.join('\n')
}

/** Generates the Python call of the simulated SDK (`step-auth`) for an endpoint, from its metadata. */
export function buildPythonSample(ep: EndpointDoc): string {
  const lines: string[] = []
  const args: string[] = []

  for (const p of ep.pathParams) {
    lines.push(`${p.name} = ${toPyLiteral(p.example)}`)
    args.push(p.name)
  }

  const objectParams = ep.bodyParams.length ? ep.bodyParams : ep.queryParams
  for (const p of objectParams) {
    args.push(`${p.name}=${toPyLiteral(p.example)}`)
  }

  const call = `step_client.${ep.sdkMethod.python}(${args.join(', ')})`
  lines.push(ep.responseStatus === 204 ? call : `result = ${call}`)
  return lines.join('\n')
}

/** Shape of a raw HTTP request built from an endpoint's metadata (method, URL, headers, body, curl). */
export interface RawHttpSample {
  method: HttpMethod
  url: string
  headers: [string, string][]
  body: string | null
  curl: string
}

/** Builds the raw HTTP request (method, URL, headers, JSON body, `curl`) for an endpoint. */
export function buildRawSample(ep: EndpointDoc, backendUrl: string): RawHttpSample {
  let path: string = ep.path
  for (const p of ep.pathParams) {
    path = path.replace(`{${p.name}}`, String(p.example))
  }
  const query = ep.queryParams.length
    ? `?${ep.queryParams.map((p) => `${p.name}=${encodeURIComponent(String(p.example))}`).join('&')}`
    : ''
  const url = `${backendUrl}${path}${query}`

  const headers: [string, string][] = []
  if (ep.bodyParams.length) headers.push(['Content-Type', 'application/json'])
  if (ep.appTokenHeader) headers.push(['X-App-Token', 'sk_live_...'])
  if (ep.authHeader) headers.push(['Authorization', 'Bearer <end_user_access_token>'])

  const bodyObject = ep.bodyParams.length ? Object.fromEntries(ep.bodyParams.map((p) => [p.name, p.example])) : null
  const body = bodyObject ? JSON.stringify(bodyObject, null, 2) : null

  const headerFlags = headers.map(([name, value]) => `-H "${name}: ${value}"`).join(' ')
  const bodyFlag = bodyObject ? ` -d '${JSON.stringify(bodyObject)}'` : ''
  const curl = `curl -X ${ep.method} "${url}"${headerFlags ? ` ${headerFlags}` : ''}${bodyFlag}`

  return { method: ep.method, url, headers, body, curl }
}

/** Code block displaying a multi-line sample (Node or Python) in the design system's mono font. */
export function CodeSample({ code }: { code: string }) {
  return (
    <CodeBlock>
      <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {code}
      </pre>
    </CodeBlock>
  )
}
