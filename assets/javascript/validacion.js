const formulario = document.getElementById('formulario');
const inputs = document.querySelectorAll('#formulario input');

const expresiones = {
	nombre: /^[a-zA-ZÀ-ÿ\s]{1,40}$/, // Letras y espacios, pueden llevar acentos.
    correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    asunto: /^[a-zA-Z0-9\_\-]{4,40}$/, // Letras, numeros, guion y guion_bajo
    mensaje: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
}

const campos = {
    nombre : false,
    correo : false,
    asunto : false,
    mensaje : false
}

const validarFormulario = (event) =>{
    switch (event.target.name){
        case 'nombre': 
            validarCampo(expresiones.nombre, event.target, 'nombre');
        break

        case 'correo':
            validarCampo(expresiones.correo, event.target, 'correo');
        break

        case 'asunto':
            validarCampo(expresiones.asunto, event.target, 'asunto');    
        break

        case 'mensaje':
            let textMensaje = document.getElementById('mensaje');
            console.log(textMensaje.value);
            validarMensaje(textMensaje.value, 'mensaje');
        break
    }
}

const validarCampo = (expresion, input, campo) =>{
    if(expresion.test(input.value)){
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-times-circle');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-check-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.remove('formulario__input-error-activo');
        campos[campo] = true;
    }else{
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-check-circle');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-times-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.add('formulario__input-error-activo');
        campos[campo] = false;
    } 
}

const validarMensaje = (mensaje, campo) =>{
    if(mensaje === '' || (mensaje.length > 10 && mensaje.length < 300)){
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-times-circle');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-check-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.remove('formulario__input-error-activo');
        campos[campo] = true;  
    }else{
        document.getElementById(`grupo__${campo}`).classList.add('formulario__grupo-incorrecto');
        document.getElementById(`grupo__${campo}`).classList.remove('formulario__grupo-correcto');
        document.querySelector(`#grupo__${campo} i`).classList.remove('fa-check-circle');
        document.querySelector(`#grupo__${campo} i`).classList.add('fa-times-circle');
        document.querySelector(`#grupo__${campo} .formulario__input-error`).classList.add('formulario__input-error-activo');
        campos[campo] = false; 
    }
}

inputs.forEach((input) => {
    input.addEventListener('keyup', validarFormulario);
    input.addEventListener('blur', validarFormulario);
});

formulario.addEventListener('submit', (event) => {
    event.preventDefault();

    if(campos.nombre && campos.correo && campos.asunto && campos.mensaje){
        formulario.reset();

        document.getElementById('formulario__mensaje-exito').classList.add('formulario__mensaje-exito-activo');
        setTimeout(() =>{
            document.getElementById('formulario__mensaje-exito').classList.remove('formulario__mensaje-exito-activo');
        }, 5000);

        document.querySelectorAll('.formulario__grupo-correcto').forEach((icono)=>{
            icono.classList.remove('formulario__grupo-correcto');
        });
    }else{
        document.getElementById('formulario__mensaje').classList.add('formulario__mensaje-activo');
        setTimeout(() =>{
            document.getElementById('formulario__mensaje-exito').classList.remove('formulario__mensaje-exito-activo');
        }, 5000);
    }
});

// ==============================
//     INICIALIZACIÓN SWIPER
// ==============================

// Selecciona divs que tengan clase "swiper" + otra clase que empiece con "mySwiper"
const swipers = document.querySelectorAll('.swiper');

swipers.forEach((element) => {
    // Busca la clase que empiece con "mySwiper"
    const swiperId = [...element.classList].find(c => c.startsWith("mySwiper"));

    if (!swiperId) return; // por las dudas

    const instance = new Swiper(`.${swiperId}`, {
        loop: true,
        pagination: {
            el: element.querySelector('.swiper-pagination'),
            clickable: true
        },
        navigation: {
            nextEl: element.querySelector('.swiper-button-next'),
            prevEl: element.querySelector('.swiper-button-prev')
        }
    });
    // Guarda la referencia a la instancia para uso posterior
    element.swiperInstance = instance;
});

// ==============================
//   IMAGE LIGHTBOX / ZOOM
// ==============================

// Crea modal en el DOM
const imageModal = document.createElement('div');
imageModal.id = 'image-modal';
imageModal.className = 'image-modal';
imageModal.innerHTML = `
    <div class="image-modal__backdrop"></div>
    <div class="image-modal__content">
        <button class="image-modal__close" aria-label="Cerrar">&times;</button>
        <img class="image-modal__img" src="" alt="Imagen ampliada">
    </div>
`;
document.body.appendChild(imageModal);

const modalImg = imageModal.querySelector('.image-modal__img');
const modalClose = imageModal.querySelector('.image-modal__close');
const modalBackdrop = imageModal.querySelector('.image-modal__backdrop');

function openImageModal(src, alt) {
    // Si existe una versión "large" en el elemento img original, úsala
    let finalSrc = src;
    try {
        const srcPath = new URL(src, location.href).pathname;
        const imgs = Array.from(document.images);
        const match = imgs.find(i => {
            try { return new URL(i.src, location.href).pathname === srcPath; } catch { return false; }
        });
        if (match && match.dataset && match.dataset.large) finalSrc = match.dataset.large;
    } catch (err) {
        // ignore URL parsing errors, usar src tal cual
    }

    modalImg.style.width = '';
    modalImg.style.height = '';
    modalImg.src = finalSrc;
    modalImg.alt = alt || '';
    imageModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Ajusta tamaño para evitar upscaling: cuando se carga la imagen, comprueba su tamaño natural
    modalImg.onload = () => {
        const natW = modalImg.naturalWidth;
        const natH = modalImg.naturalHeight;
        const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

        const maxW = Math.floor(vw * 0.9);
        const maxH = Math.floor(vh * 0.9);

        // Si la imagen original es menor que el 90% del viewport, muéstrala a su tamaño real (no hacer upscale)
        if (natW <= maxW && natH <= maxH) {
            modalImg.style.width = natW + 'px';
            modalImg.style.height = 'auto';
        } else {
            // Si es mayor, escalar para caber en viewport
            modalImg.style.maxWidth = '90%';
            modalImg.style.maxHeight = '90%';
            modalImg.style.width = 'auto';
            modalImg.style.height = 'auto';
        }
    };
}


function closeImageModal() {
    imageModal.classList.remove('open');
    modalImg.src = '';
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeImageModal);
modalBackdrop.addEventListener('click', closeImageModal);
imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) closeImageModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeImageModal(); });

// Crea un botón overlay por cada contenedor .swiper (más robusto que colocarlo dentro de cada slide)
document.querySelectorAll('.swiper').forEach((swiperEl) => {
    const overlayBtn = document.createElement('button');
    overlayBtn.type = 'button';
    overlayBtn.className = 'zoom-btn swiper-zoom-overlay';
    overlayBtn.setAttribute('aria-label', 'Ampliar imagen');
    overlayBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    // Posiciona el botón relativo al contenedor swiper
    swiperEl.style.position = getComputedStyle(swiperEl).position === 'static' ? 'relative' : getComputedStyle(swiperEl).position;
    swiperEl.appendChild(overlayBtn);

    overlayBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Busca la imagen activa dentro del swiper
        const activeImg = swiperEl.querySelector('.swiper-slide.swiper-slide-active img') || swiperEl.querySelector('.swiper-slide img');
        const imgs = Array.from(swiperEl.querySelectorAll('.swiper-slide img')).map(i => i.src);
        const idx = imgs.indexOf(activeImg ? activeImg.src : imgs[0]);
        if (imgs.length === 0) return;
        // Guarda estado en el modal
        window.__modalGallery = {
            images: imgs,
            index: idx >= 0 ? idx : 0
        };
        openImageModal(window.__modalGallery.images[window.__modalGallery.index]);
    });
});

// Navegación dentro del modal (prev/next)
function showModalIndex(i) {
    if (!window.__modalGallery) return;
    const len = window.__modalGallery.images.length;
    window.__modalGallery.index = (i + len) % len;
    modalImg.src = window.__modalGallery.images[window.__modalGallery.index];
}

// Añade controles prev/next al modal
const modalPrev = document.createElement('button');
modalPrev.className = 'image-modal__nav image-modal__prev';
modalPrev.setAttribute('aria-label', 'Anterior');
modalPrev.innerHTML = '&#9664;';
const modalNext = document.createElement('button');
modalNext.className = 'image-modal__nav image-modal__next';
modalNext.setAttribute('aria-label', 'Siguiente');
modalNext.innerHTML = '&#9654;';
imageModal.querySelector('.image-modal__content').appendChild(modalPrev);
imageModal.querySelector('.image-modal__content').appendChild(modalNext);


modalPrev.addEventListener('click', (e) => { e.stopPropagation(); showModalIndex(window.__modalGallery.index - 1); });
modalNext.addEventListener('click', (e) => { e.stopPropagation(); showModalIndex(window.__modalGallery.index + 1); });

// Soporte de teclado para navegar cuando modal abierto
document.addEventListener('keydown', (e) => {
    if (!imageModal.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') showModalIndex(window.__modalGallery.index - 1);
    if (e.key === 'ArrowRight') showModalIndex(window.__modalGallery.index + 1);
});

// Soporte swipe simple en modal
let touchStartX = null;
imageModal.addEventListener('pointerdown', (e) => { touchStartX = e.clientX; });
imageModal.addEventListener('pointerup', (e) => {
    if (touchStartX === null) return;
    const dx = e.clientX - touchStartX;
    if (Math.abs(dx) > 40) {
        if (dx > 0) showModalIndex(window.__modalGallery.index - 1);
        else showModalIndex(window.__modalGallery.index + 1);
    }
    touchStartX = null;
});
