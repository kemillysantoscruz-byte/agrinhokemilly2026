// Elementos da Página
const themeToggleBtn = document.getElementById('theme-toggle');
const progressBar = document.getElementById('progress-bar');

// 1. Controle do Modo Claro/Escuro
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// 2. Barra de Progresso de Leitura Baseada no Scroll
window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (totalHeight > 0) {
        const scrolledPercentage = (windowScroll / totalHeight) * 100;
        progressBar.style.width = scrolledPercentage + '%';
    }
});
