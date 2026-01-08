// ============================================
// WHATSAPP INTEGRATION
// Botão flutuante do WhatsApp
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // Número do WhatsApp (formato internacional)
    const whatsappNumber = '5511967470685';

    // Mensagem padrão
    const defaultMessage = 'Olá! Gostaria de agendar uma avaliação.';

    // Criar botão flutuante se não existir
    if (!document.querySelector('.whatsapp-float')) {
        createWhatsAppButton();
    }

    // Adicionar evento de clique
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function (e) {
            e.preventDefault();
            openWhatsApp(whatsappNumber, defaultMessage);
        });
    }

    // Adicionar eventos aos CTAs do WhatsApp
    const whatsappCTAs = document.querySelectorAll('.whatsapp-cta');
    whatsappCTAs.forEach(cta => {
        cta.addEventListener('click', function (e) {
            e.preventDefault();
            const customMessage = this.dataset.message || defaultMessage;
            openWhatsApp(whatsappNumber, customMessage);
        });
    });

});

// ============================================
// FUNÇÕES
// ============================================

function createWhatsAppButton() {
    const button = document.createElement('a');
    button.href = '#';
    button.className = 'whatsapp-float';
    button.setAttribute('aria-label', 'Contato via WhatsApp');
    button.innerHTML = `
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.247 1.408 1.408-5.234-0.321-0.527c-1.342-2.201-2.050-4.738-2.050-7.333 0-7.72 6.28-14 14-14s14 6.28 14 14-6.28 14-14 14zM23.136 19.803c-0.385-0.193-2.275-1.122-2.627-1.251-0.353-0.128-0.609-0.193-0.865 0.193s-0.994 1.251-1.219 1.507c-0.225 0.257-0.449 0.289-0.833 0.096-0.385-0.193-1.625-0.599-3.096-1.911-1.144-1.020-1.916-2.279-2.141-2.663s-0.024-0.593 0.169-0.785c0.173-0.171 0.385-0.449 0.577-0.673 0.193-0.225 0.257-0.385 0.385-0.641s0.064-0.481-0.032-0.673c-0.096-0.193-0.865-2.083-1.184-2.851-0.311-0.751-0.627-0.649-0.865-0.661-0.225-0.011-0.481-0.013-0.737-0.013s-0.673 0.096-1.025 0.481c-0.353 0.385-1.347 1.315-1.347 3.205s1.379 3.717 1.571 3.973c0.193 0.257 2.706 4.135 6.562 5.801 0.917 0.396 1.633 0.633 2.192 0.811 0.923 0.293 1.762 0.252 2.427 0.153 0.740-0.111 2.275-0.929 2.595-1.827s0.321-1.667 0.225-1.827c-0.096-0.161-0.353-0.257-0.737-0.449z"/>
    </svg>
  `;

    document.body.appendChild(button);
}

function openWhatsApp(number, message) {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${number}?text=${encodedMessage}`;

    // Abrir em nova aba
    window.open(url, '_blank');

    // Tracking (opcional - adicionar Google Analytics ou similar)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': 'WhatsApp Contact'
        });
    }
}

// ============================================
// MENSAGENS PERSONALIZADAS POR PÁGINA
// ============================================

function getWhatsAppMessage() {
    const page = window.location.pathname;

    const messages = {
        '/index.html': 'Olá! Gostaria de agendar uma avaliação.',
        '/sobre.html': 'Olá! Gostaria de conhecer mais sobre o Dr. Sebastião.',
        '/implantes.html': 'Olá! Tenho interesse em implantes dentários.',
        '/cirurgia-oral.html': 'Olá! Gostaria de informações sobre cirurgia oral.',
        '/traumatologia.html': 'Olá! Preciso de atendimento em traumatologia bucomaxilofacial.',
        '/galeria.html': 'Olá! Vi a galeria de sorrisos e gostaria de agendar uma consulta.',
        '/contato.html': 'Olá! Gostaria de entrar em contato.'
    };

    return messages[page] || 'Olá! Gostaria de agendar uma avaliação.';
}
