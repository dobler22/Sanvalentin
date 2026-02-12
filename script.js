// ===== CORAZONES FLOTANTES =====
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    function addHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Posición aleatoria horizontal
        heart.style.left = Math.random() * 100 + '%';
        
        // Tamaño aleatorio
        const size = Math.random() * 20 + 15;
        heart.style.fontSize = size + 'px';
        
        // Duración aleatoria
        const duration = Math.random() * 5 + 6;
        heart.style.animationDuration = duration + 's';
        
        // Retraso aleatorio
        const delay = Math.random() * 3;
        heart.style.animationDelay = delay + 's';
        
        heartsContainer.appendChild(heart);
        
        // Eliminar el corazón después de la animación
        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }
    
    // Crear corazones iniciales
    for (let i = 0; i < 15; i++) {
        setTimeout(() => addHeart(), i * 300);
    }
    
    // Continuar agregando corazones
    setInterval(() => {
        addHeart();
    }, 2000);
}

// ===== GALERÍA DE FOTOS - MODAL =====
class PhotoGallery {
    constructor() {
        this.modal = document.getElementById('photoModal');
        this.modalImage = document.getElementById('modalImage');
        this.modalCaption = document.getElementById('modalCaption');
        this.closeBtn = document.querySelector('.modal-close');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.currentIndex = 0;
        
        this.init();
    }
    
    init() {
        // Agregar evento click a cada foto
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openModal(index);
            });
        });
        
        // Cerrar modal
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });
        
        // Navegación
        this.prevBtn.addEventListener('click', () => this.showPrevious());
        this.nextBtn.addEventListener('click', () => this.showNext());
        
        // Teclado
        document.addEventListener('keydown', (e) => {
            if (!this.modal.classList.contains('active')) return;
            
            if (e.key === 'Escape') this.closeModal();
            if (e.key === 'ArrowLeft') this.showPrevious();
            if (e.key === 'ArrowRight') this.showNext();
        });
    }
    
    openModal(index) {
        this.currentIndex = index;
        this.modal.classList.add('active');
        this.updateModalContent();
        document.body.style.overflow = 'hidden';
    }
    
    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    showPrevious() {
        this.currentIndex = (this.currentIndex - 1 + this.galleryItems.length) % this.galleryItems.length;
        this.updateModalContent();
    }
    
    showNext() {
        this.currentIndex = (this.currentIndex + 1) % this.galleryItems.length;
        this.updateModalContent();
    }
    
    updateModalContent() {
        const currentItem = this.galleryItems[this.currentIndex];
        const caption = currentItem.getAttribute('data-caption');
        
        // Obtener la imagen de fondo o placeholder
        const placeholder = currentItem.querySelector('.photo-placeholder');
        
        // Como son placeholders, mostraremos un mensaje
        this.modalCaption.textContent = caption;
        
        // Aquí puedes agregar la lógica para mostrar las imágenes reales
        // Por ahora mostramos el placeholder en grande
        this.modalImage.style.display = 'none';
        this.modalCaption.textContent = `${caption} - Foto ${this.currentIndex + 1}`;
    }
}

// ===== ANIMACIONES AL HACER SCROLL =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que queremos animar
    const animateElements = document.querySelectorAll('.gallery-item, .timeline-item, .reason-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== EFECTO PARALLAX EN EL HERO =====
function initParallax() {
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${parallax}px)`;
        }
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== CONTADOR DE TIEMPO JUNTOS (OPCIONAL) =====
function initCountdown() {
    // Puedes personalizar la fecha de inicio de su relación
    const startDate = new Date('2024-01-14'); // Cambia esta fecha
    
    function updateCounter() {
        const now = new Date();
        const difference = now - startDate;
        
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        // Si quieres mostrar el contador, agrega un elemento en el HTML
        // y actualiza su contenido aquí
        console.log(`Días juntos: ${days} días y ${hours} horas`);
    }
    
    updateCounter();
    setInterval(updateCounter, 3600000); // Actualizar cada hora
}

// ===== EFECTO DE PARTÍCULAS DE CORAZÓN AL HACER CLICK =====
function initClickHearts() {
    document.addEventListener('click', (e) => {
        createClickHeart(e.pageX, e.pageY);
    });
}

function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartPop 1s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Agregar la animación CSS para el efecto de click
const style = document.createElement('style');
style.textContent = `
    @keyframes heartPop {
        0% {
            transform: translateY(0) scale(0);
            opacity: 1;
        }
        50% {
            transform: translateY(-30px) scale(1.2);
        }
        100% {
            transform: translateY(-60px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


function loadRealPhotos() {
    const gallery = document.getElementById('gallery');

    const mediaFiles = [
        "imagenes/imagen1.jpeg",
        "imagenes/imagen2.jpeg",
        "imagenes/imagen3.jpeg",
        "imagenes/imagen4.jpeg",
        "imagenes/imagen5.jpeg",
        "imagenes/imagen6.jpeg",
        "imagenes/imagen7.jpeg",
        "imagenes/imagen8.jpeg",
        "imagenes/imagen9.mp4",
        "imagenes/imagen10.jpeg",
        "imagenes/imagen11.jpeg",
        "imagenes/imagen12.jpeg",
        "imagenes/imagen13.mp4",
        "imagenes/imagen14.jpeg",
        "imagenes/imagen15.jpeg",
        "imagenes/imagen16.jpeg"
    ];

    mediaFiles.forEach((file, index) => {

        const item = document.createElement('div');
        item.classList.add('gallery-item');
        item.setAttribute('data-caption', `Momento especial ${index + 1}`);

        if (file.endsWith(".mp4")) {
            const video = document.createElement('video');
            video.src = file;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.autoplay = true;

            item.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = file;
            img.alt = `Imagen ${index + 1}`;

            item.appendChild(img);
        }

        gallery.appendChild(item);
    });
}

// ===== INICIALIZAR TODO AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', () => {
    // Crear corazones flotantes
    createFloatingHearts();
    
    // Inicializar galería
    new PhotoGallery();
    
    // Inicializar animaciones de scroll
    initScrollAnimations();
    
    // Inicializar efecto parallax
    initParallax();
    
    // Inicializar smooth scroll
    initSmoothScroll();
    
    // Inicializar efecto de click (opcional, puedes comentar si no lo quieres)
    // initClickHearts();
    
    // Cargar fotos reales (descomenta cuando tengas las fotos listas)
    loadRealPhotos();
    
    console.log('💕 Página de amor cargada con éxito 💕');
});

// ===== MENSAJE DE CONSOLA ROMÁNTICO =====
console.log('%c💕 Hecho con amor para ti 💕', 
    'font-size: 20px; color: #ff1744; font-weight: bold; text-shadow: 2px 2px 4px rgba(255,23,68,0.3);');
