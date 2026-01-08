// ============================================
// MAIN JAVASCRIPT - DR. SEBASTIÃO LAVOLI RAMOS
// Interatividade e Funcionalidades
// ============================================

// ============================================
// NAVEGAÇÃO E MENU MOBILE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Menu Toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navList = document.querySelector('.nav-list');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navList.classList.toggle('active');
      document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Fechar menu ao clicar em link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (navList.classList.contains('active')) {
        navList.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // ============================================
  // SCROLL SUAVE PARA ÂNCORAS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Ignorar links vazios ou apenas "#"
      if (href === '#' || href === '') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // HEADER SCROLL EFFECT
  // ============================================
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // ============================================
  // ANIMAÇÃO DE FADE-IN AO SCROLL
  // ============================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
  });

  // ============================================
  // FAQ ACCORDION
  // ============================================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const isActive = this.classList.contains('active');
      
      // Fechar todas as perguntas
      faqQuestions.forEach(q => {
        q.classList.remove('active');
        q.nextElementSibling.classList.remove('active');
      });

      // Abrir a pergunta clicada se não estava ativa
      if (!isActive) {
        this.classList.add('active');
        this.nextElementSibling.classList.add('active');
      }
    });
  });

  // ============================================
  // VALIDAÇÃO DE FORMULÁRIO
  // ============================================
  const contactForm = document.querySelector('#contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validação básica
      const name = this.querySelector('[name="name"]');
      const email = this.querySelector('[name="email"]');
      const phone = this.querySelector('[name="phone"]');
      const message = this.querySelector('[name="message"]');
      
      let isValid = true;
      let errorMessage = '';

      // Validar nome
      if (!name.value.trim()) {
        isValid = false;
        errorMessage += 'Por favor, informe seu nome.\n';
        name.style.borderColor = 'red';
      } else {
        name.style.borderColor = '';
      }

      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value)) {
        isValid = false;
        errorMessage += 'Por favor, informe um e-mail válido.\n';
        email.style.borderColor = 'red';
      } else {
        email.style.borderColor = '';
      }

      // Validar telefone
      if (!phone.value.trim()) {
        isValid = false;
        errorMessage += 'Por favor, informe seu telefone.\n';
        phone.style.borderColor = 'red';
      } else {
        phone.style.borderColor = '';
      }

      // Validar mensagem
      if (!message.value.trim()) {
        isValid = false;
        errorMessage += 'Por favor, escreva uma mensagem.\n';
        message.style.borderColor = 'red';
      } else {
        message.style.borderColor = '';
      }

      if (isValid) {
        // Aqui você pode adicionar a lógica de envio do formulário
        // Por exemplo, enviar via AJAX para um servidor
        
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        this.reset();
      } else {
        alert(errorMessage);
      }
    });

    // Remover borda vermelha ao digitar
    const formInputs = contactForm.querySelectorAll('.form-input, .form-textarea');
    formInputs.forEach(input => {
      input.addEventListener('input', function() {
        this.style.borderColor = '';
      });
    });
  }

  // ============================================
  // MÁSCARA DE TELEFONE
  // ============================================
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  
  phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.length <= 11) {
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        value = value.replace(/(\d)(\d{4})$/, '$1-$2');
      }
      
      e.target.value = value;
    });
  });

  // ============================================
  // ACTIVE LINK NA NAVEGAÇÃO
  // ============================================
  function setActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 150) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink);

  // ============================================
  // PREVENÇÃO DE SPAM NO FORMULÁRIO
  // ============================================
  let formSubmitted = false;
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      if (formSubmitted) {
        e.preventDefault();
        alert('Aguarde um momento antes de enviar outra mensagem.');
        return false;
      }
      
      formSubmitted = true;
      
      // Resetar após 30 segundos
      setTimeout(() => {
        formSubmitted = false;
      }, 30000);
    });
  }

  // ============================================
  // LAZY LOADING DE IMAGENS
  // ============================================
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));

  // ============================================
  // SCROLL TO TOP (opcional)
  // ============================================
  const scrollTopBtn = document.querySelector('.scroll-top');
  
  if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
      } else {
        scrollTopBtn.style.display = 'none';
      }
    });

    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

// Debounce para otimizar eventos de scroll
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}
