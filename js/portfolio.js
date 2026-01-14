let scene, camera, renderer;
let particles = [];

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector('#bg'),
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.setZ(30);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0x64ffda,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    particles.push(particlesMesh);

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    particles.forEach(particle => {
        particle.rotation.x += 0.0001;
        particle.rotation.y += 0.0001;
    });

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (scrollProgress) {
        const scrollPercent = (window.scrollY) / (document.documentElement.scrollHeight - window.innerHeight) || 0;
        scrollProgress.style.transform = `scaleX(${scrollPercent})`;
    }
});


(() => {
    const obsOptions = {
        root: null,
        rootMargin: '0px 0px -40% 0px', 
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            if (!id) return;
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (entry.isIntersecting) {
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                if (link) link.classList.add('active');
            }
        });
    }, obsOptions);

    document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));
})();

const fadeElems = document.querySelectorAll('.fade-in');
const appearOptions = {
    threshold: 0.3,
    rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

fadeElems.forEach(elem => {
    appearOnScroll.observe(elem);
});

document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    gsap.to(scene.rotation, {
        y: mouseX * 0.3,
        x: -mouseY * 0.3,
        duration: 2
    });
});


const formGroups = document.querySelectorAll('.form-group');

formGroups.forEach(group => {
    const input = group.querySelector('input, textarea');
    const highlight = group.querySelector('.form-highlight');

    input.addEventListener('focus', () => {
        highlight.style.width = '100%';
    });

    input.addEventListener('blur', () => {
        if (!input.value) {
            highlight.style.width = '0';
        }
    });
});

const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

gsap.from('.hero-content', {
    opacity: 0,
    y: 100,
    duration: 1,
    ease: 'power3.out'
});

gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: index * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top bottom-=100',
            end: 'top center',
            toggleActions: 'play none none reverse',
            markers: false
        }
    });
});

gsap.from('.project-link', {
    opacity: 1,
    x: -20,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.project-card',
        start: 'top center+=200',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.tech-badge', {
    opacity: 1,
    scale: 0.8,
    duration: 0.5,
    stagger: 0.05,
    ease: 'back.out(1.7)',
    scrollTrigger: {
        trigger: '.tech-stack',
        start: 'top center+=300',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.project-link', {
    opacity: 1,
    x: -20,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.project-card',
        start: 'top center+=200',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.skill-card', {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: '.skills-container',
        start: 'top center+=100',
        end: 'bottom center',
        toggleActions: 'play none none reverse'
    }
});

gsap.to('.skill-card i', {
    rotateY: 360,
    duration: 1.5,
    ease: 'power1.inOut',
    scrollTrigger: {
        trigger: '.skills-container',
        start: 'top center',
        toggleActions: 'play none none reverse'
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
    });
});

(function() {
    const techStack = document.querySelector('.tech-stack');
    const items = Array.from(document.querySelectorAll('.tech-item'));
    if (!techStack || items.length === 0) return;

    const radius = 250; 
    const depth = 100; 
    let time = 0;
    let isRunning = true;

    function updateOrbit() {
        time += 0.005; 
        
        items.forEach((item, index) => {
            const angle = (index / items.length) * Math.PI * 2 + time;
            
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius * 0.3;
            const z = Math.sin(angle) * depth;
            
            const scale = map(z, -depth, depth, 0.8, 1.2);
            const opacity = map(z, -depth, depth, 0.4, 1);
            
            item.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;
            item.style.opacity = opacity;
            
            item.style.zIndex = Math.round(z + 1000);
        });

        if (isRunning) {
            requestAnimationFrame(updateOrbit);
        }
    }

    function map(value, start1, stop1, start2, stop2) {
        return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
    }

    updateOrbit();

    const avatar = document.querySelector('.avatar-container');
    if (avatar) {
        avatar.addEventListener('mouseenter', () => { isRunning = false; });
        avatar.addEventListener('mouseleave', () => {
            if (!isRunning) {
                isRunning = true;
                requestAnimationFrame(updateOrbit);
            }
        });
    }

})();

(function() {
    const name = document.querySelector('.glitch-text');
    if (!name) return;
    name.addEventListener('mouseenter', () => name.classList.add('pause'));
    name.addEventListener('mouseleave', () => name.classList.remove('pause'));
    document.addEventListener('focusin', (e) => {
        if (e.target.closest('form')) name.classList.add('pause');
    });
    document.addEventListener('focusout', (e) => {
        if (!document.activeElement.closest('form')) name.classList.remove('pause');
    });
})();

(function() {
    const indicator = document.querySelector('.scroll-indicator');
    if (!indicator) return;
    indicator.style.cursor = 'pointer';
    indicator.addEventListener('click', () => {
        const target = document.querySelector('#work');
        if (target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
})();

(function() {
    const form = document.getElementById('contactForm');
    const feedback = document.querySelector('.form-feedback');
    if (!form) return;

    form.querySelectorAll('.form-label input, .form-label textarea').forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input.parentElement, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        input.addEventListener('blur', () => {
            gsap.to(input.parentElement, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-button');
        
        btn.disabled = true;
        form.querySelectorAll('input, textarea').forEach(el => el.disabled = true);
        
        const timeline = gsap.timeline();
        timeline
            .to(btn, {
                scale: 0.95,
                duration: 0.1
            })
            .to(btn, {
                width: btn.offsetWidth,
                duration: 0
            })
            .to(btn, {
                innerHTML: '<i class="fas fa-circle-notch fa-spin"></i>',
                duration: 0.1
            });

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            timeline
                .to(btn, {
                    innerHTML: '<i class="fas fa-check"></i>',
                    background: '#64ffda',
                    duration: 0.1
                })
                .to(feedback, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3
                });

            feedback.textContent = 'Message sent successfully! I\'ll get back to you soon.';
            feedback.classList.add('success');

            gsap.to(form.querySelectorAll('.form-label'), {
                y: 10,
                opacity: 0,
                duration: 0.3,
                stagger: 0.1,
                onComplete: () => {
                    form.reset();
                    gsap.set(form.querySelectorAll('.form-label'), { clearProps: 'all' });
                }
            });

            setTimeout(() => {
                timeline.reverse();
                btn.disabled = false;
                btn.innerHTML = 'Send Message';
                form.querySelectorAll('input, textarea').forEach(el => el.disabled = false);
                gsap.to(feedback, {
                    opacity: 0,
                    y: 10,
                    duration: 0.3,
                    delay: 2
                });
            }, 2000);

        } catch (error) {
            timeline
                .to(btn, {
                    innerHTML: '<i class="fas fa-exclamation-circle"></i>',
                    background: '#ff6b6b',
                    duration: 0.1
                })
                .to(feedback, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3
                });

            feedback.textContent = 'Oops! Something went wrong. Please try again.';
            feedback.classList.add('error');

            setTimeout(() => {
                timeline.reverse();
                btn.disabled = false;
                btn.innerHTML = 'Send Message';
                form.querySelectorAll('input, textarea').forEach(el => el.disabled = false);
                gsap.to(feedback, {
                    opacity: 0,
                    y: 10,
                    duration: 0.3,
                    delay: 2
                });
            }, 2000);
        }
    });
})();

(function() {
    document.querySelectorAll('.project-card .btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.textContent.trim().toLowerCase();
            if (action === 'live' || action === 'demo' || action === 'explore') {
                const el = document.querySelector('#work');
                if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
            } else {
                alert('This is a demo placeholder. Replace with real links.');
            }
        });
    });
})();
// ==== Hiệu ứng Typewriter FIX 100%: Network Admin → xóa → IT Helpdesk ====
(function() {
    const textSpan = document.querySelector('.typewriter-text');
    const professionElement = document.querySelector('.profession');
    if (!textSpan || !professionElement) return;

    const originalText = "Network Admin";
    const finalText = "IT Helpdesk";

    let currentText = originalText;
    let charIndex = originalText.length;
    let isDeleting = false;

    const typingSpeed = 100;        // tốc độ gõ
    const deletingSpeed = 70;       // tốc độ xóa
    const pauseBeforeDelete = 3000; // dừng trước khi xóa
    const pauseAfterDelete = 800;   // dừng sau xóa

    // Con trỏ nháy
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.innerHTML = '|';
    professionElement.appendChild(cursor);

    // CSS con trỏ
    const style = document.createElement('style');
    style.textContent = `
        .typewriter-cursor {
            font-weight: bold;
            color: var(--accent-color);
            animation: blink 1s infinite;
            margin-left: 6px;
            font-size: 1.1em;
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    function type() {
        textSpan.textContent = currentText;

        if (!isDeleting && currentText === originalText) {
            // Dừng trước khi xóa
            setTimeout(() => {
                isDeleting = true;
                type();
            }, pauseBeforeDelete);
            return;
        }

        if (isDeleting && charIndex > 0) {
            // Đang xóa
            charIndex--;
            currentText = originalText.substring(0, charIndex);
            setTimeout(type, deletingSpeed);
            return;
        }

        if (isDeleting && charIndex === 0) {
            // Xóa xong → chuyển sang gõ
            isDeleting = false;
            currentText = "";
            charIndex = 0;
            setTimeout(type, pauseAfterDelete);
            return;
        }

        if (!isDeleting && charIndex < finalText.length) {
            // Đang gõ
            charIndex++;
            currentText = finalText.substring(0, charIndex);
            setTimeout(type, typingSpeed);
            return;
        }

        // Gõ xong → dừng hẳn (con trỏ vẫn nháy)
    }

    // Bắt đầu
    window.addEventListener('load', () => {
        setTimeout(type, 800);
    });
})();