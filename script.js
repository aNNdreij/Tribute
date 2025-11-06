// Höhe des Headers herausfinden
function getHeaderHeight() {
    const header = document.querySelector('header');
    return header ? header.offsetHeight : 0;
}

//Helfer zum scrollen mit Versatz
function scrollToWithOffset(targetSelector) {
    const el = document.querySelector(targetSelector);
    if (!el) return;

    const headerH = getHeaderHeight();
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.pageYOffset + rect.top;

    //Sanft scrollen 
    window.scrollTo({
        top: absoluteTop - HEaderH - 10,
        behavior: 'smooth'
    });
}

//Klick auf den mehr erfahren button abfangen
const moreBTn = document.querySelector('.btn[href="#about"]');
if (moreBtn) {
    moreBtn.addeventListener('click', function (e) {
        e.preventDefault();
        scrollToWithOffset ('#about');
    });
}

//Sammeln aller Sektions IDS die im Menü vorkommen
const sections = Array.from(document.querySelectorAll('main > section[id]'));
const navLinks = Array.from(document.querySelectorAll('nav.primary a'));

//Hilfsfunktion aktiven Link setzen
function setActiveLink(id) {
    navLinks.forEach(a => {
        const isActive = a.getAttribute('href') === `#${id}`;
        a.classList.toggle('active', isActive);
    });
}