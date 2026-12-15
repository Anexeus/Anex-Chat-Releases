const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function showMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => showMenu(!nav.classList.contains('open'))
nav.onclick = () => showMenu(false)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})

const previews = document.querySelectorAll('.zoom')
const modal = document.querySelector('dialog')
const enlarged = modal.querySelector('img')
for (const card of previews) {
  card.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !modal.showModal) return
    e.preventDefault()
    enlarged.src = card.href
    enlarged.alt = card.querySelector('img').alt
    modal.showModal()
  }
}
modal.onclick = e => { if (e.target !== enlarged) modal.close() }

for (const group of document.querySelectorAll('[role=group]')) {
  for (const button of group.children) {
    button.onclick = () => {
      for (const other of group.children) other.setAttribute('aria-pressed', String(other === button))
      const theme = document.querySelector('.switch [aria-pressed=true]').textContent.toLowerCase()
      const tool = document.querySelector('.tools [aria-pressed=true]').dataset.tool
      for (const card of previews) {
        const img = card.querySelector('img')
        const kind = card.classList.contains('editor') ? tool : card.closest('article').querySelector('h3').textContent.toLowerCase()
        const src = 'images/418/' + kind + '-' + theme + '.png'
        if (img.getAttribute('src') !== src) {
          card.href = src
          img.src = src
          img.alt = kind + ' preview in ' + theme + ' mode'
        }
      }
    }
  }
}