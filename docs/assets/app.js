// Vitrina de BlackTibii.com: pestañas de la galería, visor de capturas y aparición al hacer scroll.
(function () {
    'use strict';
    document.documentElement.classList.add('js');

    // Barra superior con borde al bajar
    var barra = document.getElementById('barra');
    var alBajar = function () { barra.classList.toggle('con-sombra', window.scrollY > 8); };
    window.addEventListener('scroll', alBajar, { passive: true });
    alBajar();

    // Aparición de bloques al entrar en pantalla
    var bloques = document.querySelectorAll('.revelar');
    if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        bloques.forEach(function (b) { obs.observe(b); });
    } else {
        bloques.forEach(function (b) { b.classList.add('visible'); });
    }

    // Pestañas de la galería (con flechas del teclado)
    var pestanas = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    function activar(p, enfocar) {
        pestanas.forEach(function (o) {
            var sel = o === p;
            o.setAttribute('aria-selected', sel ? 'true' : 'false');
            o.tabIndex = sel ? 0 : -1;
            document.getElementById(o.getAttribute('aria-controls')).hidden = !sel;
        });
        if (enfocar) { p.focus(); }
    }
    pestanas.forEach(function (p, i) {
        p.addEventListener('click', function () { activar(p, false); });
        p.addEventListener('keydown', function (e) {
            var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (d) { e.preventDefault(); activar(pestanas[(i + d + pestanas.length) % pestanas.length], true); }
        });
    });

    // Visor de capturas
    var visor = document.getElementById('visor');
    var visorImg = document.getElementById('visorImg');
    var visorTexto = document.getElementById('visorTexto');
    var lista = [];
    var actual = 0;

    function mostrar(i) {
        actual = (i + lista.length) % lista.length;
        var fig = lista[actual];
        var img = fig.querySelector('img');
        visorImg.src = img.currentSrc || img.src;
        visorImg.alt = img.alt;
        visorTexto.textContent = fig.querySelector('figcaption').textContent;
    }

    document.querySelectorAll('.galeria figure').forEach(function (fig) {
        fig.tabIndex = 0;
        fig.setAttribute('role', 'button');
        fig.setAttribute('aria-label', 'Ampliar: ' + fig.querySelector('figcaption').textContent);
        var abrir = function () {
            lista = Array.prototype.slice.call(fig.parentElement.querySelectorAll('figure'));
            mostrar(lista.indexOf(fig));
            if (typeof visor.showModal === 'function') { visor.showModal(); } else { visor.setAttribute('open', ''); }
        };
        fig.addEventListener('click', abrir);
        fig.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); }
        });
    });

    visor.querySelector('.visor-cerrar').addEventListener('click', function () { visor.close(); });
    visor.querySelector('.visor-prev').addEventListener('click', function () { mostrar(actual - 1); });
    visor.querySelector('.visor-sig').addEventListener('click', function () { mostrar(actual + 1); });
    visor.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { mostrar(actual - 1); }
        if (e.key === 'ArrowRight') { mostrar(actual + 1); }
    });
    // Clic fuera de la imagen cierra el visor
    visor.addEventListener('click', function (e) { if (e.target === visor) { visor.close(); } });
})();
