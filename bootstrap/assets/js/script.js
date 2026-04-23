document.addEventListener('DOMContentLoaded', () => {
    const htmlElement = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');
    const yearSpan = document.getElementById('year');

    // Atualiza o ano no rodapé
    yearSpan.textContent = new Date().getFullYear();

    // Lógica de alternância de tema
    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-bs-theme', newTheme);

        // Atualiza o ícone do botão
        const icon = themeBtn.querySelector('i');
        if (newTheme === 'dark') {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }

        // Salva a preferência no navegador
        localStorage.setItem('theme', newTheme);
    });

    // Carrega tema salvo anteriormente
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-bs-theme', savedTheme);
        if (savedTheme === 'dark') {
            themeBtn.querySelector('i').classList.replace('fa-moon', 'fa-sun');
        }
    }
});