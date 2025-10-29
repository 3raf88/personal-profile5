// js/main.js

// تسجيل ScrollTrigger لتمكين حركات التمرير (Scroll Animations)
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // 1. تحديد الصفحة الحالية استنادًا إلى مسار URL
    const currentPage = window.location.pathname.split('/').pop();

    // 2. تشغيل وظائف الـ Animation الخاصة بالصفحة الحالية فقط
    
    // صفحة Home (index.html أو المسار الفارغ)
    if (currentPage === 'index.html' || currentPage === '') {
        // يتم استدعاء الدالة المعرفة في ملف js/hero-animations.js
        initHeroAnimations(); 
        
        // تشغيل حركات قسم About (يمكن إضافة حركات scroll لها هنا)
        initAboutScrollAnimation();
    } 
    
    // صفحة المشاريع (projects.html)
    else if (currentPage === 'projects.html') {
        // يتم استدعاء الدالة المعرفة في ملف js/project-animations.js
        initProjectAnimations();
    } 
    
    // صفحة المهارات (skills.html)
    else if (currentPage === 'skills.html') {
        // يتم استدعاء الدالة المعرفة في ملف js/skills-animations.js
        initSkillsAnimations();
    } 
    
    // صفحة التواصل (contact.html)
    else if (currentPage === 'contact.html') {
        // يتم استدعاء الدالة المعرفة في ملف js/contact-animations.js
        initContactAnimations();
    }

    // 3. منطق قائمة الهامبرغر (يبقى كما هو)
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    function toggleMenu() {
        hamburgerBtn.classList.toggle('is-active');
        navLinks.classList.toggle('nav-open');
        document.body.style.overflow = navLinks.classList.contains('nav-open') ? 'hidden' : '';
    }

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleMenu);
    }
    
    // إغلاق القائمة عند الضغط على أي رابط (مهم خاصة بدون Barba.js)
    const navItems = navLinks.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-open')) {
                toggleMenu(); 
                // بما أن الصفحة ستتم إعادة تحميلها، لا حاجة لمنطق خاص للانتقال
            }
        });
    });

});

// --- مثال بسيط لدالة Scroll Animation لقسم About (يجب أن توضع في هذا الملف أو في ملف منفصل) ---
function initAboutScrollAnimation() {
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
        gsap.from(aboutSection.querySelector('.about-container'), {
            opacity: 0,
            y: 100,
            duration: 1,
            scrollTrigger: {
                trigger: aboutSection,
                start: "top 80%", // تبدأ الحركة عندما يكون القسم مرئياً
                end: "bottom center",
                toggleActions: "play none none none"
            }
        });
    }
}