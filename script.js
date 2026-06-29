document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Animation (Fade-and-Scale)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Sticky Navbar Behavior
    const nav = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            nav.classList.add('glass-nav', 'py-4');
            nav.classList.remove('py-6');
        } else {
            nav.classList.remove('glass-nav', 'py-4');
            nav.classList.add('py-6');
        }

        if (currentScroll > lastScroll && currentScroll > 500) {
            // Scrolling down
            nav.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            nav.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });

    // 3. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu');

    if(menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    }

    // 4. Filter Drawer Toggle
    const filterBtn = document.getElementById('filter-btn');
    const filterDrawer = document.getElementById('filter-drawer');
    const closeFilterBtn = document.getElementById('close-filter');

    if(filterBtn && filterDrawer) {
        filterBtn.addEventListener('click', () => {
            filterDrawer.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        closeFilterBtn.addEventListener('click', () => {
            filterDrawer.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    }

    // 5. Wishlist Toggle
    const wishlistBtns = document.querySelectorAll('.wishlist-toggle');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            if(icon.classList.contains('ri-heart-line')) {
                icon.classList.replace('ri-heart-line', 'ri-heart-fill');
                icon.style.color = '#ff4d4d';
            } else {
                icon.classList.replace('ri-heart-fill', 'ri-heart-line');
                icon.style.color = 'currentColor';
            }
        });
    });

    // 6. Quantity Counter
    const qtyControls = document.querySelectorAll('.qty-control');
    qtyControls.forEach(control => {
        const minus = control.querySelector('.minus');
        const plus = control.querySelector('.plus');
        const input = control.querySelector('input');

        minus.addEventListener('click', () => {
            let val = parseInt(input.value);
            if(val > 1) input.value = val - 1;
        });

        plus.addEventListener('click', () => {
            let val = parseInt(input.value);
            input.value = val + 1;
        });
    });
});
