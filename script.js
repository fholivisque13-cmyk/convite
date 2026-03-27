const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const gif = document.getElementById('main-gif');
const title = document.getElementById('main-title');

const meuNumero = "5565999839393"; 
const mensagem = "Eu aceito ir ao cinema com vc! ❤️";

noBtn.addEventListener('mouseover', function() {
    // 1. Descobre o tamanho da tela atual
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 2. Define uma "Margem de Segurança" (ex: 100px de cada borda)
    const margem = 100;

    // 3. Calcula valores aleatórios APENAS dentro da área segura
    // Math.random() * (max - min) + min
    const newX = Math.floor(Math.random() * (width - 2 * margem)) + margem;
    const newY = Math.floor(Math.random() * (height - 2 * margem)) + margem;

    // 4. Aplica as posições baseadas no topo esquerdo da tela
    noBtn.style.position = 'fixed'; 
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

yesBtn.addEventListener('click', function() {
    gif.src = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHM3dnB4azU1YTA5Z3V6dzcxNXo0N2YxdDdrdWR3ZTRqMXA0ZGtvaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3RzPTIxOTE3MTUzODc/K6fRskb6h2U1tUuUvG/giphy.gif';
    title.innerHTML = 'Obrigadooo 😍! Enviando para o WhatsApp...';
    
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';

    setTimeout(() => {
        const url = `https://api.whatsapp.com/send?phone=${meuNumero}&text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    }, 2000);
});