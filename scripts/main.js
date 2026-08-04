document.addEventListener('DOMContentLoaded', function() {
    // Cargar navbar y footer
    loadFragments();
    
    // Inicializar componentes
    initNavbar();
    initHero();
    initScrollAnimations();
    
    // Verificar y actualizar el carrito al cargar la página
    if (typeof initCart === 'function') {
        initCart();
    }

    // Mostrar aviso si el restaurante está cerrado hoy (lunes - hora California)
    checkClosedDay();
});

function loadFragments() {
    // Cargar navbar
    fetch('./fragments/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar-placeholder').innerHTML = data;
            initNavbar();
            adjustAnchorLinks();
        })
        .catch(error => console.error('Error loading navbar:', error));
    
    // Cargar footer
    fetch('./fragments/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
            adjustAnchorLinks();
        })
        .catch(error => console.error('Error loading footer:', error));
}

// Ajusta los enlaces de ancla locales para que apunten a index.html cuando se está en una subpágina
function adjustAnchorLinks() {
    const isHomePage = window.location.pathname.endsWith('index.html') || 
                       window.location.pathname.endsWith('/') || 
                       window.location.pathname === '';
                       
    if (!isHomePage) {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            const href = link.getAttribute('href');
            // Ignorar los enlaces que abren modales de carrito o reserva y los skip-links
            if (href && href.startsWith('#') && 
                !href.startsWith('#cart') && 
                !href.startsWith('#reservation') && 
                !href.startsWith('#option') &&
                href !== '#main-content' &&
                href !== '#main-privacy') {
                link.setAttribute('href', 'index.html' + href);
            }
        });
    }
}

function initNavbar() {
    const navbarToggle = document.getElementById('navbar-toggle');
    const navbarMenu = document.getElementById('navbar-menu');
    
    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            navbarMenu.classList.toggle('active');
            navbarToggle.classList.toggle('active');
            document.body.classList.toggle('navbar-open');
            
            const isOpen = navbarMenu.classList.contains('active');

            // Actualizar ARIA para lectores de pantalla
            navbarToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            navbarToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');

            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Cerrar menú al hacer clic en enlaces (solo en móvil)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navbarMenu.classList.remove('active');
                    navbarToggle.classList.remove('active');
                    navbarToggle.setAttribute('aria-expanded', 'false');
                    navbarToggle.setAttribute('aria-label', 'Open navigation menu');
                    document.body.classList.remove('navbar-open');
                    document.body.style.overflow = '';
                }
            });
        });
    }
}

function initHero() {
    const hero = document.querySelector('.hero');
    if (hero) {
        setTimeout(() => {
            hero.classList.add('loaded');
        }, 100);
    }
}

function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-animate]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(element => observer.observe(element));

    // Observer para actualizar aria-current="page" en la navegación según la sección visible
    const sections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                document.querySelectorAll('.nav-link').forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.setAttribute('aria-current', 'page');
                        link.classList.add('active');
                    } else {
                        link.removeAttribute('aria-current');
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => navObserver.observe(section));
}

// Efecto de sombra en navbar al hacer scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 20) {
            navbar.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 6px rgba(0, 0, 0, 0.1)';
        }
    }
});

// Manejador de navegación para enlaces internos (#menu, #contact, #about)
// Evita que los lectores de pantalla devuelvan la vista al Hero tras hacer clic
document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#' || href.startsWith('#cart') || href.startsWith('#reservation')) return;

    const targetElement = document.querySelector(href);
    if (targetElement) {
        e.preventDefault();

        // Asegurar que la sección de destino sea enfocable
        if (!targetElement.hasAttribute('tabindex')) {
            targetElement.setAttribute('tabindex', '-1');
        }

        // Desplazamiento suave a la sección
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Mover foco del lector de pantalla a la sección de destino para bloquear la posición
        setTimeout(() => {
            targetElement.focus({ preventScroll: true });
        }, 300);
    }
});

// =====================================================
// AVISO DE RESTAURANTE CERRADO (LUNES - HORA CALIFORNIA)
// =====================================================
function checkClosedDay() {
    // Solo mostrar una vez por sesión
    if (sessionStorage.getItem('closedModalShown')) return;

    // Detectar el día actual en California (America/Los_Angeles)
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        weekday: 'long'
    });
    const dayName = formatter.format(new Date());

    // El restaurante está cerrado los lunes
    if (dayName !== 'Monday') return;

    sessionStorage.setItem('closedModalShown', '1');

    const modal = document.getElementById('closed-modal');
    const overlay = document.getElementById('closed-overlay');
    const closeBtn = document.getElementById('close-closed-modal');

    if (!modal || !overlay) return;

    // Mostrar con ligero retraso para que la página termine de cargar
    setTimeout(() => {
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Foco al título para accesibilidad
        const title = document.getElementById('closed-modal-title');
        if (title) setTimeout(() => title.focus({ preventScroll: true }), 100);

        // Activar focus trap
        modal.addEventListener('keydown', focusTrapClosed);
    }, 600);

    function dismissClosed() {
        overlay.classList.remove('active');
        modal.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleClosedEsc);
        modal.removeEventListener('keydown', focusTrapClosed);

        // Devolver foco al skip link para iniciar navegación en la cabecera
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.focus();
        }
    }

    function handleClosedEsc(e) {
        if (e.key === 'Escape') dismissClosed();
    }

    function focusTrapClosed(e) {
        if (e.key !== 'Tab') return;
        const focusable = Array.from(modal.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(el => !el.closest('[style*="display: none"]') && !el.closest('[hidden]'));
        
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else {
            if (document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', dismissClosed);
    overlay.addEventListener('click', dismissClosed);
    document.addEventListener('keydown', handleClosedEsc);
}