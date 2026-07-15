import CodeBlock from '@/components/ui/code-block'
import { accentColor, type Accent } from '@/lib/ui/accent'
import type { EndpointDoc, HttpMethod } from './endpoints-data'

/** Couleur sémantique associée à une méthode HTTP (convention REST : GET succès, POST accent, ...). */
export function getMethodColor(method: HttpMethod, accent: Accent = 'dev'): string {
  if (method === 'GET') return 'var(--step-status-success)'
  if (method === 'POST') return accentColor(accent)
  if (method === 'PATCH') return 'var(--step-status-warning)'
  return 'var(--step-status-error)'
}

/** `end_user_id` → `endUserId` — nom d'argument JS/TS idiomatique à partir d'un nom de champ snake_case. */
function toCamelArgName(name: string): string {
  return name.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase())
}

/** Représentation Python d'une valeur d'exemple (`True`/`False`/`None` au lieu de `true`/`false`/`null`). */
function toPyLiteral(value: string | number | boolean): string {
  if (typeof value === 'boolean') return value ? 'True' : 'False'
  return JSON.stringify(value)
}

/** Génère l'appel Node du SDK simulé (`@step/auth`) pour un endpoint, à partir de ses métadonnées. */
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

/** Génère l'appel Python du SDK simulé (`step-auth`) pour un endpoint, à partir de ses métadonnées. */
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

export interface RawHttpSample {
  method: HttpMethod
  url: string
  headers: [string, string][]
  body: string | null
  curl: string
}

/** Construit la requête HTTP brute (méthode, URL, headers, corps JSON, `curl`) pour un endpoint. */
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

/** Bloc de code affichant un échantillon multi-lignes (Node ou Python) dans la police mono du design system. */
export function CodeSample({ code }: { code: string }) {
  return (
    <CodeBlock>
      <pre style={{ margin: 0, fontFamily: 'inherit', fontSize: 'inherit', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {code}
      </pre>
    </CodeBlock>
  )
}
