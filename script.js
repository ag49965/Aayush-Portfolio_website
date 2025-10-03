// --- JavaScript from script.js ---
const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero');
let lastScrollTop = 0;

// ADDED THESE NEW ELEMENT REFERENCES
const photographyImage = document.querySelector('.photography-image');
const photographyTitle = document.querySelector('.photography-main-title');
const photographyIntroText = document.querySelector('.photography-intro-text');
const photographySectionForAnim = document.querySelector('#photography');


function smoothScrollTo(endY, duration) {
  const startY = window.pageYOffset;
  const distance = endY - startY;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = progress < 0.5 ? 4 * progress * progress * progress : (progress - 1) * (2 * progress - 2) * (2 * progress - 2) + 1;
    window.scrollTo(0, startY + distance * ease);
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }
  requestAnimationFrame(animation);
}

document.querySelectorAll('.nav-links a, .navbar .logo a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = (targetId === '#') ? document.body : document.querySelector(targetId);
    
    if (targetElement) {
      const targetPosition = (targetId === '#') ? 0 : targetElement.getBoundingClientRect().top + window.pageYOffset;
      smoothScrollTo(targetPosition, 1500);
      
      const navLinks = document.getElementById('nav-links');
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        document.getElementById('menu-toggle').classList.remove('active');
      }
    }
  });
});

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop < 100) {
    navbar.classList.remove('hidden');
  } else if (scrollTop < lastScrollTop) {
    navbar.classList.remove('hidden');
  } else {
    navbar.classList.add('hidden');
  }
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  
  const heroHeight = hero.offsetHeight;
  if (heroHeight > 0) {
    let scrollPercent = scrollTop / heroHeight;
    if (scrollPercent > 1) scrollPercent = 1;
    const blurValue = scrollPercent * 10;
    hero.style.filter = `blur(${blurValue}px)`;
  }

  // ADDED THIS FUNCTION CALL
  if (window.innerWidth > 768) { // Only run this complex animation on desktop
    handlePhotographyScrollAnimation();
  }
});

// --- NEW: Intersection Observer for the "About Me" section ---
const aboutSection = document.querySelector('#about');
const aboutObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });
if (aboutSection) {
  aboutObserver.observe(aboutSection);
}
// --- END NEW CODE ---

const skillRows = document.querySelectorAll('.skill-row');
const handleSlide = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
};
const skillObserver = new IntersectionObserver(handleSlide, {
  root: null,
  threshold: 0.2
});
skillRows.forEach(row => {
    skillObserver.observe(row);
});

const photographySection = document.querySelector('#photography');
const photographyObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      photographySection.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });
if (photographySection) {
  photographyObserver.observe(photographySection);
}

const projectsWrapper = document.querySelector('.projects-wrapper');
const projectsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
if (projectsWrapper) {
    projectsObserver.observe(projectsWrapper);
}

const photographyIntro = document.querySelector('.photography-intro-text');
const photographyIntroObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });
if(photographyIntro) {
  photographyIntroObserver.observe(photographyIntro);
}

const projectTitle = document.querySelector('.project-title');
// Run animation only on non-touch devices
if (projectTitle && window.innerWidth > 768) {
    const text = projectTitle.textContent;
    projectTitle.textContent = '';
    const letters = [];
    for (let i = 0; i < text.length; i++) {
        const letterSpan = document.createElement('span');
        letterSpan.textContent = text[i];
        letterSpan.classList.add('letter');
        if (text[i] === ' ') letterSpan.style.padding = '0 0.2em';
        projectTitle.appendChild(letterSpan);
        letters.push({ element: letterSpan, currentScale: 1, targetScale: 1 });
    }
    projectTitle.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        letters.forEach(letter => {
            const rect = letter.element.getBoundingClientRect();
            const letterCenterX = rect.left + rect.width / 2;
            const letterCenterY = rect.top + rect.height / 2;
            const distance = Math.sqrt(Math.pow(clientX - letterCenterX, 2) + Math.pow(clientY - letterCenterY, 2));
            const maxDistance = 100;
            letter.targetScale = (distance < maxDistance) ? 1 + (1 - distance / maxDistance) * 0.8 : 1;
        });
    });
    projectTitle.addEventListener('mouseleave', () => {
        letters.forEach(letter => { letter.targetScale = 1; });
    });
    function animateLetters() {
        letters.forEach(letter => {
            const smoothing = 0.1;
            letter.currentScale += (letter.targetScale - letter.currentScale) * smoothing;
            letter.element.style.transform = `scale(${letter.currentScale})`;
        });
        requestAnimationFrame(animateLetters);
    }
    animateLetters();
}

function initParticleAnimation(canvas) {
  if (canvas && typeof THREE !== 'undefined') {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const particleCount = 2000;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i++) {
          positions[i] = (Math.random() - 0.5) * 10;
      }
      const particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particlesMaterial = new THREE.PointsMaterial({
          color: 0x00bbd4,
          size: 0.02,
          blending: THREE.AdditiveBlending
      });
      const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particleSystem);

      camera.position.z = 5;

      const mouse = new THREE.Vector2();
      window.addEventListener('mousemove', (event) => {
          mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
          mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
      });

      const clock = new THREE.Clock();
      const animate = () => {
          const elapsedTime = clock.getElapsedTime();
          particleSystem.rotation.y = elapsedTime * 0.1;
          camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05;
          camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.05;
          renderer.render(scene, camera);
          requestAnimationFrame(animate);
      };
      animate();

      window.addEventListener('resize', () => {
          renderer.setSize(canvas.clientWidth, canvas.clientHeight);
          camera.aspect = canvas.clientWidth / canvas.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      });
  }
}

document.querySelectorAll('.skill-canvas').forEach(canvas => {
  initParticleAnimation(canvas);
});

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const mainContent = document.querySelector('main');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }

  // Close menu when a link is clicked
  document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  });
  
  // Close menu when clicking outside on the main content
  mainContent.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
  
  // Swipe to close functionality
  let touchstartX = 0;
  let touchendX = 0;

  function handleGesture() {
    if (touchendX > touchstartX + 50) { // Swiped right
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    }
  }

  navLinks.addEventListener('touchstart', e => {
    touchstartX = e.changedTouches[0].screenX;
  }, false);

  navLinks.addEventListener('touchend', e => {
    touchendX = e.changedTouches[0].screenX;
    handleGesture();
  }, false);
});

// ADDED THIS ENTIRE NEW FUNCTION
function handlePhotographyScrollAnimation() {
  if (!photographySectionForAnim || !photographyImage || !photographyTitle || !photographyIntroText) return;

  const rect = photographySectionForAnim.getBoundingClientRect();
  const sectionHeight = photographySectionForAnim.offsetHeight;
  const viewportHeight = window.innerHeight;

  // The section is sticky while its top is at 0. We calculate progress based on this phase.
  if (rect.top <= 0 && rect.bottom >= viewportHeight) {
    // progress within the sticky part. -rect.top is how much we've scrolled past the start.
    // The total scroll distance for the effect is the section's height minus one viewport height.
    let stickyProgress = Math.abs(rect.top) / (sectionHeight - viewportHeight);
    stickyProgress = Math.max(0, Math.min(1, stickyProgress));

    // --- Apply Animations based on stickyProgress ---

    // 1. Image zooms in from scale 1 to 1.1 and fades in
    const imageScale = 1 + stickyProgress * 0.1;
    photographyImage.style.transform = `scale(${imageScale})`;
    
    // 2. Title fades in, then fades out.
    // Fades in during the first 25% of the scroll, and out during the last 40%
    let titleOpacity = 0;
    if (stickyProgress < 0.25) {
        titleOpacity = stickyProgress / 0.25; // Fade in
    } else if (stickyProgress > 0.6) {
        titleOpacity = (1 - stickyProgress) / 0.4; // Fade out
    } else {
        titleOpacity = 1; // Stay visible in the middle
    }
    photographyTitle.style.opacity = Math.max(0, titleOpacity).toFixed(2);

    // 3. Intro text fades in towards the end of the scroll animation
    let introOpacity = 0;
    if (stickyProgress > 0.7) { // Start fading in after 70% of the scroll
        introOpacity = (stickyProgress - 0.7) / 0.3; // Animate over the last 30%
    }
    photographyIntroText.style.opacity = Math.max(0, introOpacity).toFixed(2);
    photographyIntroText.style.transform = `translateY(${50 * (1 - introOpacity)}px)`;

  } else if (rect.top > 0) {
    // Before the element is sticky, reset styles to initial state
    photographyImage.style.transform = 'scale(1)';
    photographyTitle.style.opacity = '0';
    photographyIntroText.style.opacity = '0';
    photographyIntroText.style.transform = 'translateY(50px)';
  }
}