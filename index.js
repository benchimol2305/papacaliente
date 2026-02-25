const siBtn = document.getElementById('si');
const noBtns = document.querySelectorAll('.no-btn');
const card = document.getElementById('question-card');
const loveScene = document.getElementById('love-scene');

let scale = 1;

noBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Crecimiento exponencial: cada clic lo hace un 50% más grande que el anterior
        scale *= 1.5; 
        siBtn.style.transform = `scale(${scale})`;
        
        // Movemos un poco la tarjeta para dar dinamismo
        card.style.transform = `translateY(-${scale * 2}px)`;
        
        // Si crece demasiado, le damos prioridad de capa
        if(scale > 5) siBtn.style.zIndex = "100";
    });
});

siBtn.addEventListener('click', () => {
    // Ocultar la pregunta con un efecto suave
    card.style.opacity = "0";
    setTimeout(() => {
        card.classList.add('hidden');
        loveScene.classList.remove('hidden');
        loveScene.style.display = ''; // quitar el display:none inline si existe
        
        // Lanzar confeti de pétalos (opcional/visual)
        document.body.style.background = "#ffdef2";
    }, 500);
});