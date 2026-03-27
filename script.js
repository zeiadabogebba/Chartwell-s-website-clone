document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    const themeBtn = document.getElementById('themeToggle');
    const themeIcon = themeBtn.querySelector('i');
    
    const applyTheme = (isDark) => {
        body.classList.toggle('nightMode', isDark);
        themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };

    if (localStorage.getItem('theme') === 'dark') applyTheme(true);
    themeBtn.addEventListener('click', () => applyTheme(!body.classList.contains('nightMode')));

    const letters = "abcdefghijklmnopqrstuvwxyz";
    const scramble = (el) => {
        if (el.dataset.running === "true") return;
        el.dataset.running = "true";
        
        let iteration = 0;
        const originalValue = el.dataset.value;
        const interval = setInterval(() => {
            el.innerText = originalValue.split("")
                .map((letter, index) => {
                    if (index < iteration) return originalValue[index];
                    return letters[Math.floor(Math.random() * letters.length)];
                }).join("");
            
            if (iteration >= originalValue.length) {
                clearInterval(interval);
                el.dataset.running = "false";
            }
            iteration += 1 / 3;
        }, 30);
    };

    const scrambleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.cardTitle, .cardList li').forEach(el => scramble(el));
                scrambleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    document.querySelectorAll('.infoCard').forEach(card => {
        card.querySelectorAll('.cardTitle, .cardList li').forEach(el => el.dataset.value = el.innerText);
        scrambleObserver.observe(card);
    });

    const goTopBtn = document.getElementById('goTopBtn');
    window.addEventListener('scroll', () => {
        goTopBtn.classList.toggle('visible', window.scrollY > 300);
    });
    goTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const stats = document.querySelectorAll('.statNumber');
    const animateStat = (el) => {
        const target = +el.dataset.target;
        const speed = 2000;
        let start = 0;
        const step = (now) => {
            if (!start) start = now;
            const progress = Math.min((now - start) / speed, 1);
            el.textContent = Math.floor(progress * target);
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStat(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(s => statsObserver.observe(s));

    const menuBtn = document.getElementById('menuToggle');
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const closeBtn = document.getElementById('closeSidebar');

    const toggleSidebar = (show) => {
        sidebar.classList.toggle('open', show);
        overlay.classList.toggle('visible', show);
        body.style.overflow = show ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => toggleSidebar(true));
    [closeBtn, overlay].forEach(btn => btn.addEventListener('click', () => toggleSidebar(false)));

    const sidebarSearchBtn = document.getElementById('sidebarSearchBtn');
    const sidebarSearchInput = document.getElementById('sidebarSearchInput');
    sidebarSearchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebarSearchInput.classList.toggle('expanded');
        if (sidebarSearchInput.classList.contains('expanded')) sidebarSearchInput.focus();
    });

    document.querySelectorAll('.accordionHeader').forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const isActive = header.classList.contains('active');
            
            document.querySelectorAll('.accordionHeader').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
                h.nextElementSibling.classList.remove('open');
            });

            if (!isActive) {
                header.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
                body.classList.add('open');
            }
        });
    });

    const searchBtn = document.getElementById('searchToggle');
    const searchInput = document.getElementById('navSearchInput');
    searchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        searchInput.classList.toggle('expanded');
        if (searchInput.classList.contains('expanded')) searchInput.focus();
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.searchWrapper')) searchInput.classList.remove('expanded');
    });

    const aosItems = document.querySelectorAll('.aosInit');
    const aosObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aosAnimate');
                aosObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    aosItems.forEach(item => aosObserver.observe(item));

    document.querySelectorAll('.infoCard').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
        });
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            const fields = [
                { id: 'fullName', err: 'nameError' },
                { id: 'emailAddress', err: 'emailError', reg: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
                { id: 'yourMessage', err: 'messageError' }
            ];

            fields.forEach(f => {
                const el = document.getElementById(f.id);
                const msg = document.getElementById(f.err);
                const val = el.value.trim();
                const ok = f.reg ? f.reg.test(val) : val.length > 0;
                
                el.classList.toggle('invalid', !ok);
                msg.classList.toggle('visible', !ok);
                if (!ok) isValid = false;
            });

            if (isValid) {
                document.getElementById('formSuccess').classList.add('visible');
                contactForm.reset();
                setTimeout(() => document.getElementById('formSuccess').classList.remove('visible'), 5000);
            }
        });
    }

    const bioOverlay = document.getElementById('bioModalOverlay');
    const bioName = document.getElementById('bioModalName');
    const bioText = document.getElementById('bioModalText');
    const bioClose = document.getElementById('bioModalClose');

    document.querySelectorAll('.memberCard').forEach(card => {
        card.addEventListener('click', () => {
            bioName.textContent = card.querySelector('.memberName').textContent;
            bioText.textContent = card.dataset.bio;
            bioOverlay.classList.add('active');
            body.style.overflow = 'hidden';
        });
    });

    const closeBio = () => {
        bioOverlay.classList.remove('active');
        body.style.overflow = '';
    };

    bioClose.addEventListener('click', closeBio);
    bioOverlay.addEventListener('click', (e) => {
        if (e.target === bioOverlay) closeBio();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeBio();
    });
});
