// Typing effect for hero text
const typingText = "I build beautiful and functional web applications.";
let typingIndex = 0;

function startTypingEffect() {
  const typingElement = document.getElementById('typing');
  if (!typingElement) return;

  if (typingIndex < typingText.length) {
    typingElement.textContent += typingText.charAt(typingIndex);
    typingIndex += 1;
    setTimeout(startTypingEffect, 50);
  }
}

// Smooth scroll for navigation links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Navbar shadow on scroll
function initNavbarShadow() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const setShadow = () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
  };

  setShadow();
  window.addEventListener('scroll', setShadow);
}

// Contact form submission with mailto link
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();
    const message = this.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    const mailto = `mailto:kotagirisrihasini@gmail.com?subject=${encodeURIComponent('Message from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
    window.location.href = mailto;
    this.reset();
  });
}

// Hero image upload and localStorage persistence
function initHeroImageUpload() {
  const imageInput = document.getElementById('imageInput');
  const heroImage = document.getElementById('heroImage');
  const uploadButton = document.getElementById('imageUploadBtn');

  if (!imageInput || !heroImage || !uploadButton) return;

  const showUploadButton = () => {
    uploadButton.style.display = 'inline-flex';
  };

  const showHeroImage = () => {
    heroImage.style.display = 'inline-block';
  };

  imageInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
      const base64 = event.target.result;
      heroImage.src = base64;
      showHeroImage();
      localStorage.setItem('heroImageBase64', base64);
    };
    reader.readAsDataURL(file);
  });

  heroImage.addEventListener('error', function () {
    heroImage.style.display = 'none';
    showUploadButton();
  });

  heroImage.addEventListener('load', showHeroImage);

  const savedImage = localStorage.getItem('heroImageBase64');
  if (savedImage) {
    heroImage.src = savedImage;
  } else {
    showUploadButton();
  }
}

// Animate sections on scroll
function initScrollAnimations() {
  const observedElements = document.querySelectorAll('.project-card, .service-card, .skill-item, .about-content, .contact-form, .contact-info');
  if (!observedElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' });

  observedElements.forEach(el => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
}

// Highlight active nav link on scroll
function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  if (!navLinks.length || !sections.length) return;

  const updateActiveLink = () => {
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.pageYOffset >= sectionTop - 200) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === currentSectionId) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();
}

window.addEventListener('DOMContentLoaded', () => {
  startTypingEffect();
  initSmoothScroll();
  initNavbarShadow();
  initContactForm();
  initHeroImageUpload();
  initScrollAnimations();
  initActiveNavLink();
});