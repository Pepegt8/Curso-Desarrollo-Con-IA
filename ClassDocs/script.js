(function () {
    const slides      = document.querySelectorAll('.slide');
    const currentEl   = document.getElementById('current-slide');
    const totalEl     = document.getElementById('total-slides');
    const progressBar = document.querySelector('.progress-bar');
    const navDotsEl   = document.querySelector('.nav-dots');

    let currentIndex  = 0;

    totalEl.textContent = slides.length;

    /* Build nav dots */
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('nav-dot');
        if (i === 0) dot.classList.add('active');
        dot.title = `Slide ${i + 1}`;
        dot.setAttribute('role', 'button');
        dot.setAttribute('tabindex', '0');
        dot.addEventListener('click', () => goTo(i));
        dot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') goTo(i); });
        navDotsEl.appendChild(dot);
    });

    /* Intersection observer */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                currentIndex = Array.from(slides).indexOf(entry.target);
                
                // Log template ID for skill recognition
                const templateId = entry.target.getAttribute('data-template');
                if (templateId) {
                    console.log(`🎯 Slide ${currentIndex + 1} visible: Template [${templateId}]`);
                }

                updateUI();
            }
        });
    }, { threshold: 0.5 });

    slides.forEach(s => observer.observe(s));

    function updateUI() {
        const pct = ((currentIndex + 1) / slides.length) * 100;
        progressBar.style.width = pct + '%';
        currentEl.textContent = currentIndex + 1;
        document.querySelectorAll('.nav-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goTo(n) {
        slides[Math.max(0, Math.min(n, slides.length - 1))]
            .scrollIntoView({ behavior: 'smooth' });
    }

    function next() { if (currentIndex < slides.length - 1) goTo(currentIndex + 1); }
    function prev() { if (currentIndex > 0) goTo(currentIndex - 1); }

    /* Keyboard */
    document.addEventListener('keydown', e => {
        if (e.target.getAttribute('contenteditable')) return;
        switch (e.key) {
            case 'ArrowDown': case 'ArrowRight': case ' ': case 'PageDown':
                e.preventDefault(); next(); break;
            case 'ArrowUp': case 'ArrowLeft': case 'PageUp':
                e.preventDefault(); prev(); break;
            case 'Home': e.preventDefault(); goTo(0); break;
            case 'End':  e.preventDefault(); goTo(slides.length - 1); break;
        }
    });

    /* Touch/swipe */
    let touchY = 0;
    document.addEventListener('touchstart', e => {
        touchY = e.changedTouches[0].screenY;
    }, { passive: true });
    document.addEventListener('touchend', e => {
        const diff = touchY - e.changedTouches[0].screenY;
        if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    }, { passive: true });

    /* Interactive Effects */
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });

    /* Inline Editor Logic */
    let isEditMode = false;
    document.addEventListener('keydown', e => {
        if ((e.key === 'e' || e.key === 'E') && !e.target.getAttribute('contenteditable')) {
            isEditMode = !isEditMode;
            const elements = document.querySelectorAll('h1, h2, h3, p, li, .stat-number, .stat-label, .chart-label-text, .chart-label-value, .funnel-label, .funnel-value, .circular-progress-value, .circular-progress-text, .timeline-content h3, .timeline-content p, .feature-card h3, .feature-card p, .comparison li, th, td');
            
            elements.forEach(el => {
                if (isEditMode) {
                    el.setAttribute('contenteditable', 'true');
                } else {
                    el.removeAttribute('contenteditable');
                }
            });
            console.log(isEditMode ? '✏️ Modo edición activado' : '💾 Modo edición desactivado');
        }
    });
})();
