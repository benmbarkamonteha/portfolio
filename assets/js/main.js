/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId)

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle', 'nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
        } else {
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    //     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
sr.reveal('.home__social-icon', { interval: 200 });
sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 });
document.querySelectorAll('.carousel').forEach(carousel => {
    const viewport = carousel.querySelector('.carousel__viewport');
    const slides = carousel.querySelectorAll('.carousel__slide');
    const navContainer = carousel.querySelector('.carousel__navigation');
    let currentIndex = 0;
    let interval;

    // Create navigation dots dynamically
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel__navigation-button');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        navContainer.appendChild(dot);
    });

    const dots = navContainer.querySelectorAll('.carousel__navigation-button');

    function goToSlide(index) {
        viewport.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        const nextIndex = (currentIndex + 1) % slides.length;
        goToSlide(nextIndex);
    }

    function startAutoplay() {
        interval = setInterval(nextSlide, 4000);
    }

    function stopAutoplay() {
        clearInterval(interval);
    }

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
});
const translations = {
    fr: {
        logo: "Monteha",
        home: "Acceuil",
        about_nav: "À propos",
        skills_nav: "Compétences",
        projects: "Projets",
        contact_nav: "Contact",
        download_cv: "CV",
                home_title: `<h1>Salut, c'est <span class="home__title-color">Monteha</span></h1>
                     <h2>Je suis une développeuse full-stack</h2>`,
        contact_me: "Contactez moi",
        see_projects: "Voir mes projets",
        about_title: "À propos de moi",
        about_subtitle: "C'est Monteha",
        about_text: 'Une <b>développeuse Full-Stack</b> passionnée par la création d’applications web modernes et intuitives, diplômée en développement des systèmes d’Information à l’ISET de Bizerte.<br> <b>Curieuse</b> et <b>rigoureuse</b>, j’aime relever de nouveaux défis techniques, apprendre en continu et contribuer à des projets innovants qui allient performance, design et expérience utilisateur. Aujourd’hui, je souhaite <b>rejoindre une équipe dynamique</b> où je pourrai mettre à profit mes compétences en <b style="color: red;">Angular</b>, <b style="color: green;">Spring Boot</b> et <b>MEAN Stack</b>, tout en continuant à évoluer dans le monde du développement web.',
        skills: "Mes compétences",
        about:"À propos de moi",
        data_base:"base de données",
        work: "Mes projets",
        contact:"Contactez moi",
        ats_dec: "Conception et développement d’une application web HireSync de gestion du recrutement (ATS) intégrant une API d’intelligence artificielle pour l’analyse automatique des CV et le matching intelligent entre les profils des candidats et les offres.",
        interpro_desc: "Conception et développement d’une application web InterviewPro pour rechercher et postuler à des offres d’emploi.",
        contact_dec: "Je suis ouverte à de nouvelles opportunités professionnelles. N’hésitez pas à me contacter pour discuter de vos projets de développement ou de nouveaux défis techniques.",
        loc: "Localisation : El aouina,tunis,Tunisie",
        tél:"Téléphone",
        whatsapp_key: "Si vous êtes intéressé par mon profil et le trouvez intéressant, n'hésitez pas à me contacter.",
        code: `<pre style="line-height: 0.5;">
<span class="code-line"><span class="keyword">const</span> <span class="var">developpeuse</span> <span class="operator">=</span> <span class="punctuation">{</span></span>
<span class="code-line">  <span class="property">nom</span><span class="operator">:</span> <span class="string">"Monteha Ben Mbarka"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">email</span><span class="operator">:</span> <span class="string">"benmbarkamonteha1@gmail.com"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">localisation</span><span class="operator">:</span> <span class="string">"Zaghouane, Tunisie"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">disponible</span><span class="operator">:</span> <span class="boolean">true</span><span class="punctuation">,</span></span>
<span class="code-line"><span class="punctuation">};</span></span>
<span class="code-line"><span class="comment">// Prête à relever de nouveaux défis 🚀</span></span>
</pre>`
    },
    en: {
        logo: "Monteha",
        home: "Home",
        about_nav: "About",
        skills: "Skills",
        projects: "Projects",
        contact_nav: "Contact",
        download_cv: "CV",
        home_title: `
    <h1>Hi, I'm <span class="home__title-color">Monteha</span></h1>
    <h2>I am a Full-Stack Developer</h2>
  `,
        contact_me: "Contact Me",
        see_projects: "See My Projects",
        about_title: "About Me",
        about_subtitle: "I'm Monteha",
        about_text: 'A <b>Full-Stack Developer</b> passionate about creating modern and intuitive web applications, graduated in Information Systems Development from ISET Bizerte.<br> <b>Curious</b> and <b>meticulous</b>, I enjoy taking on new technical challenges, continuously learning, and contributing to innovative projects that combine performance, design, and user experience. Today, I aim to <b>join a dynamic team</b> where I can leverage my skills in <b style="color: red;">Angular</b>, <b style="color: green;">Spring Boot</b>, and <b>MEAN Stack</b>, while continuing to grow in the world of web development.',
        skills: "My Skills",
        about:"About me",
        data_base:"Data base",
                contact:"Contact me",

        work: "My Projects",
        ats_dec: "Design and development of the HireSync web application for recruitment management (ATS) integrating an AI API for automatic CV analysis and intelligent matching between candidate profiles and job offers.",
        interpro_desc: "Design and development of the InterviewPro web application to search and apply for job offers.",
        contact_dec: "I’m open to new professional opportunities. Feel free to contact me to discuss your development projects or new technical challenges.",
        loc: "Location: El aouina,tunis, Tunisia",
        tél:"Phone",
        whatsapp_key: "If you are interested in my profile and find it relevant, do not hesitate to contact me.",
        code: `<pre style="line-height: 0.5;">
<span class="code-line"><span class="keyword">const</span> <span class="var">developer</span> <span class="operator">=</span> <span class="punctuation">{</span></span>
<span class="code-line">  <span class="property">name</span><span class="operator">:</span> <span class="string">"Monteha Ben Mbarka"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">email</span><span class="operator">:</span> <span class="string">"benmbarkamonteha1@gmail.com"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">location</span><span class="operator">:</span> <span class="string">"Zaghouane, Tunisia"</span><span class="punctuation">,</span></span>
<span class="code-line">  <span class="property">available</span><span class="operator">:</span> <span class="boolean">true</span><span class="punctuation">,</span></span>
<span class="code-line"><span class="punctuation">};</span></span>
<span class="code-line"><span class="comment">// Ready for new challenges 🚀</span></span>
</pre>`
    }
};

const elements = document.querySelectorAll("[data-key]");

function setLanguage(lang) {
    elements.forEach(el => {
        const key = el.getAttribute("data-key");
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}
const langSelect = document.getElementById('lang-select');
langSelect.addEventListener('change', () => setLanguage(langSelect.value));

const cvDownload = document.getElementById('cv-download');

langSelect.addEventListener('change', () => {
    if (langSelect.value === 'fr') {
        cvDownload.href = './assets/cv/Montehabenmbarka_cv(fr).pdf';
        cvDownload.querySelector('span').innerHTML = '<i class="bi bi-file-earmark-arrow-down-fill"></i> CV';
    } else if (langSelect.value === 'en') {
        cvDownload.href = './assets/cv/Montehabenmbarka_cv(eng).pdf';
        cvDownload.querySelector('span').innerHTML = '<i class="bi bi-file-earmark-arrow-down-fill"></i> CV';
    }
});
// Buttons
document.getElementById("fr-btn").addEventListener("click", () => setLanguage("fr"));
document.getElementById("en-btn").addEventListener("click", () => setLanguage("en"));

// Default language
setLanguage("fr");
