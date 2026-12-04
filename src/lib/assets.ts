/**
 * Resolução de arquivos por nome.
 *
 * Fotografias: `src/assets/photos/`  ·  Logotipo: `src/assets/brand/`
 *
 * `import.meta.glob` é resolvido em tempo de build: se o arquivo existir, o Vite
 * o inclui em `dist/assets/` com URL relativa e hash; se não existir, retornamos
 * `undefined` e os componentes exibem um placeholder. Isso evita erros de build
 * por imagens ausentes e mantém o site funcionando em subpastas.
 */
const photoModules = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const brandModules = import.meta.glob('../assets/brand/*.{svg,png,webp,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function indexByName(modules: Record<string, string>): Map<string, string> {
  const map = new Map<string, string>()
  for (const [path, url] of Object.entries(modules)) {
    const name = path.split('/').pop()
    if (name) map.set(name.toLowerCase(), url)
  }
  return map
}

const photos = indexByName(photoModules)
const brand = indexByName(brandModules)

export function resolvePhoto(file?: string): string | undefined {
  return file ? photos.get(file.toLowerCase()) : undefined
}

/** Procura `logo-white.*` / `logo.*` na pasta de marca. */
export function resolveLogo(variant: 'default' | 'white'): string | undefined {
  const base = variant === 'white' ? 'logo-white' : 'logo'
  for (const ext of ['svg', 'png', 'webp', 'jpg', 'jpeg']) {
    const url = brand.get(`${base}.${ext}`)
    if (url) return url
  }
  return undefined
}
