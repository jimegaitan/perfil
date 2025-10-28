// script.js - simple, readable JS (estilo junior)

// Toggle menú móvil
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
if (menuBtn && menu) {
	menuBtn.addEventListener('click', () => {
		menu.classList.toggle('hidden');
	});
}


const form = document.getElementById('searchForm');
if (form) {
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const query = document.getElementById('searchInput').value;
		// Aquí normalmente harías fetch o redirección, pero dejamos un alert simple
		alert('Buscando evento: ' + query);
	});
}

// Bottom nav interactions (simple)
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
	item.addEventListener('click', (e) => {
		// toggle active class on buttons
		navItems.forEach(i => i.classList.remove('active'));
		item.classList.add('active');

		// show/hide sections based on data-section attribute
		const target = item.getAttribute('data-section');
		if (!target) return;
		const sections = document.querySelectorAll('main section[id]');
		sections.forEach(s => s.classList.add('hidden'));
		const el = document.getElementById(target);
		if (el) {
			el.classList.remove('hidden');
			// scroll into view for better UX on small screens
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	});
});

// they appear only when a nav button is clicked
document.addEventListener('DOMContentLoaded', () => {
	const sections = document.querySelectorAll('main section[id]');
	sections.forEach(s => s.classList.add('hidden'));

	// show the default tab: carne-virtual
	const defaultBtn = document.querySelector('.nav-item[data-section="carne-virtual"]');
	if (defaultBtn) {
		// trigger its click handler to set active and show section
		defaultBtn.click();
	}
});

// Toggle chevron rotate (nav toggle button)
const navToggle = document.getElementById('navToggle');
const navToggleIcon = document.getElementById('navToggleIcon');
if (navToggle && navToggleIcon) {
	navToggle.addEventListener('click', () => {
		navToggleIcon.classList.toggle('nav-toggle-rotate');
	});
}


