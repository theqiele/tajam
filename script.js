document.addEventListener('DOMContentLoaded', function () {

    const heroDots = document.querySelectorAll('.hero-section .dot');
    const heroTitle = document.querySelector('.hero-title');
    const heroText = document.querySelector('.hero-text');

    const heroSlides = [
        {
            title: 'We Are Awesome Creative Agency',
            text: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit."
        },
        {
            title: 'We Build Digital Experiences',
            text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
        },
        {
            title: 'Design That Inspires',
            text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
        },
        {
            title: 'Ideas Into Reality',
            text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.'
        }
    ];

    let heroIndex = 0;

    function showHeroSlide(index) {
        heroIndex = index;
        heroDots.forEach((d, i) => d.classList.toggle('active', i === index));
        if (heroTitle) heroTitle.textContent = heroSlides[index].title;
        if (heroText) heroText.textContent = heroSlides[index].text;
    }

    heroDots.forEach((dot, i) => dot.addEventListener('click', () => showHeroSlide(i)));

    if (heroDots.length) {
        let heroTimer = setInterval(() => showHeroSlide((heroIndex + 1) % heroSlides.length), 6000);
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => clearInterval(heroTimer));
            heroSection.addEventListener('mouseleave', () => {
                heroTimer = setInterval(() => showHeroSlide((heroIndex + 1) % heroSlides.length), 6000);
            });
        }
    }

    const avatars = document.querySelectorAll('.avatars-row .avatar');
    const arrowPrev = document.querySelector('.arrow-prev');
    const arrowNext = document.querySelector('.arrow-next');
    const quoteText = document.querySelector('.quote-text');
    const quoteAuthor = document.querySelector('.quote-author');
    const quoteRole = document.querySelector('.quote-role');

    const testimonials = [
        { name: 'JANE GALADRIEL', role: 'CEO TENGKUREP', text: "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio. Sed non mauris vitae erat consequat auctor eu in elit." },
        { name: 'JOHN DOE', role: 'DESIGNER', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris.' },
        { name: 'ANNA SMITH', role: 'PROJECT MANAGER', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
        { name: 'MICHAEL BROWN', role: 'DEVELOPER', text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.' },
        { name: 'OLIVIA WILSON', role: 'MARKETING', text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est qui dolorem ipsum.' }
    ];

    let testimonialIndex = 2;

    function showTestimonial(index) {
        testimonialIndex = (index + testimonials.length) % testimonials.length;
        avatars.forEach((av, i) => av.classList.toggle('active', i === testimonialIndex));
        if (quoteText) quoteText.textContent = testimonials[testimonialIndex].text;
        if (quoteAuthor) quoteAuthor.textContent = testimonials[testimonialIndex].name;
        if (quoteRole) quoteRole.textContent = testimonials[testimonialIndex].role;
    }

    if (arrowPrev) arrowPrev.addEventListener('click', () => showTestimonial(testimonialIndex - 1));
    if (arrowNext) arrowNext.addEventListener('click', () => showTestimonial(testimonialIndex + 1));
    avatars.forEach((av, i) => av.addEventListener('click', () => showTestimonial(i)));

    const openBtn = document.getElementById('openVideoBtn');
    const closeBtn = document.getElementById('closeVideoBtn');
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('localVideo');

    if (openBtn && modal && video) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            video.currentTime = 0;
            video.play().catch(() => {});
        });
    }

    function closeVideo() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeVideo);

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeVideo();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) closeVideo();
    });

    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    }, { rootMargin: '-40% 0px -60% 0px' });
    sections.forEach(s => observer.observe(s));

});