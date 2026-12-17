// GitHub Pages generates catalog.json from the folders in work at publish time.
const cards = document.querySelector('#cards')
function card(title, description, url, cover) {
  const link = document.createElement('a')
  link.href = url
  link.className = 'project'
  const placeholder = document.createElement('div')
  placeholder.className = 'placeholder'
  placeholder.setAttribute('aria-hidden', 'true')
  placeholder.textContent = '</>'
  const image = new Image()
  image.alt = ''
  image.addEventListener('error', () => image.replaceWith(placeholder))
  if (cover) image.src = cover
  const name = document.createElement('h3')
  name.textContent = title
  const text = document.createElement('p')
  text.textContent = description
  link.append(cover ? image : placeholder, name, text)
  return link
}
async function localProject(path) {
  const folder = '.' + path.slice(0, -10)
  const fallback = path.split('/')[2].replace(/[-_]/g, ' ')
  let title = fallback, description = ''
  try {
    const res = await fetch(folder + 'index.html')
    if (res.ok) {
      const source = await res.text()
      const doc = document.implementation.createHTMLDocument('')
      const head = doc.createElement('template')
      head.innerHTML = source.split(/<\/head>/i)[0]
      title = head.content.querySelector('title')?.textContent.trim() || fallback
      description = head.content.querySelector('meta[name="description"]')?.content || ''
    }
  } catch {}
  return card(title, description, folder, folder + 'cover.png')
}
async function json(file) {
  try {
    const list = await (await fetch(file)).json()
    return Array.isArray(list) ? list : []
  } catch { return [] }
}
async function loadProjects() {
  const [catalog, links] = await Promise.all([json('catalog.json'), json('links.json')])
  const local = await Promise.all(catalog.filter(path => /^\/work\/[a-z0-9_-]+\/index\.html$/i.test(path)
    && !['/work/palette-lab/index.html','/work/time-shift/index.html'].includes(path)).map(localProject))
  const external = links.filter(entry => entry?.title && /^https:\/\//i.test(entry.url))
    .map(entry => card(entry.title, entry.description || '', entry.url, entry.cover))
  cards.prepend(...external, ...local)
}
loadProjects()
