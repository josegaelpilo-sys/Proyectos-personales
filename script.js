const btnIniciar = document.getElementById('btn-iniciar');
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaPeonia = document.getElementById('pantalla-peonia');
const pantallaConstelacion = document.getElementById('pantalla-constelacion');
const pantallaPlanta = document.getElementById('pantalla-planta');
const musicaFondo = document.getElementById('musicaFondo');
const talloPeonia = document.getElementById('tallo-peonia');
const mensajePeonia = document.getElementById('mensaje-peonia');

let interaccionBloqueada = false;
let animandoCielo = false;
let animandoMagia = false;

// 1. INICIO
btnIniciar.addEventListener('click', () => {
    musicaFondo.play();
    pantallaInicio.classList.remove('activa');
    pantallaPeonia.classList.remove('oculta');
    pantallaPeonia.classList.add('activa');
    
    crearPeonia();
    setTimeout(() => { talloPeonia.classList.add('crecer'); }, 500);
    setTimeout(() => { mensajePeonia.classList.add('mostrar'); }, 2500); 
});

// 2. DE PEONÍA DIRECTO A LAS ESTRELLAS
document.body.addEventListener('click', (e) => {
    if (interaccionBloqueada || e.target.closest('#btn-iniciar') || !pantallaPeonia.classList.contains('activa')) return;
    interaccionBloqueada = true;
    
    pantallaPeonia.classList.add('zoom-out');
    
    setTimeout(() => {
        pantallaPeonia.classList.remove('activa');
        pantallaConstelacion.classList.remove('oculta');
        pantallaConstelacion.classList.add('activa');
        
        setTimeout(() => { iniciarCieloEstrellado(); }, 100);
        setTimeout(() => { document.getElementById('mensaje-principal').classList.add('mostrar'); }, 1500);
        setTimeout(() => { 
            prepararConstelacion();
            document.getElementById('indicacion-constelacion').classList.add('mostrar');
        }, 5000);

    }, 1500); 
});

function crearPeonia() {
    const contenedor = document.createElement('div');
    contenedor.id = 'centro-peonia';
    pantallaPeonia.appendChild(contenedor);
    const capas = [
        { numPetalos: 12, escala: 1, zIndex: 3 },
        { numPetalos: 9, escala: 0.8, zIndex: 4 },
        { numPetalos: 6, escala: 0.5, zIndex: 5 }
    ];
    capas.forEach(capa => {
        const anguloBase = 360 / capa.numPetalos;
        for (let i = 0; i < capa.numPetalos; i++) {
            const petalo = document.createElement('div');
            petalo.classList.add('petalo-peonia');
            petalo.style.zIndex = capa.zIndex;
            const rotacion = anguloBase * i + (Math.random() * 10 - 5);
            petalo.style.transform = `rotate(${rotacion}deg) scale(${capa.escala})`;
            contenedor.appendChild(petalo);
            setTimeout(() => {
                petalo.style.opacity = '1';
                petalo.style.transform = `rotate(${rotacion}deg) scale(${capa.escala}) translateY(-20px)`;
            }, i * 100 + (capa.zIndex * 300)); 
        }
    });
}

// --- CONSTELACIÓN INTERACTIVA ---

let estrellasConstelacion = [];
let lineasTrazadas = [];
let contextoCanvas;

function iniciarCieloEstrellado() {
    animandoCielo = true;
    const canvas = document.getElementById('lienzo-estrellas');
    contextoCanvas = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const estrellasFondo = [];
    for(let i = 0; i < 150; i++) {
        estrellasFondo.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.5,
            alfa: Math.random()
        });
    }
    
    function animarFondo() {
        if(!animandoCielo) return; 
        requestAnimationFrame(animarFondo);
        contextoCanvas.clearRect(0, 0, canvas.width, canvas.height);
        
        estrellasFondo.forEach(e => {
            e.alfa += (Math.random() - 0.5) * 0.05;
            if(e.alfa < 0.1) e.alfa = 0.1;
            if(e.alfa > 0.9) e.alfa = 0.9;
            contextoCanvas.beginPath();
            contextoCanvas.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            contextoCanvas.fillStyle = `rgba(255, 255, 255, ${e.alfa})`;
            contextoCanvas.fill();
        });
        dibujarConstelacion();
    }
    animarFondo();
}

function prepararConstelacion() {
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const cx = cw / 2;
    const cy = ch * 0.50; 
    
    estrellasConstelacion = [
        { x: cx - 80, y: cy - 70, conectada: false, radio: 4, alfa: 0 }, 
        { x: cx - 40, y: cy - 30, conectada: false, radio: 4, alfa: 0 },  
        { x: cx - 10, y: cy - 10, conectada: false, radio: 4, alfa: 0 },  
        { x: cx + 30, y: cy - 10, conectada: false, radio: 4, alfa: 0 },  
        { x: cx + 10, y: cy + 30, conectada: false, radio: 4, alfa: 0 },  
        { x: cx + 60, y: cy + 40, conectada: false, radio: 4, alfa: 0 },  
        { x: cx + 70, y: cy + 0,  conectada: false, radio: 4, alfa: 0 }   
    ];
    activarDibujo(document.getElementById('lienzo-estrellas'));
}

function dibujarConstelacion() {
    contextoCanvas.beginPath();
    contextoCanvas.strokeStyle = "rgba(255, 215, 0, 0.6)"; 
    contextoCanvas.lineWidth = 2;
    for(let i = 0; i < lineasTrazadas.length; i++) {
        const p1 = lineasTrazadas[i].p1;
        const p2 = lineasTrazadas[i].p2;
        contextoCanvas.moveTo(p1.x, p1.y);
        contextoCanvas.lineTo(p2.x, p2.y);
    }
    contextoCanvas.stroke();

    estrellasConstelacion.forEach(e => {
        if (e.alfa < 1) e.alfa += 0.02; 
        contextoCanvas.beginPath();
        contextoCanvas.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
        
        if (e.conectada) {
            contextoCanvas.fillStyle = `rgba(255, 215, 0, ${e.alfa})`;
            contextoCanvas.shadowColor = "#ffd700";
        } else {
            contextoCanvas.fillStyle = `rgba(255, 255, 255, ${e.alfa})`;
            contextoCanvas.shadowColor = "#ffffff";
        }
        contextoCanvas.shadowBlur = 15 * e.alfa;
        contextoCanvas.fill();
        contextoCanvas.shadowBlur = 0; 
    });
}

function activarDibujo(canvas) {
    let ultimoPuntoTocado = null;
    function iniciarTrazo(e) {
        const rect = canvas.getBoundingClientRect();
        const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
        const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
        ultimoPuntoTocado = estrellasConstelacion.find(es => Math.hypot(es.x - x, es.y - y) < 40); 
    }
    function continuarTrazo(e) {
        if (!ultimoPuntoTocado) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
        const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

        let nuevaEstrella = estrellasConstelacion.find(es => Math.hypot(es.x - x, es.y - y) < 40);
        
        if (nuevaEstrella && nuevaEstrella !== ultimoPuntoTocado) {
            lineasTrazadas.push({p1: ultimoPuntoTocado, p2: nuevaEstrella});
            ultimoPuntoTocado.conectada = true;
            nuevaEstrella.conectada = true;
            ultimoPuntoTocado = nuevaEstrella; 
            verificarConstelacionCompleta();
        }
    }
    function terminarTrazo() { ultimoPuntoTocado = null; }

    canvas.addEventListener('mousedown', iniciarTrazo);
    canvas.addEventListener('mousemove', continuarTrazo);
    canvas.addEventListener('mouseup', terminarTrazo);
    canvas.addEventListener('touchstart', iniciarTrazo, {passive: true});
    canvas.addEventListener('touchmove', continuarTrazo, {passive: true});
    canvas.addEventListener('touchend', terminarTrazo);
}

function verificarConstelacionCompleta() {
    if(estrellasConstelacion.every(e => e.conectada)) {
        const indicacion = document.getElementById('indicacion-constelacion');
        if (indicacion) indicacion.classList.remove('mostrar');
        estrellasConstelacion.forEach(e => e.radio = 7);
        
        setTimeout(() => { document.getElementById('mensaje-invitacion').classList.add('mostrar'); }, 800);

        // TRANSICIÓN FINAL A FLORES NEÓN Y POLVO ESTELAR
        setTimeout(() => {
            animandoCielo = false; 
            pantallaConstelacion.classList.remove('activa');
            pantallaPlanta.classList.add('activa');
            
            setTimeout(() => {

    document.getElementById('titulo-final').classList.add('mostrar');

    // Aparece la constelación romántica
    setTimeout(() => {
        document.getElementById('constelacion-final').classList.add('mostrar');
    }, 700);

    iniciarParticulasMagicas();
    florecerJardinesBrillantes();

}, 1000);
            
        }, 6000);
    }
}

// --- ESCENA FINAL: FLORES NEÓN Y PARTÍCULAS ASCENDENTES ---

function iniciarParticulasMagicas() {
    animandoMagia = true;
    const canvas = document.getElementById('lienzo-magico');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particulas = [];
    for(let i = 0; i < 70; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 200, // Nacen desde abajo
            radio: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.5,
            vy: -(Math.random() * 1 + 0.5), // Flotan hacia arriba
            alfa: Math.random()
        });
    }
    
    function animarParticulas() {
        if(!animandoMagia) return;
        requestAnimationFrame(animarParticulas);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particulas.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            
            // Si suben mucho, reaparecen abajo
            if(p.y < -10) {
                p.y = canvas.height + 10;
                p.x = Math.random() * canvas.width;
            }
            
            p.alfa += (Math.random() - 0.5) * 0.05;
            if(p.alfa < 0.1) p.alfa = 0.1;
            if(p.alfa > 0.8) p.alfa = 0.8;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 215, 0, ${p.alfa})`; // Brillo dorado
            ctx.fill();
        });
    }
    animarParticulas();
}

function florecerJardinesBrillantes() {
    const flores = document.querySelectorAll('.flor-glow');
    
    flores.forEach((flor, index) => {
        setTimeout(() => {
            flor.classList.add('mostrar'); 
            
            const cabeza = flor.querySelector('.cabeza-flor');
            const numPetalos = 20;
            
            for(let i=0; i<numPetalos; i++) {
                const petalo = document.createElement('div');
                petalo.classList.add('petalo-glow');
                const rotacion = (360 / numPetalos) * i;
                
                petalo.style.transform = `rotate(${rotacion}deg) scale(0)`;
petalo.style.transition =
    'transform 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 1s ease';

cabeza.appendChild(petalo);

setTimeout(() => {
    petalo.style.opacity = '1';
    petalo.style.transform = `rotate(${rotacion}deg) scale(1)`;
}, 1000 + (i * 100));
            }
        }, index * 1200); 
    });
}