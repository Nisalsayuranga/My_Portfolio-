// Skill Bar Animation
document.addEventListener("DOMContentLoaded", function () {
    const skillsSection = document.querySelector("#skills");
    const progressBars = document.querySelectorAll(".progress");

    function showProgress() {
        progressBars.forEach(progressBar => {
            const value = progressBar.dataset.width;
            progressBar.style.width = value;
            progressBar.style.opacity = 1;
        });
    }

    function hideProgress() {
        progressBars.forEach(p => {
            p.style.width = 0;
            p.style.opacity = 0;
        });
    }

    // Set widths but keep hidden initially
    const skills = [
        { el: '.webdev', w: '95%' },
        { el: '.fullstack', w: '90%' },
        { el: '.python', w: '90%' },
        { el: '.java', w: '90%' },
        { el: '.c', w: '75%' },
        { el: '.packet', w: '90%' },
        { el: '.kali', w: '90%' },
        { el: '.graphic', w: '95%' },
        { el: '.net', w: '85%' },
        { el: '.sql', w: '80%' }
    ];

    skills.forEach(skill => {
        const bar = document.querySelector(skill.el);
        if (bar) bar.dataset.width = skill.w;
    });

    // Scroll Observer
    window.addEventListener('scroll', () => {
        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;

        if (sectionPos < screenPos) {
            showProgress();
        }
    });
});

const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');

        // Icon Swap
        const icon = burger.querySelector('i');
        if (burger.classList.contains('toggle')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

navSlide();