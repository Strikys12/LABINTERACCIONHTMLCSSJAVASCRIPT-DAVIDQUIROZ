const contador = document.getElementById('contador');
const incrementarBtn = document.getElementById('incrementar');
const decrementarBtn = document.getElementById('decrementar');

let valor = 0;



incrementarBtn.addEventListener('click', () => {
    valor++;
    if (valor >= 10) {
        contador.classList.add('color-alerta');
    } else {
        contador.classList.remove('color-alerta');
    }
    contador.textContent = valor;
});

decrementarBtn.addEventListener('click', () => {
    valor--;
    if (valor < 10) {
        contador.classList.remove('color-alerta');
    }
    if (valor < 0) {
        valor = 0;
    }
    contador.textContent = valor;
});