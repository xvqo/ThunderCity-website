const SERVER_CODE = 'zemej5'
const SERVER_IP = `connect cfx.re/join/${SERVER_CODE}`

function copyIp() {
	navigator.clipboard.writeText(SERVER_IP).then(() => {
		const toast = document.getElementById('copy-feedback')
		toast.classList.add('show')
		setTimeout(() => toast.classList.remove('show'), 2500)
	})
}

async function updateServerStatus() {
	const statusElement = document.getElementById('online-players')
	const statusPill = document.getElementById('server-status-pill')
	const statusText = document.getElementById('server-status-text')

	if (!statusElement) return

	try {
		const response = await fetch(`https://servers-frontend.fivem.net/api/servers/single/${SERVER_CODE}`)
		if (!response.ok) throw new Error('Błąd sieci')
		const data = await response.json()

		if (data && data.Data) {
			statusElement.innerText = `${data.Data.clients} / ${data.Data.sv_maxclients}`
			if (statusPill) {
				statusText.innerText = 'Online'
				statusPill.className = 'status-pill green'
			}
		} else {
			throw new Error('Brak danych')
		}
	} catch (error) {
		statusElement.innerText = '---'
		if (statusPill) {
			statusText.innerText = 'Offline'
			statusPill.className = 'status-pill red'
		}
	}
}
updateServerStatus()
setInterval(updateServerStatus, 30000)

const observerOptions = { threshold: 0.1 }
const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('active-reveal')
		}
	})
}, observerOptions)

document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

const hamburger = document.getElementById('hamburger')
const navLinks = document.getElementById('nav-links')

if (hamburger && navLinks) {
	hamburger.addEventListener('click', () => {
		navLinks.classList.toggle('mobile-active')
		hamburger.classList.toggle('active')
		document.body.classList.toggle('no-scroll')
	})
	document.querySelectorAll('.nav-links a').forEach(link => {
		link.addEventListener('click', () => {
			navLinks.classList.remove('mobile-active')
			hamburger.classList.remove('active')
			document.body.classList.remove('no-scroll')
		})
	})
}

if (document.getElementById('home')) {
	const sections = document.querySelectorAll('section')
	const navLi = document.querySelectorAll('.nav-links a')

	window.addEventListener('scroll', () => {
		if (window.innerWidth <= 768) return

		let current = ''
		sections.forEach(section => {
			const sectionTop = section.offsetTop
			if (window.pageYOffset >= sectionTop - 250) {
				current = section.getAttribute('id')
			}
		})

		navLi.forEach(li => {
			li.classList.remove('active')
			if (current && li.getAttribute('href').endsWith('#' + current)) {
				li.classList.add('active')
			}
		})
	})
}

function updateFooterYear() {
	const yearSpan = document.getElementById('current-year')
	if (yearSpan) yearSpan.innerText = new Date().getFullYear()
}
updateFooterYear()
