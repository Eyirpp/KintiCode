// ====================== INITIALIZATIONS ======================
AOS.init({
    duration: 1000,
    once: true
});

// ====================== SWIPER (Testimonios) ======================
function initSwiper() {
    new Swiper('.mySwiper', {
        loop: true,
        autoplay: {
            delay: 4200,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        effect: "fade",
        speed: 800
    });
}

// ====================== PARTICLES BACKGROUND ======================
function createParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = '#eab308';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < 80; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    initParticles();
    animateParticles();
}

// ====================== LOAD MORE PROJECTS ======================
const additionalProjects = [
    {
        img: "img/proyecto4.jpg",
        title: "Proyecto 4",
        desc: "Descripción del cuarto proyecto",
        link: "#"
    },
    {
        img: "img/proyecto5.jpg",
        title: "Proyecto 5",
        desc: "Descripción del quinto proyecto",
        link: "#"
    },
    {
        img: "img/proyecto6.jpg",
        title: "Proyecto 6",
        desc: "Descripción del sexto proyecto",
        link: "#"
    }
];

function loadMoreProjects() {
    const grid = document.getElementById('portfolio-grid');
    const btn = document.getElementById('load-more-btn');

    additionalProjects.forEach(project => {
        const cardHTML = `
            <div class="portfolio-item rounded-3xl overflow-hidden shadow-2xl">
                <img src="${project.img}" alt="${project.title}" class="w-full h-80 object-cover">
                <div class="portfolio-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end p-8">
                    <div>
                        <p class="text-yellow-400 text-sm mb-1">${project.title}</p>
                        <h4 class="text-2xl font-semibold">${project.desc}</h4>
                        <button onclick="window.open('${project.link}','_blank')" 
                                class="mt-6 px-8 py-3 bg-white text-black rounded-2xl text-sm font-medium flex items-center gap-2 hover:bg-yellow-400">
                            Ver demo <i class="fa-solid fa-external-link"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });

    btn.style.display = 'none'; // Ocultar botón después de cargar
}

// ====================== FORM HANDLING (Formspree) ======================
function handleForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const btnText = document.getElementById('btn-text');
    const loader = document.getElementById('loader');
    const successMsg = document.getElementById('success-message');

    form.addEventListener('submit', function() {
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        
        // Formspree se encarga del envío
        // Mostramos mensaje de éxito después de un pequeño delay
        setTimeout(() => {
            form.classList.add('hidden');
            successMsg.classList.remove('hidden');
        }, 1800);
    });
}

// ====================== MOBILE MENU ======================
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('mobile-menu-btn');
    
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menu.classList.add('hidden');
        icon.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    if (btn) btn.addEventListener('click', toggleMobileMenu);
}

// ====================== PRELOADER ======================
function hidePreloader() {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 800);
    }, 1200);
}

// ====================== SMOOTH SCROLL ======================
window.smoothScrollTo = function(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
    // Cerrar menú móvil si está abierto
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
    }
};

// ====================== MAIN INIT ======================
function init() {
    hidePreloader();
    createParticles();
    initSwiper();
    handleForm();
    setupMobileMenu();

    // Load More Projects Button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProjects);
    }

    // Keyboard shortcut (Ctrl/Cmd + K) → Ir a contacto
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
        }
    });

    console.log('%c✅ KintiCode cargado correctamente 🚀', 'color:#eab308; font-family:monospace; font-size:14px');
}

// Iniciar todo cuando cargue la página
window.onload = init;