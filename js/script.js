// js/script.js
document.addEventListener('DOMContentLoaded', () => {
    // Animação de Fade-in ao rolar
    const sections = document.querySelectorAll('.fade-in-section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Navegação ativa
    const navLinks = document.querySelectorAll('.nav-links a');
    const allSections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        allSections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIconText = document.getElementById('theme-icon-text');
    
    // Check local storage
    if(localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        if(themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun"></i> <span id="theme-icon-text">Claro</span>';
    }

    themeBtn?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i> <span id="theme-icon-text">Claro</span>';
        } else {
            localStorage.setItem('theme', 'light');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i> <span id="theme-icon-text">Escuro</span>';
        }
    });

    // Settings Dropdown
    const settingsBtn = document.getElementById('settings-btn');
    const settingsDropdown = document.getElementById('settings-dropdown');
    
    settingsBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (settingsDropdown && !settingsDropdown.contains(e.target)) {
            settingsDropdown.classList.remove('show');
        }
    });

    // Print & PDF
    const btnPrint = document.getElementById('btn-print');
    const btnPdf = document.getElementById('btn-pdf');

    btnPrint?.addEventListener('click', () => {
        window.print();
    });

    btnPdf?.addEventListener('click', () => {
        const element = document.body;
        const opt = {
            margin:       [0.5, 0, 0.5, 0],
            filename:     'Curriculo_AHB.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        // Hide elements not needed in PDF
        settingsDropdown?.classList.remove('show');
        const hideElements = document.querySelectorAll('.print-hide, .main-header, .main-footer');
        hideElements.forEach(el => el.style.display = 'none');
        
        // Temporarily remove dark mode for PDF generation
        const wasDark = body.classList.contains('dark-mode');
        if (wasDark) body.classList.remove('dark-mode');

        html2pdf().set(opt).from(element).save().then(() => {
            hideElements.forEach(el => el.style.display = '');
            if (wasDark) body.classList.add('dark-mode');
        });
    });

    // Mobile Hamburger Menu
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksList = document.querySelector('.nav-links');
    mobileMenu?.addEventListener('click', () => {
        navLinksList.classList.toggle('active');
    });
});