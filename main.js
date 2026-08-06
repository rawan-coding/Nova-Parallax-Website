let stars = document.getElementById('stars')
let moon2 = document.getElementById('moon2')
let mountains3 = document.getElementById('mountains3')
let mountains4 = document.getElementById('mountains4')
let river = document.getElementById('river')
let boat = document.getElementById('boat')
let NOVA = document.querySelector('.NOVA')
window.onscroll = function () {
    let value = scrollY;
    stars.style.left = value + 'px';
    moon2.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 3 + 'px';
    NOVA.style.fontSize = value + 'px';
    if (scrollY >= 130) {
        NOVA.style.fontSize = '130px';
        NOVA.style.position = 'fixed';
        NOVA.style.top = '20px';
        NOVA.style.left = '50%';
        NOVA.style.transform = 'translateX(-50%)';
        NOVA.style.zIndex = '1';  // بدل 999 أو 10

        if (scrollY >= 445) {
            NOVA.style.display = 'none';
        } else {
            NOVA.style.display = 'block';
        }
    } else {
        NOVA.style.fontSize = '';
        NOVA.style.position = '';
        NOVA.style.top = '';
        NOVA.style.left = '';
        NOVA.style.transform = '';
        NOVA.style.zIndex = '';
        NOVA.style.display = 'block';
    }
    if (scrollY >= 122) {
        document.querySelector('.main').style.background = 'linear-gradient(#376281, #10001f)';
    } else {
        document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
    }

}
// about start
// about start
document.addEventListener('DOMContentLoaded', () => {
    // about start
    const sections = document.querySelectorAll('section, div[id]');
    const navLinks = document.querySelectorAll('ul a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    const aboutSection = document.querySelector('.about-wrapper');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else {
                entry.target.classList.remove('show');
            }
        });
    }, { threshold: 0.2 });

    observer.observe(aboutSection);
});