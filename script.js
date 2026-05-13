// Elementos do DOM
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

// ==========================================
// Menu Mobile
// ==========================================

// Toggle do menu
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (event) => {
    const isClickInsideNav = event.target.closest('.navbar-content');
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ==========================================
// Validação de Email
// ==========================================

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ==========================================
// Newsletter Form
// ==========================================

newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const email = emailInput.value.trim();
    
    // Limpar mensagem anterior
    formMessage.textContent = '';
    formMessage.className = 'form-message';
    
    // Validar email
    if (!email) {
        mostrarMensagem('Por favor, insira seu email', 'error');
        return;
    }
    
    if (!validarEmail(email)) {
        mostrarMensagem('Por favor, insira um email válido', 'error');
        return;
    }
    
    // Simular envio
    const btn = newsletterForm.querySelector('button');
    const textoBotaoOriginal = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    
    // Simular requisição com delay
    setTimeout(() => {
        mostrarMensagem('✓ Email registrado com sucesso!', 'success');
        emailInput.value = '';
        btn.textContent = textoBotaoOriginal;
        btn.disabled = false;
        
        // Esconder mensagem após 3 segundos
        setTimeout(() => {
            formMessage.textContent = '';
        }, 3000);
    }, 1000);
});

function mostrarMensagem(texto, tipo) {
    formMessage.textContent = texto;
    formMessage.className = `form-message ${tipo}`;
}

// ==========================================
// Observador para Animações ao Scroll
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos com fade-in
document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s ease forwards';
    observer.observe(el);
});

// ==========================================
// Animação de Scroll da Barra de Navegação
// ==========================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    
    // Adicionar sombra ao fazer scroll
    if (scrollTop > 0) {
        navbar.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});

// ==========================================
// Scroll Suave (fallback para navegadores antigos)
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// Efeito de Aparição ao Carregar a Página
// ==========================================

window.addEventListener('load', () => {
    document.querySelectorAll('.card, .tipo-card, .aplicacao-item, .contato-card').forEach((el, index) => {
        setTimeout(() => {
            el.style.animation = 'fadeIn 0.8s ease forwards';
        }, index * 100);
    });
});

// ==========================================
// Controle de Ativo na Navegação
// ==========================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// Dados Interativos (Exemplo de dados que podem ser atualizados)
// ==========================================

const iaStats = {
    empresasUsandoIA: 35,
    crescimentoAnual: 28,
    aplicacoesAtivas: 150000,
    investimentoBilhoes: 136
};

// Função para animar números (pode ser usada em um dashboard)
function animarNumero(elemento, numeroFinal, duracao = 2000) {
    let numeroAtual = 0;
    const incremento = numeroFinal / (duracao / 16);
    
    const intervalo = setInterval(() => {
        numeroAtual += incremento;
        if (numeroAtual >= numeroFinal) {
            numeroAtual = numeroFinal;
            clearInterval(intervalo);
        }
        elemento.textContent = Math.floor(numeroAtual);
    }, 16);
}

// ==========================================
// Teclado - Atalhos (opcional)
// ==========================================

document.addEventListener('keydown', (e) => {
    // Fechar menu com ESC
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ==========================================
// Modo Dark (opcional - comentado)
// ==========================================

// Descomentar se quiser adicionar suporte a dark mode

/*
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

if (prefersDark.matches) {
    document.documentElement.style.setProperty('--text-dark', '#e2e8f0');
    document.documentElement.style.setProperty('--text-light', '#a0aec0');
    document.documentElement.style.setProperty('--bg-white', '#1a202c');
    document.documentElement.style.setProperty('--bg-light', '#2d3748');
    document.documentElement.style.setProperty('--border-color', '#4a5568');
}

prefersDark.addEventListener('change', (e) => {
    if (e.matches) {
        document.documentElement.style.setProperty('--text-dark', '#e2e8f0');
        document.documentElement.style.setProperty('--text-light', '#a0aec0');
        document.documentElement.style.setProperty('--bg-white', '#1a202c');
        document.documentElement.style.setProperty('--bg-light', '#2d3748');
        document.documentElement.style.setProperty('--border-color', '#4a5568');
    } else {
        document.documentElement.style.setProperty('--text-dark', '#1a202c');
        document.documentElement.style.setProperty('--text-light', '#718096');
        document.documentElement.style.setProperty('--bg-white', '#ffffff');
        document.documentElement.style.setProperty('--bg-light', '#f7fafc');
        document.documentElement.style.setProperty('--border-color', '#e2e8f0');
    }
});
*/

// ==========================================
// Console Log para Debug
// ==========================================

console.log('%c🤖 Bem-vindo ao site de IA Inteligência!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('Este site foi desenvolvido com HTML, CSS e JavaScript puro.');
console.log('Sinta-se livre para explorar o código-fonte!');