const fechaInicio = new Date(2026, 4, 8, 0, 0, 0);

function actualizarContador() {
    const fechaActual = new Date();
    
    let diferencia = fechaActual - fechaInicio;

    if (diferencia < 0) diferencia = 0;

    const msPorSegundo = 1000;
    const msPorMinuto = msPorSegundo * 60;
    const msPorHora = msPorMinuto * 60;
    const msPorDia = msPorHora * 24;

    const dias = Math.floor(diferencia / msPorDia);
    const horas = Math.floor((diferencia % msPorDia) / msPorHora);
    const minutos = Math.floor((diferencia % msPorHora) / msPorMinuto);
    const segundos = Math.floor((diferencia % msPorMinuto) / msPorSegundo);

    document.getElementById('days').innerText = dias;
    document.getElementById('hours').innerText = String(horas).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutos).padStart(2, '0');
    document.getElementById('seconds').innerText = String(segundos).padStart(2, '0');
}

actualizarContador();

setInterval(actualizarContador, 1000);

// --- GENERADOR DE 360 CORAZONES PARA EL ÁRBOL ---
function generarCopaDelArbol() {
    const corona = document.querySelector('.heart-crown');
    if (!corona) return;
    
    // Paleta de colores idéntica a la ilustración romántica
    const colores = [
        '#ff0054', '#ff4d6d', '#ff758f', '#ff8fa3', 
        '#ffb3c6', '#ff9e00', '#ffd000', '#ff5400', '#e63946'
    ];
    
    const cantidad = 360; // ¡¡Los 360 corazones!!

    for (let i = 0; i < cantidad; i++) {
        const heart = document.createElement('span');
        heart.innerHTML = '♥';
        heart.className = 'heart-leaf';

        // Ángulo aleatorio y distribución para rellenar la forma
        const t = Math.random() * Math.PI * 2;
        const r = Math.pow(Math.random(), 0.4); // Concentra más densidad en el centro

        // Ecuación matemática exacta del corazón
        const x = r * (16 * Math.pow(Math.sin(t), 3));
        const y = -r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        // Ajustamos la escala para que encaje perfecto en el contenedor de 200px
        const posX = x * 5.8;
        const posY = y * 5.8 - 10;

        // Magia de naturalidad: tamaños y rotaciones aleatorias
        const size = Math.floor(Math.random() * 18) + 10; // Entre 10px y 27px
        const color = colores[Math.floor(Math.random() * colores.length)];
        const rotacion = Math.floor(Math.random() * 80) - 40; // Inclinados entre -40° y +40°

        heart.style.left = `calc(50% + ${posX}px)`;
        heart.style.top = `calc(50% + ${posY}px)`;
        heart.style.fontSize = `${size}px`;
        heart.style.color = color;
        heart.style.transform = `translate(-50%, -50%) rotate(${rotacion}deg)`;
        heart.style.zIndex = Math.floor(Math.random() * 10) + 2;

        corona.appendChild(heart);
    }
}

// Ejecutamos la magia
generarCopaDelArbol();