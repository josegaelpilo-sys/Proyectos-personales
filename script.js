/* =====================================================================
   CONFIGURACIÓN Y CONTENIDO PERSONALIZABLE
   Todas las anécdotas están distribuidas sin repetirse y los audios
   apuntan exactamente a tus archivos .mp3 en la misma carpeta:
   - musica.mp3 (Piel Canela)
   - fall_for_it.mp3 (PUBLIC)
   - bonsai.mp3 (Alan Sutton y las criaturitas de la ansiedad)
   - i'll_call_you_mine.mp3 (girl in red)
   ===================================================================== */

const CONFIG = {
    destinatarioSobre: "Para mi satélite favorito",

    // Opcional: tu número con código de país sin "+" ni espacios (ej. "525512345678")
    whatsappNumero: "",
    mensajeWhatsapp: "Flores amarillas recibidas 🌻✨ Acepto la salida oficial (sin caminar en tacones bajo la lluvia, por favor).",

    // Capítulo I: Minijuego de 3 órbitas (estrella azul y satélite)
    rutasOrbita: [
        {
            titulo: "RUTA 1 / 3 · ÓRBITA BAJA",
            objetivo: 0.78,
            tolerancia: 0.065,
            color: "#7cc8ff",
            mensaje: "Tú me dijiste que yo era una estrella azul. Dato nerdo: son las que brillan con más energía en el cielo… y aun así todo es mil veces más interesante cuando alguien decide acercarse a su órbita."
        },
        {
            titulo: "RUTA 2 / 3 · ÓRBITA DE EQUILIBRIO",
            objetivo: 1.06,
            tolerancia: 0.065,
            color: "#c59bff",
            mensaje: "Y yo te dije que eras un satélite. Porque sostener una órbita estable es un equilibrio exacto: ni tan lejos para perderse, ni con prisas para chocar… justo donde todo fluye bien."
        },
        {
            titulo: "RUTA 3 / 3 · ÓRBITA DE OBSERVACIÓN",
            objetivo: 1.34,
            tolerancia: 0.065,
            color: "#ffe599",
            mensaje: "Además, un satélite no solo gira: observa el mundo y descubre detalles que a casi nadie le llaman la atención. Así te siento cada vez que hablas de estrellas o escribes."
        }
    ],

    // Capítulo II: Estrellas reales de Orión
    estrellasOrion: [
        {
            id: "betelgeuse",
            nombre: "Betelgeuse",
            espectro: "α Orionis · Supergigante Roja (M1-2)",
            x: 0.27, y: 0.22, radio: 6.5, color: "#ffae78",
            labelDx: 0, labelDy: -16,
            explorable: true,
            nota: "Una de las estrellas más grandes que conocemos. Su luz cálida contrasta con el resto de Orión; me recuerda cómo logras volver cálido cualquier momento."
        },
        {
            id: "bellatrix",
            nombre: "Bellatrix",
            espectro: "γ Orionis · Gigante Azul (B2 III)",
            x: 0.72, y: 0.26, radio: 5.2, color: "#9bd4ff",
            labelDx: 0, labelDy: -15,
            explorable: true,
            nota: "Su nombre significa «la guerrera». Es una gigante azul brillante y segura: imposible no admirarla cuando aparece en el cielo."
        },
        {
            id: "alnitak",
            nombre: "Alnitak",
            espectro: "ζ Orionis · Supergigante Azul (O9.5)",
            x: 0.39, y: 0.50, radio: 4.8, color: "#8ac9ff",
            labelDx: -24, labelDy: 14,
            explorable: false,
            nota: "La primera perla del cinturón de Orión, rodeada de nebulosas luminosas."
        },
        {
            id: "alnilam",
            nombre: "Alnilam",
            espectro: "ε Orionis · Supergigante Azul (B0 Ia)",
            x: 0.50, y: 0.48, radio: 5.4, color: "#b3e0ff",
            labelDx: 0, labelDy: 19,
            explorable: true,
            nota: "Brilla cientos de miles de veces más que el Sol y alinea todo el cinturón. Hay personas que hacen eso con los días: les dan eje y sentido."
        },
        {
            id: "mintaka",
            nombre: "Mintaka",
            espectro: "δ Orionis · Sistema Estelar Azul (O9.5)",
            x: 0.61, y: 0.46, radio: 4.6, color: "#9bd4ff",
            labelDx: 24, labelDy: 14,
            explorable: false,
            nota: "Prácticamente sobre el ecuador celeste: visible desde casi cualquier rincón del planeta."
        },
        {
            id: "saiph",
            nombre: "Saiph",
            espectro: "κ Orionis · Supergigante Azul (B0.5)",
            x: 0.33, y: 0.78, radio: 4.9, color: "#a2d4ff",
            labelDx: 0, labelDy: 18,
            explorable: false,
            nota: "Cierra la base izquierda de Orión con un brillo azulado limpio y sereno."
        },
        {
            id: "rigel",
            nombre: "Rigel",
            espectro: "β Orionis · Supergigante Azul (B8 Ia)",
            x: 0.74, y: 0.75, radio: 7.2, color: "#6ec4ff",
            labelDx: 0, labelDy: 20,
            explorable: true,
            nota: "La estrella azul más brillante de Orión. Su luz tardó más de 800 años en llegar hasta aquí; contigo, en cambio, bastaron unas pocas conversaciones para querer quedarme mirando."
        }
    ],

    aristasOrion: [
        [0, 1], [0, 2], [1, 4], [2, 3],
        [3, 4], [2, 5], [4, 6], [5, 6]
    ],

    // =================================================================
    // Capítulo III: 3 TARJETAS DE RECUERDOS CON SUS 3 CANCIONES REALES
    // =================================================================
    recuerdos: [
        {
            id: "lluvia",
            sello: "Recuerdo 01 · Primera salida",
            icono: "🌧️",
            titulo: "Vestido, tacones y un poco de lluvia",
            sub: "Te advertí que íbamos a caminar… y llegaste guapísima",
            historia: "Me dio muchísima pena hacerte caminar tanto con tacones y bajo esa llovizna… pero la verdad es que llegaste tan guapa con tu vestido, el labial rojo y el cabello suelto que apenas podía concentrarme.",
            dedicatoria: "Elegí «Fall For It» para este recuerdo porque ese día, viéndote tan linda incluso bajo la lluvia, entendí que era imposible no caer rendido.",
            mundo: "recuerdo-lluvia",
            acento: "#f28aa0",
            audio: "fall_for_it.mp3",
            inicioSegundos: 0,
            cancionTitulo: "Fall For It — PUBLIC"
        },
        {
            id: "miercoles",
            sello: "Recuerdo 02 · Miércoles en CU",
            icono: "🌿",
            titulo: "Llegar dos horas antes por si acaso",
            sub: "Un secreto pequeño de los miércoles por la tarde",
            historia: "Cuando me di cuenta de que tenías dos horas libres los miércoles antes de tu laboratorio y un día no alcancé a llegar, empecé a salirme más temprano cada miércoles solo por si algún día me volvías a escribir para vernos.",
            dedicatoria: "Elegí «Bonsái» aquí porque cuidar algo pequeño con paciencia y en silencio —llegando antes solo por si coincidimos— se parece demasiado a lo que siento contigo.",
            mundo: "recuerdo-miercoles",
            acento: "#b7e4a8",
            audio: "bonsai.mp3",
            inicioSegundos: 0,
            cancionTitulo: "Bonsái — Alan Sutton"
        },
        {
            id: "madrugada",
            sello: "Recuerdo 03 · Tienda UNAM & madrugada",
            icono: "🌙",
            titulo: "La “no-cita” y ese mensaje a medianoche",
            sub: "Dos Monsters, duraznos en lata… y el plot twist",
            historia: "Todavía me da risa que me confesaras que aquella tarde en la banquita de Tienda UNAM con Monsters y duraznos tú pensabas que era salida de amigos… y no sabes la sonrisa que me sacó volver a platicar contigo esa madrugada de sábado.",
            dedicatoria: "Elegí «I'll Call You Mine» para este momento porque resume exacto la emoción y las mariposas de volver a hablar así contigo.",
            mundo: "recuerdo-madrugada",
            acento: "#d49bff",
            audio: "i'll_call_you_mine.mp3",
            inicioSegundos: 0,
            cancionTitulo: "I'll Call You Mine — girl in red"
        }
    ],

    // Capítulo IV: 4 poemas con rima consonante ABAB (historias frescas y distintas)
    poemas: [
        {
            num: "I / IV",
            tag: "COLOR & LUZ · DATO NERDO",
            tema: "tema-morado-rojo",
            titulo: "Rojo y Morado",
            cuerpo:
`Me encanta el morado, lo sabes de sobra,
y tú defendías con mucha pasión
que el rojo a su lado es una gran obra,
que juntos producen la combinación.

Yo soy algo nerdo, lo admito sin pena:
te suelto mil datos sin darme ni cuenta,
te explico de estrellas con calma serena…
y hasta en medio beso mi mente comenta:

“¿Sabías que el rojo es luz de onda larga
y el tono morado vibra más veloz?”
Me miras riendo si el dato se alarga,
y aun así te quedas oyendo mi voz.

Al fin comprobaste tu loca teoría:
tu rojo encendido, mi tono morado…
quizá sí combinan —y yo juraría—
que todo se ve mucho mejor a tu lado.`,
            nota: "Dato curioso real: el rojo (~700 nm) y el violeta (~400 nm) están en extremos opuestos del espectro visible… y juntos forman el magenta."
        },
        {
            num: "II / IV",
            tag: "TRÁGAME TIERRA",
            tema: "",
            titulo: "La botarga y el camino al baño",
            cuerpo:
`Me metí en la botarga con toda la gana,
sabía que justo pasarías por ahí;
cualquier tontería me sale muy sana
si el plan escondido es mirarte a ti.

Salí bien sudado y sin pizca de calma,
camino hacia el baño buscando arreglar
mi pelo hecho un caos… y se me fue el alma
al verte tan linda viniendo a pasar.

Quise que la tierra me tragara al instante,
me veía terrible, qué pena mayor;
pero te miré con tu brillo constante
y puse mi cara de tonto mejor.`,
            nota: "Confesión oficial: sí, me la puse sabiendo que ibas a pasar."
        },
        {
            num: "III / IV",
            tag: "BAJO LAS ESTRELLAS",
            tema: "",
            titulo: "Estrella azul, satélite mío",
            cuerpo:
`Dijiste que era una estrella azulada,
yo dije que eras satélite mío;
dos luces cruzando la noche callada
venciendo el silencio, venciendo el vacío.

Estudio las órbitas, sé de motores,
de leyes exactas y gran gravedad;
pero cuando llegas, me cambias colores
y vuelves poesía mi realidad.

No quiero escapar de tu campo de acción
ni hacer que se pierda esta linda señal:
si tú eres satélite en mi dirección,
yo pongo la luz y el impulso orbital.`,
            nota: "Ninguna fórmula explica por qué una conversación contigo se pasa tan rápido."
        },
        {
            num: "IV / IV",
            tag: "FOTO EN EL SALÓN",
            tema: "",
            titulo: "Aquella foto juntos",
            cuerpo:
`Un día viniste conmigo al salón
y entre mil risas nos fueron a enfocar;
guardé esa foto como una ilusión
porque en su luz te vuelvo a encontrar.

Mis amigos pensaron que era algo normal,
un simple recuerdo de un día cualquiera;
mas siempre que miro ese instante especial
me pongo nervioso de buena manera.

Que el tiempo nos guarde mil fotos así,
sin miedo, sin prisas, mirando hacia el cielo;
que siga la suerte trayéndote a mí
para empezar juntos un nuevo vuelo.`,
            nota: "No sabes lo nervioso que me sigue poniendo ver esa foto."
        }
    ],

    // Capítulo V: 5 papelitos del frasco (sin repetir anécdotas ya contadas)
    papelitosFrasco: [
        "Bendito el día que te equivocaste de laboratorio al inicio del semestre: fue el mejor despiste de todos porque ahí me pediste mi número.",
        "Admiro muchísimo tu mente: la sensibilidad con la que escribes, lo mucho que sabes de estrellas y cómo haces interesante cualquier plática.",
        "Me encanta que seas la única persona que se ríe —y hasta me sigue la corriente— cuando me pongo full nerdo soltando datos curiosos.",
        "No importa si me encuentras saliendo de una botarga o en un día cualquiera: tienes el don de sacarme una sonrisa inmediata.",
        "Me gusta muchísimo lo auténtico y ligero que se siente estar contigo, como si nunca hubiera que actuar ni apresurar nada."
    ],

    // Capítulo VI: Vinilo interactivo de Piel Canela (timestamps exactos en segundos)
    fragmentosVinilo: [
        {
            segundo: 17,
            tiempoTexto: "0:17",
            verso: "“Que se quede el infinito sin estrellas…”",
            nota: "Justo empieza con lo que más te gusta del cielo. Y aun sabiendo cuánto amas las estrellas, esta frase dice perfecto cómo se siente mirarte y no necesitar nada más."
        },
        {
            segundo: 35,
            tiempoTexto: "0:35",
            verso: "“Si perdiera el arcoíris su belleza…”",
            nota: "Tiene esa magia cálida y clásica que me recuerda a ti: la capacidad de darle otro brillo y otro color a cualquier tarde normal."
        },
        {
            segundo: 120,
            tiempoTexto: "2:00",
            verso: "“Me importas tú, y tú, y tú…”",
            nota: "Quise que esta canción acompañara toda la carta porque tiene justo el ritmo bonito, tranquilo y sincero con el que me gustaría seguir conociéndote."
        }
    ],

    // Capítulo VII: 5 pasos del ramo completo de flores amarillas
    etapasRamo: [
        {
            etiqueta: "1 / 5 · Peonía amarilla",
            texto: "Primero una peonía amarilla al centro: la empecé a programar hace meses pensando en regalarte flores que duraran más."
        },
        {
            etiqueta: "2 / 5 · Girasol dorado",
            texto: "Luego un girasol —porque como todavía no me sé tu flor favorita, mejor no me arriesgo y te armo el ramo completo."
        },
        {
            etiqueta: "3 / 5 · Tulipán amarillo",
            texto: "Un tulipán amarillo para hacerle compañía: elegante, tranquilo y difícil de ignorar, justo como cuando sonríes."
        },
        {
            etiqueta: "4 / 5 · Margaritas y lavanda",
            texto: "Margaritas amarillas y un par de ramitas discretas de lavanda morada (porque tenía que colar un poquito de mi color)."
        },
        {
            etiqueta: "5 / 5 · Lazo rojo y morado ✦",
            texto: "Y amarrado con un listón rojo y morado —en honor a tu teoría—. Aquí tienes tus flores amarillas fuera de fecha, pero justo a tiempo."
        }
    ],

    // Capítulo VIII: Carta final sincera, ligera y directa
    cartaFinal: [
        "Si llegaste hasta acá, gracias por darte el tiempo de recorrer cada pequeño mundo, escuchar las canciones, aguantar mis poemas y armar tu ramo.",
        "La verdad es que guardé este detallito durante meses porque en su momento me ganó la pena y no se dio la oportunidad… pero hoy me da muchísimo gusto que las cosas se hayan acomodado para por fin entregártelo.",
        "Como yo soy el directo y tu la coqueta.... me gustas, y me divierto muchísimo contigo. Me encanta tu mente, tu forma de ver el cielo, tu humor y lo bien que la paso cada vez que coincidimos.",
        "No quiero apresurar nada ni decirte cosas grandes a través de una pantalla —eso siempre vale mil veces más en persona—, solo quería darte por fin tus flores amarillas y preguntarte algo sencillo:",
        "¿Salimos pronto? Esta vez sí te aviso oficialmente que es cita… y prometo no hacerte caminar bajo la lluvia en tacones.",
        "Con mucho cariño, — Tu estrella azul ✦"
    ]
};

/* =====================================================================
   MOTOR DE AUDIO (PAUSA LIMPIA DE PIEL CANELA + SEEK EXACTO EN VINILO)
   ===================================================================== */

const audioPrincipal = document.getElementById("musicaFondo");
const audioRecuerdo = document.getElementById("musicaRecuerdo");
const hud = document.getElementById("hud");
const btnMusica = document.getElementById("btn-musica");
const ondasMusica = document.getElementById("ondas-musica");
const txtMusicaHud = document.getElementById("txt-musica-hud");
const nodosProgreso = document.querySelectorAll(".nodo-progreso");

let capituloActual = 0;
let maxCapituloDesbloqueado = 0;
let audioSilenciadoPorUsuario = false;
let modoAudioActual = "principal"; // "principal" | "recuerdo"
let timerFadePrincipal = null;
let timerFadeRecuerdo = null;

document.getElementById("txt-destinatario").textContent = CONFIG.destinatarioSobre;

function cancelarFades() {
    if (timerFadePrincipal) { clearInterval(timerFadePrincipal); timerFadePrincipal = null; }
    if (timerFadeRecuerdo) { clearInterval(timerFadeRecuerdo); timerFadeRecuerdo = null; }
}

function fadeAudio(elemento, objetivo, duracionMs = 600, alTerminar = null) {
    const esPrincipal = elemento === audioPrincipal;
    if (esPrincipal && timerFadePrincipal) clearInterval(timerFadePrincipal);
    if (!esPrincipal && timerFadeRecuerdo) clearInterval(timerFadeRecuerdo);

    const pasos = 18;
    const intervalo = Math.max(15, duracionMs / pasos);
    const inicial = elemento.volume;
    let paso = 0;

    const id = setInterval(() => {
        paso++;
        const t = paso / pasos;
        elemento.volume = Math.max(0, Math.min(1, inicial + (objetivo - inicial) * t));
        if (paso >= pasos) {
            clearInterval(id);
            if (esPrincipal) timerFadePrincipal = null;
            else timerFadeRecuerdo = null;
            if (alTerminar) alTerminar();
        }
    }, intervalo);

    if (esPrincipal) timerFadePrincipal = id;
    else timerFadeRecuerdo = id;
}

function actualizarIndicadorMusica(sonando, etiqueta = null) {
    ondasMusica.classList.toggle("sonando", sonando);
    if (etiqueta) txtMusicaHud.textContent = etiqueta;
    const disco = document.getElementById("vinilo-disco");
    const brazo = document.getElementById("brazo-aguja");
    if (disco && brazo) {
        disco.classList.toggle("girando", sonando && modoAudioActual === "principal");
        brazo.classList.toggle("puesto", sonando && modoAudioActual === "principal");
    }
}

function iniciarMusicaPrincipal() {
    if (!audioPrincipal || audioSilenciadoPorUsuario) return;
    modoAudioActual = "principal";
    audioRecuerdo.pause();
    audioPrincipal.volume = 0;
    const p = audioPrincipal.play();
    if (p !== undefined) {
        p.then(() => {
            actualizarIndicadorMusica(true, "Piel Canela");
            fadeAudio(audioPrincipal, 0.72, 1000);
        }).catch(() => {
            actualizarIndicadorMusica(false, "Piel Canela");
        });
    }
}

function reproducirCancionRecuerdo(recuerdo) {
    if (!recuerdo || !recuerdo.audio) return;
    cancelarFades();

    // Pausar inmediatamente Piel Canela para que nunca se encimen las dos canciones
    audioPrincipal.pause();

    audioRecuerdo.pause();
    audioRecuerdo.src = recuerdo.audio;
    audioRecuerdo.currentTime = recuerdo.inicioSegundos || 0;
    audioRecuerdo.volume = 0;

    if (audioSilenciadoPorUsuario) {
        modoAudioActual = "recuerdo";
        actualizarIndicadorMusica(false, recuerdo.cancionTitulo);
        return;
    }

    const p = audioRecuerdo.play();
    if (p !== undefined) {
        p.then(() => {
            modoAudioActual = "recuerdo";
            fadeAudio(audioRecuerdo, 0.74, 650);
            actualizarIndicadorMusica(true, recuerdo.cancionTitulo);
        }).catch(() => {
            // Si falta el archivo .mp3 en pruebas locales, reanudamos Piel Canela para no quedar en silencio
            modoAudioActual = "principal";
            audioPrincipal.volume = 0.72;
            audioPrincipal.play().catch(() => {});
            actualizarIndicadorMusica(!audioPrincipal.paused, "Piel Canela");
        });
    }
}

function volverAPielCanela() {
    if (modoAudioActual !== "recuerdo") return;
    cancelarFades();
    modoAudioActual = "principal";
    audioRecuerdo.pause();

    if (!audioSilenciadoPorUsuario) {
        audioPrincipal.volume = 0;
        audioPrincipal.play().then(() => {
            fadeAudio(audioPrincipal, 0.72, 700);
            actualizarIndicadorMusica(true, "Piel Canela");
        }).catch(() => {});
    } else {
        actualizarIndicadorMusica(false, "Piel Canela");
    }
}

function saltarEnPielCanela(segundos) {
    if (!audioPrincipal) return;
    cancelarFades();
    audioRecuerdo.pause();
    modoAudioActual = "principal";
    audioSilenciadoPorUsuario = false;

    const aplicarSaltoYReproducir = () => {
        try {
            audioPrincipal.currentTime = segundos;
        } catch (e) {}
        audioPrincipal.volume = 0.75;
        const p = audioPrincipal.play();
        if (p !== undefined) {
            p.then(() => {
                actualizarIndicadorMusica(true, "Piel Canela");
            }).catch(() => {});
        }
    };

    if (audioPrincipal.readyState >= 1) {
        aplicarSaltoYReproducir();
    } else {
        audioPrincipal.addEventListener("loadedmetadata", aplicarSaltoYReproducir, { once: true });
        audioPrincipal.load();
    }
}

function alternarMusicaGlobal() {
    const activo = modoAudioActual === "recuerdo" ? audioRecuerdo : audioPrincipal;
    if (!activo.paused) {
        audioSilenciadoPorUsuario = true;
        cancelarFades();
        activo.pause();
        actualizarIndicadorMusica(false);
    } else {
        audioSilenciadoPorUsuario = false;
        activo.volume = 0.74;
        activo.play().then(() => {
            actualizarIndicadorMusica(true);
        }).catch(() => {});
    }
}

btnMusica.addEventListener("click", alternarMusicaGlobal);

/* =====================================================================
   NAVEGACIÓN Y CAMBIO DE MUNDOS VISUALES
   ===================================================================== */

const MUNDOS_POR_CAP = {
    0: "prologo",
    1: "espacio",
    2: "espacio",
    3: "recuerdos",
    4: "poesia",
    5: "frasco",
    6: "vinilo",
    7: "flores",
    8: "final"
};

function cambiarMundo(nombreMundo) {
    document.body.dataset.mundo = nombreMundo;
}

function irACapitulo(num) {
    if (capituloActual === 3 && num !== 3) {
        // Cerrar tarjetas abiertas y volver a Piel Canela suavemente
        document.querySelectorAll(".recuerdo-card.volteada").forEach((c) => c.classList.remove("volteada"));
        volverAPielCanela();
    }

    const anterior = document.getElementById(`cap-${capituloActual}`);
    const siguiente = document.getElementById(`cap-${num}`);
    if (!siguiente) return;

    if (anterior) anterior.classList.remove("activo");
    siguiente.classList.add("activo");
    capituloActual = num;
    if (num > maxCapituloDesbloqueado) maxCapituloDesbloqueado = num;

    cambiarMundo(MUNDOS_POR_CAP[num] || "prologo");
    hud.classList.toggle("oculto", num < 1);

    nodosProgreso.forEach((nodo) => {
        const cap = parseInt(nodo.dataset.cap, 10);
        nodo.classList.toggle("activo", cap === num);
        nodo.classList.toggle("visitado", cap <= maxCapituloDesbloqueado && cap !== num);
    });

    if (num === 1) iniciarCapituloOrbita();
    if (num === 2) iniciarCapituloOrion();
    if (num === 3) iniciarCapituloRecuerdos();
    if (num === 4) iniciarCapituloPoemas();
    if (num === 5) iniciarCapituloFrasco();
    if (num === 6) iniciarCapituloVinilo();
    if (num === 7) iniciarCapituloRamo();
    if (num === 8) iniciarCapituloFinal();
}

nodosProgreso.forEach((nodo) => {
    nodo.addEventListener("click", () => {
        const cap = parseInt(nodo.dataset.cap, 10);
        if (cap <= maxCapituloDesbloqueado) irACapitulo(cap);
    });
});

/* =====================================================================
   UTILIDAD RETINA CANVAS
   ===================================================================== */
function configurarCanvasRetina(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
}

/* =====================================================================
   FONDO AMBIENTAL ADAPTATIVO (#bg-ambiente)
   Estrellas en espacio; gotitas suaves en recuerdo-lluvia; bokeh en resto
   ===================================================================== */
(function iniciarFondoAmbiente() {
    const canvas = document.getElementById("bg-ambiente");
    let ctx, w, h;
    let motas = [];
    let fugaces = [];

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        motas = Array.from({ length: 110 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.8 + 0.5,
            bokehR: Math.random() * 14 + 5,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -(Math.random() * 0.22 + 0.06),
            lluviaV: Math.random() * 2.2 + 1.8,
            fase: Math.random() * Math.PI * 2,
            vel: Math.random() * 0.018 + 0.006,
            tipo: Math.random()
        }));
    }

    resize();
    window.addEventListener("resize", resize);

    function loop() {
        ctx.clearRect(0, 0, w, h);
        const mundo = document.body.dataset.mundo || "prologo";
        const esEspacio = mundo === "espacio";
        const esLluvia = mundo === "recuerdo-lluvia";

        for (let i = 0; i < motas.length; i++) {
            const m = motas[i];
            m.fase += m.vel;
            const pulso = 0.4 + Math.sin(m.fase) * 0.35;

            if (esEspacio) {
                let col = "255, 250, 240";
                if (m.tipo < 0.3) col = "155, 212, 255";
                else if (m.tipo < 0.5) col = "245, 218, 145";
                ctx.fillStyle = `rgba(${col}, ${Math.max(0.06, pulso * 0.85)})`;
                ctx.beginPath();
                ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
                ctx.fill();
            } else if (esLluvia) {
                // Llovizna romántica muy suave + destellos cálidos
                if (i < 55) {
                    m.y += m.lluviaV;
                    m.x -= 0.35;
                    if (m.y > h + 20) { m.y = -20; m.x = Math.random() * (w + 40); }
                    ctx.strokeStyle = `rgba(255, 224, 232, ${0.14 + (i % 4) * 0.04})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(m.x, m.y);
                    ctx.lineTo(m.x - 2.5, m.y + 12);
                    ctx.stroke();
                } else if (i < 75) {
                    const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, m.bokehR);
                    g.addColorStop(0, `rgba(246, 174, 186, ${pulso * 0.16})`);
                    g.addColorStop(1, "rgba(246, 174, 186, 0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(m.x, m.y, m.bokehR, 0, Math.PI * 2);
                    ctx.fill();
                }
            } else {
                m.x += m.vx + Math.sin(m.fase * 0.7) * 0.14;
                m.y += m.vy;
                if (m.y < -20) { m.y = h + 20; m.x = Math.random() * w; }
                if (m.x < -20) m.x = w + 20;
                if (m.x > w + 20) m.x = -20;

                let col = "255, 224, 150";
                if (mundo === "flores" && m.tipo < 0.35) col = "246, 178, 198";
                else if (mundo === "recuerdo-madrugada" && m.tipo < 0.45) col = "210, 156, 255";
                else if (mundo === "recuerdo-miercoles" && m.tipo < 0.45) col = "182, 230, 168";
                else if (mundo === "vinilo" && m.tipo < 0.4) col = "242, 168, 112";
                else if (mundo === "frasco" && m.tipo < 0.5) col = "242, 226, 122";

                if (i < 22) {
                    const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, m.bokehR);
                    g.addColorStop(0, `rgba(${col}, ${pulso * 0.16})`);
                    g.addColorStop(1, `rgba(${col}, 0)`);
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(m.x, m.y, m.bokehR, 0, Math.PI * 2);
                    ctx.fill();
                } else if (i < 75) {
                    ctx.fillStyle = `rgba(${col}, ${pulso * 0.55})`;
                    ctx.beginPath();
                    ctx.arc(m.x, m.y, m.r * 0.9, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        if (esEspacio) {
            if (Math.random() < 0.005 && fugaces.length < 2) {
                fugaces.push({
                    x: Math.random() * w * 0.8 + w * 0.1,
                    y: Math.random() * h * 0.35,
                    vx: (Math.random() * 4 + 5) * (Math.random() < 0.5 ? 1 : -1),
                    vy: Math.random() * 2.5 + 1.8,
                    vida: 1
                });
            }
            for (let i = fugaces.length - 1; i >= 0; i--) {
                const f = fugaces[i];
                f.x += f.vx; f.y += f.vy; f.vida -= 0.022;
                if (f.vida <= 0) { fugaces.splice(i, 1); continue; }
                const grad = ctx.createLinearGradient(f.x, f.y, f.x - f.vx * 8, f.y - f.vy * 8);
                grad.addColorStop(0, `rgba(220, 240, 255, ${f.vida})`);
                grad.addColorStop(1, "rgba(124, 200, 255, 0)");
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(f.x, f.y);
                ctx.lineTo(f.x - f.vx * 8, f.y - f.vy * 8);
                ctx.stroke();
            }
        }

        requestAnimationFrame(loop);
    }
    loop();
})();

/* =====================================================================
   PRÓLOGO: SELLO DE LACRE Y APERTURA
   ===================================================================== */
const btnSello = document.getElementById("btn-sello");
const anilloSello = document.getElementById("anillo-sello");
const sobreCarta = document.getElementById("sobre-carta");
const sobreWrapper = document.getElementById("sobre-wrapper");
const notaVentana = document.getElementById("nota-ventana");
const btnIrCap1 = document.getElementById("btn-ir-cap1");

let selloAbierto = false;

btnSello.addEventListener("click", () => {
    if (selloAbierto) return;
    selloAbierto = true;
    iniciarMusicaPrincipal();
    anilloSello.style.strokeDashoffset = "0";
    document.getElementById("pista-inicio").textContent = "Abriendo el sobre…";

    setTimeout(() => sobreCarta.classList.add("abierto"), 350);
    setTimeout(() => sobreWrapper.classList.add("abriendo"), 850);
    setTimeout(() => {
        sobreWrapper.classList.add("oculto-bloque");
        notaVentana.classList.remove("oculto-bloque");
    }, 1450);
});

btnIrCap1.addEventListener("click", () => irACapitulo(1));

/* =====================================================================
   CAPÍTULO I: MINIJUEGO DE 3 ÓRBITAS (3 SEGUNDOS CADA UNA)
   ===================================================================== */
let orbitaIniciada = false;

function iniciarCapituloOrbita() {
    if (orbitaIniciada) return;
    orbitaIniciada = true;

    const canvas = document.getElementById("canvas-orbita");
    const slider = document.getElementById("slider-velocidad");
    const estadoEl = document.getElementById("estado-orbita");
    const velEl = document.getElementById("lectura-velocidad");
    const badgeMision = document.getElementById("etiqueta-mision-orbita");
    const barraLock = document.getElementById("barra-lock-fill");
    const subOrbita = document.getElementById("sub-orbita");
    const tabs = document.querySelectorAll(".tab-senal");
    const textoSenal = document.getElementById("texto-senal");
    const btnSiguiente = document.getElementById("btn-ir-cap2");

    const TIEMPO_REQUERIDO = 3.0;
    let rutaActual = 0;
    let desbloqueadas = [false, false, false];
    let tiempoEnZona = 0;
    let ultimoTs = performance.now();

    let angulo = 0;
    let estela = [];
    let pulso = 0;
    let destellos = [];

    function seleccionarTab(idx) {
        if (!desbloqueadas[idx]) {
            textoSenal.textContent = `Primero mantén el satélite 3 segundos en la Ruta 0${idx + 1} para abrir esta nota 🔒`;
            return;
        }
        tabs.forEach((t, i) => t.classList.toggle("activo", i === idx));
        textoSenal.textContent = CONFIG.rutasOrbita[idx].mensaje;
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => seleccionarTab(parseInt(tab.dataset.idx, 10)));
    });

    btnSiguiente.addEventListener("click", () => { if (!btnSiguiente.disabled) irACapitulo(2); });

    function emitirRafaga(cx, cy, color) {
        for (let i = 0; i < 28; i++) {
            const a = (Math.PI * 2 * i) / 28;
            destellos.push({ x: cx, y: cy, vx: Math.cos(a) * (1.8 + Math.random() * 1.8), vy: Math.sin(a) * (1.8 + Math.random() * 1.8), alfa: 1, color });
        }
    }

    function completarRuta(idx, cx, cy) {
        desbloqueadas[idx] = true;
        const tab = tabs[idx];
        tab.classList.remove("bloqueada");
        tab.classList.add("desbloqueada");
        tab.textContent = `✦ Nota 0${idx + 1}`;
        seleccionarTab(idx);
        emitirRafaga(cx, cy, CONFIG.rutasOrbita[idx].color);

        tiempoEnZona = 0;
        rutaActual++;

        if (rutaActual < CONFIG.rutasOrbita.length) {
            badgeMision.textContent = CONFIG.rutasOrbita[rutaActual].titulo;
            subOrbita.textContent = `¡Nota 0${idx + 1} abierta! Ahora lleva el satélite a la Ruta ${rutaActual + 1} y sostenlo 3s.`;
        } else {
            badgeMision.textContent = "✦ 3 / 3 ÓRBITAS COMPLETADAS ✦";
            barraLock.style.width = "100%";
            subOrbita.textContent = "Todas las notas del satélite fueron abiertas. Puedes releerlas o seguir.";
            estadoEl.textContent = "✦ ÓRBITAS COMPLETAS ✦";
            estadoEl.className = "estado-orbita estable";
            btnSiguiente.disabled = false;
            btnSiguiente.classList.remove("deshabilitado");
        }
    }

    function animar(ahora) {
        const dt = Math.min(0.05, (ahora - ultimoTs) / 1000);
        ultimoTs = ahora;

        if (capituloActual === 1) {
            const { ctx, w, h } = configurarCanvasRetina(canvas);
            const cx = w / 2, cy = h / 2;
            const v = parseInt(slider.value, 10) / 100;
            velEl.textContent = `v = ${v.toFixed(2)} v_orb`;
            pulso += 0.035;

            ctx.clearRect(0, 0, w, h);

            ctx.save();
            ctx.strokeStyle = "rgba(124, 200, 255, 0.06)";
            ctx.lineWidth = 1;
            const paso = 32;
            for (let x = cx % paso; x < w; x += paso) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
            for (let y = cy % paso; y < h; y += paso) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
            ctx.restore();

            const radioBase = Math.min(w, h) * 0.34;
            const rxDeV = (val) => radioBase * (0.38 + val * 0.62);
            const ryDeV = (val) => radioBase * (0.30 + val * 0.48);

            let enZonaActiva = false;
            CONFIG.rutasOrbita.forEach((ruta, idx) => {
                const rxObj = rxDeV(ruta.objetivo);
                const ryObj = ryDeV(ruta.objetivo);

                if (idx < rutaActual) {
                    ctx.save();
                    ctx.strokeStyle = "rgba(236, 201, 116, 0.24)";
                    ctx.lineWidth = 1.2;
                    ctx.beginPath(); ctx.ellipse(cx, cy, rxObj, ryObj, -0.16, 0, Math.PI * 2); ctx.stroke();
                    ctx.restore();
                } else if (idx === rutaActual) {
                    enZonaActiva = Math.abs(v - ruta.objetivo) <= ruta.tolerancia;
                    ctx.save();
                    ctx.strokeStyle = enZonaActiva ? "rgba(255, 229, 153, 0.42)" : "rgba(124, 200, 255, 0.16)";
                    ctx.lineWidth = 13 + Math.sin(pulso) * 2;
                    ctx.beginPath(); ctx.ellipse(cx, cy, rxObj, ryObj, -0.16, 0, Math.PI * 2); ctx.stroke();

                    ctx.setLineDash(enZonaActiva ? [] : [5, 6]);
                    ctx.strokeStyle = enZonaActiva ? "#ffe599" : ruta.color;
                    ctx.lineWidth = enZonaActiva ? 2.2 : 1.5;
                    ctx.beginPath(); ctx.ellipse(cx, cy, rxObj, ryObj, -0.16, 0, Math.PI * 2); ctx.stroke();
                    ctx.restore();
                }
            });

            if (rutaActual < CONFIG.rutasOrbita.length) {
                const rutaObj = CONFIG.rutasOrbita[rutaActual];
                if (enZonaActiva) {
                    tiempoEnZona = Math.min(TIEMPO_REQUERIDO, tiempoEnZona + dt);
                    const restante = Math.max(0, TIEMPO_REQUERIDO - tiempoEnZona);
                    estadoEl.textContent = `✦ MANTENIENDO... ${restante.toFixed(1)}s ✦`;
                    estadoEl.className = "estado-orbita estable";
                    barraLock.style.width = `${(tiempoEnZona / TIEMPO_REQUERIDO) * 100}%`;
                    if (tiempoEnZona >= TIEMPO_REQUERIDO) completarRuta(rutaActual, cx, cy);
                } else {
                    tiempoEnZona = Math.max(0, tiempoEnZona - dt * 1.4);
                    barraLock.style.width = `${(tiempoEnZona / TIEMPO_REQUERIDO) * 100}%`;
                    estadoEl.textContent = v < rutaObj.objetivo - rutaObj.tolerancia ? "ACELERA UN POCO →" : "← FRENA UN POCO";
                    estadoEl.className = "estado-orbita alerta";
                }
            }

            const rx = rxDeV(v), ry = ryDeV(v);
            ctx.save();
            ctx.strokeStyle = enZonaActiva || rutaActual >= 3 ? "rgba(255, 229, 153, 0.85)" : "rgba(180, 212, 255, 0.42)";
            ctx.lineWidth = enZonaActiva ? 1.8 : 1.1;
            ctx.setLineDash(enZonaActiva ? [] : [3, 5]);
            ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, -0.16, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            const rEstrella = 16 + Math.sin(pulso) * 1.2;
            const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, rEstrella * 3.3);
            halo.addColorStop(0, "#ffffff");
            halo.addColorStop(0.22, "#b8e4ff");
            halo.addColorStop(0.45, "rgba(74, 168, 255, 0.52)");
            halo.addColorStop(1, "rgba(30, 80, 180, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath(); ctx.arc(cx, cy, rEstrella * 3.3, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "#eaf6ff";
            ctx.beginPath(); ctx.arc(cx, cy, rEstrella * 0.55, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "rgba(184, 228, 255, 0.72)";
            ctx.font = "9.5px 'JetBrains Mono', monospace";
            ctx.textAlign = "center";
            ctx.fillText("ESTRELLA AZUL", cx, cy + rEstrella * 1.85);

            angulo += dt * (1.1 + v * 0.85);
            const cosR = Math.cos(-0.16), sinR = Math.sin(-0.16);
            const lx = Math.cos(angulo) * rx, ly = Math.sin(angulo) * ry;
            const sx = cx + (lx * cosR - ly * sinR), sy = cy + (lx * sinR + ly * cosR);

            estela.push({ x: sx, y: sy });
            if (estela.length > 30) estela.shift();

            for (let i = 1; i < estela.length; i++) {
                const t = i / estela.length;
                ctx.strokeStyle = enZonaActiva || rutaActual >= 3 ? `rgba(255, 225, 130, ${t * 0.8})` : `rgba(180, 210, 255, ${t * 0.45})`;
                ctx.lineWidth = t * 2.5;
                ctx.beginPath(); ctx.moveTo(estela[i - 1].x, estela[i - 1].y); ctx.lineTo(estela[i].x, estela[i].y); ctx.stroke();
            }

            if (enZonaActiva && rutaActual < 3 && tiempoEnZona > 0) {
                const frac = tiempoEnZona / TIEMPO_REQUERIDO;
                ctx.save();
                ctx.strokeStyle = "#ffe599";
                ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.arc(sx, sy, 18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); ctx.stroke();
                ctx.restore();
            }

            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(angulo + Math.PI / 2);
            const glowSat = ctx.createRadialGradient(0, 0, 1, 0, 0, 15);
            glowSat.addColorStop(0, "rgba(255, 235, 160, 0.95)");
            glowSat.addColorStop(1, "rgba(236, 201, 116, 0)");
            ctx.fillStyle = glowSat;
            ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#8fd0ff";
            ctx.fillRect(-13, -2.5, 8, 5);
            ctx.fillRect(5, -2.5, 8, 5);
            ctx.fillStyle = "#ffe599";
            ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.restore();

            for (let i = destellos.length - 1; i >= 0; i--) {
                const d = destellos[i];
                d.x += d.vx; d.y += d.vy; d.alfa -= 0.022;
                if (d.alfa <= 0) { destellos.splice(i, 1); continue; }
                ctx.globalAlpha = d.alfa;
                ctx.fillStyle = d.color;
                ctx.beginPath(); ctx.arc(d.x, d.y, 2.2, 0, Math.PI * 2); ctx.fill();
                ctx.globalAlpha = 1;
            }
        }
        requestAnimationFrame(animar);
    }
    requestAnimationFrame(animar);
}

/* =====================================================================
   CAPÍTULO II: ORIÓN REAL
   ===================================================================== */
let orionIniciado = false;

function iniciarCapituloOrion() {
    if (orionIniciado) return;
    orionIniciado = true;

    const canvas = document.getElementById("canvas-orion");
    const tituloEl = document.getElementById("titulo-cap2");
    const subEl = document.getElementById("subtitulo-cap2");
    const contadorEl = document.getElementById("contador-orion");
    const nombreEl = document.getElementById("estrella-nombre");
    const espectroEl = document.getElementById("estrella-espectro");
    const notaEl = document.getElementById("estrella-nota");
    const btnModoTrazar = document.getElementById("btn-modo-trazar");
    const btnIrCap3 = document.getElementById("btn-ir-cap3");

    let fase = "explorar";
    let exploradas = new Set();
    let estrellaSeleccionada = null;
    let aristasConectadas = new Set();
    let estrellaArrastre = null;
    let punteroActual = null;
    let chispas = [];
    let pulso = 0;

    const keyArista = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
    const esAristaValida = (a, b) => CONFIG.aristasOrion.some(([u, v]) => (u === a && v === b) || (u === b && v === a));
    const coordsEstrella = (idx, w, h) => ({ x: CONFIG.estrellasOrion[idx].x * w, y: CONFIG.estrellasOrion[idx].y * h });

    function encontrarEstrellaCercana(px, py, w, h, radio = 34) {
        let mejor = -1, mejorDist = radio;
        CONFIG.estrellasOrion.forEach((e, idx) => {
            const d = Math.hypot(e.x * w - px, e.y * h - py);
            if (d < mejorDist) { mejorDist = d; mejor = idx; }
        });
        return mejor;
    }

    function emitirChispas(x, y, color) {
        for (let i = 0; i < 14; i++) {
            const a = Math.random() * Math.PI * 2, s = Math.random() * 2 + 0.8;
            chispas.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vida: 1, color });
        }
    }

    btnModoTrazar.addEventListener("click", () => {
        fase = "trazar";
        tituloEl.textContent = "Traza la constelación de Orión";
        subEl.textContent = "Desliza tu dedo entre las estrellas (o tócalas en orden) para unir las líneas.";
        contadorEl.textContent = `0 / ${CONFIG.aristasOrion.length} trazos`;
        btnModoTrazar.classList.add("oculto-bloque");
        nombreEl.textContent = "Conectando Orión";
        espectroEl.textContent = "MODO TRAZO";
        notaEl.textContent = "Une las líneas punteadas de Orión con tu dedo para iluminar la constelación completa.";
    });

    btnIrCap3.addEventListener("click", () => irACapitulo(3));

    function obtenerPosEvento(ev) {
        const rect = canvas.getBoundingClientRect();
        const touch = ev.touches ? ev.touches[0] : (ev.changedTouches ? ev.changedTouches[0] : ev);
        return { x: touch.clientX - rect.left, y: touch.clientY - rect.top, w: rect.width, h: rect.height };
    }

    function intentarConectar(idxA, idxB, w, h) {
        if (idxA === null || idxB === -1 || idxA === idxB || !esAristaValida(idxA, idxB)) return false;
        const k = keyArista(idxA, idxB);
        if (!aristasConectadas.has(k)) {
            aristasConectadas.add(k);
            const p = coordsEstrella(idxB, w, h);
            emitirChispas(p.x, p.y, "#ffe599");
            contadorEl.textContent = `${aristasConectadas.size} / ${CONFIG.aristasOrion.length} trazos`;

            if (aristasConectadas.size === CONFIG.aristasOrion.length) {
                fase = "completa";
                estrellaArrastre = null; punteroActual = null;
                tituloEl.textContent = "Orión iluminado";
                subEl.textContent = "Lo encontraste sin esfuerzo.";
                contadorEl.textContent = "✦ CONSTELACIÓN COMPLETA ✦";
                nombreEl.textContent = "Orión · Cielo de Invierno";
                espectroEl.textContent = "7 ESTRELLAS PRINCIPALES";
                notaEl.textContent = "“Ha sido muy lindo coincidir. Y sigue siendo mi plan favorito descubrir estrellas bonitas junto a ti.”";
                btnIrCap3.classList.remove("oculto-bloque");
                CONFIG.estrellasOrion.forEach((e) => emitirChispas(e.x * w, e.y * h, e.color));
            }
            return true;
        }
        return false;
    }

    function onStart(ev) {
        const { x, y, w, h } = obtenerPosEvento(ev);
        const idx = encontrarEstrellaCercana(x, y, w, h, 38);
        if (fase === "explorar" && idx !== -1) {
            const e = CONFIG.estrellasOrion[idx];
            estrellaSeleccionada = idx;
            nombreEl.textContent = e.nombre;
            espectroEl.textContent = e.espectro;
            notaEl.textContent = e.nota;
            emitirChispas(e.x * w, e.y * h, e.color);
            if (e.explorable) {
                exploradas.add(e.id);
                contadorEl.textContent = `${exploradas.size} / 4 estrellas observadas`;
                if (exploradas.size >= 2) btnModoTrazar.classList.remove("oculto-bloque");
                if (exploradas.size === 4) btnModoTrazar.textContent = "Trazar Orión ahora ✦";
            }
        } else if (fase === "trazar" && idx !== -1) {
            if (estrellaArrastre !== null && estrellaArrastre !== idx) intentarConectar(estrellaArrastre, idx, w, h);
            estrellaArrastre = idx; punteroActual = { x, y };
        }
    }

    function onMove(ev) {
        if (fase !== "trazar" || estrellaArrastre === null) return;
        const { x, y, w, h } = obtenerPosEvento(ev);
        punteroActual = { x, y };
        const idx = encontrarEstrellaCercana(x, y, w, h, 34);
        if (idx !== -1 && idx !== estrellaArrastre && intentarConectar(estrellaArrastre, idx, w, h)) estrellaArrastre = idx;
    }

    canvas.addEventListener("mousedown", onStart);
    canvas.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", () => { punteroActual = null; });
    canvas.addEventListener("touchstart", onStart, { passive: true });
    canvas.addEventListener("touchmove", onMove, { passive: true });
    canvas.addEventListener("touchend", () => { punteroActual = null; });

    function animar() {
        if (capituloActual === 2) {
            const { ctx, w, h } = configurarCanvasRetina(canvas);
            pulso += 0.04;
            ctx.clearRect(0, 0, w, h);

            if (fase === "trazar" || fase === "completa") {
                CONFIG.aristasOrion.forEach(([a, b]) => {
                    const pa = coordsEstrella(a, w, h), pb = coordsEstrella(b, w, h);
                    const conectada = aristasConectadas.has(keyArista(a, b));
                    ctx.save();
                    ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y);
                    if (conectada) {
                        ctx.strokeStyle = fase === "completa" ? "rgba(255, 226, 138, 0.92)" : "rgba(236, 201, 116, 0.8)";
                        ctx.lineWidth = fase === "completa" ? 2.4 : 2;
                        ctx.shadowColor = "#ecc974"; ctx.shadowBlur = 12;
                    } else {
                        ctx.setLineDash([4, 7]); ctx.strokeStyle = "rgba(124, 200, 255, 0.24)"; ctx.lineWidth = 1.2;
                    }
                    ctx.stroke(); ctx.restore();
                });

                if (fase === "trazar" && estrellaArrastre !== null && punteroActual) {
                    const p0 = coordsEstrella(estrellaArrastre, w, h);
                    ctx.save();
                    ctx.strokeStyle = "rgba(255, 232, 160, 0.65)"; ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]);
                    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(punteroActual.x, punteroActual.y); ctx.stroke();
                    ctx.restore();
                }
            }

            CONFIG.estrellasOrion.forEach((e, idx) => {
                const x = e.x * w, y = e.y * h, r = e.radio;
                if (fase === "explorar" && e.explorable && !exploradas.has(e.id)) {
                    ctx.strokeStyle = `rgba(124, 200, 255, ${0.42 + Math.sin(pulso + idx) * 0.22})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath(); ctx.arc(x, y, r + 7 + Math.sin(pulso + idx) * 3.5, 0, Math.PI * 2); ctx.stroke();
                }
                if (fase === "trazar" && estrellaArrastre === idx) {
                    ctx.strokeStyle = "rgba(255, 229, 153, 0.85)"; ctx.lineWidth = 1.6;
                    ctx.beginPath(); ctx.arc(x, y, r + 9, 0, Math.PI * 2); ctx.stroke();
                }

                const grad = ctx.createRadialGradient(x, y, 0.5, x, y, r * 3.2);
                grad.addColorStop(0, "#ffffff"); grad.addColorStop(0.35, e.color); grad.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();

                ctx.fillStyle = "#ffffff";
                ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, Math.PI * 2); ctx.fill();

                ctx.fillStyle = (estrellaSeleccionada === idx || fase === "completa") ? "rgba(255, 240, 195, 0.92)" : "rgba(180, 200, 230, 0.62)";
                ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
                ctx.fillText(e.nombre, x + (e.labelDx || 0), y + (e.labelDy || 18));
            });

            for (let i = chispas.length - 1; i >= 0; i--) {
                const c = chispas[i];
                c.x += c.vx; c.y += c.vy; c.vida -= 0.025;
                if (c.vida <= 0) { chispas.splice(i, 1); continue; }
                ctx.fillStyle = c.color; ctx.globalAlpha = c.vida;
                ctx.beginPath(); ctx.arc(c.x, c.y, 1.8, 0, Math.PI * 2); ctx.fill();
                ctx.globalAlpha = 1;
            }
        }
        requestAnimationFrame(animar);
    }
    animar();
}

/* =====================================================================
   CAPÍTULO III: TARJETAS DE RECUERDOS CON MÚSICA Y MUNDO PROPIO
   ===================================================================== */
let recuerdosIniciados = false;
let recuerdosVistos = new Set();

function iniciarCapituloRecuerdos() {
    if (recuerdosIniciados) return;
    recuerdosIniciados = true;

    const contenedor = document.getElementById("lista-recuerdos");
    const subEl = document.getElementById("sub-recuerdos");
    const btnSiguiente = document.getElementById("btn-ir-cap4");

    contenedor.innerHTML = "";

    CONFIG.recuerdos.forEach((rec) => {
        const card = document.createElement("div");
        card.className = "recuerdo-card";
        card.style.setProperty("--acento-recuerdo", rec.acento);
        card.innerHTML = `
            <div class="recuerdo-inner">
                <div class="recuerdo-cara recuerdo-frente">
                    <div class="recuerdo-top">
                        <span class="recuerdo-sello">${rec.sello}</span>
                        <span class="recuerdo-icono">${rec.icono}</span>
                    </div>
                    <div>
                        <h3 class="recuerdo-titulo">${rec.titulo}</h3>
                        <p class="recuerdo-sub">${rec.sub}</p>
                    </div>
                    <div class="recuerdo-pie-frente">
                        <span>Toca para abrir y escuchar ♪</span>
                        <span>↻</span>
                    </div>
                </div>
                <div class="recuerdo-cara recuerdo-reverso">
                    <div class="recuerdo-reverso-cuerpo scroll-elegante">
                        <p class="recuerdo-historia">${rec.historia}</p>
                        <p class="recuerdo-dedicatoria">${rec.dedicatoria}</p>
                    </div>
                    <div class="recuerdo-cancion-bar">
                        <span class="recuerdo-cancion-nombre">♪ ${rec.cancionTitulo}</span>
                        <span>↺ Cerrar</span>
                    </div>
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            const yaVolteada = card.classList.contains("volteada");
            document.querySelectorAll(".recuerdo-card.volteada").forEach((otra) => {
                if (otra !== card) otra.classList.remove("volteada");
            });

            if (yaVolteada) {
                card.classList.remove("volteada");
                cambiarMundo("recuerdos");
                volverAPielCanela();
            } else {
                card.classList.add("volteada");
                recuerdosVistos.add(rec.id);
                cambiarMundo(rec.mundo);
                reproducirCancionRecuerdo(rec);

                subEl.textContent = recuerdosVistos.size < CONFIG.recuerdos.length
                    ? `Toca cada tarjetita para entrar en su recuerdo y escuchar su canción (${recuerdosVistos.size} / ${CONFIG.recuerdos.length})`
                    : "✦ Todos los recuerdos abiertos · Puedes seguir cuando quieras ✦";

                if (recuerdosVistos.size >= CONFIG.recuerdos.length) {
                    btnSiguiente.disabled = false;
                    btnSiguiente.classList.remove("deshabilitado");
                }
            }
        });

        contenedor.appendChild(card);
    });

    btnSiguiente.addEventListener("click", () => { if (!btnSiguiente.disabled) irACapitulo(4); });
}

/* =====================================================================
   CAPÍTULO IV: LECTOR DE POEMAS
   ===================================================================== */
let poemasIniciados = false;
let poemaIdx = 0;
let poemasVistos = new Set([0]);

function iniciarCapituloPoemas() {
    const lector = document.getElementById("lector-poema");
    const numEl = document.getElementById("poema-num");
    const tagEl = document.getElementById("poema-tag");
    const tituloEl = document.getElementById("poema-titulo");
    const cuerpoEl = document.getElementById("poema-cuerpo");
    const notaEl = document.getElementById("poema-nota-pie");
    const indWrap = document.getElementById("indicadores-poema");
    const btnPrev = document.getElementById("btn-poema-prev");
    const btnNext = document.getElementById("btn-poema-next");
    const btnCap5 = document.getElementById("btn-ir-cap5");

    function renderPoema(nuevoIdx) {
        lector.classList.add("cambiando");
        setTimeout(() => {
            poemaIdx = (nuevoIdx + CONFIG.poemas.length) % CONFIG.poemas.length;
            poemasVistos.add(poemaIdx);
            const p = CONFIG.poemas[poemaIdx];
            numEl.textContent = p.num;
            tagEl.textContent = p.tag;
            tituloEl.textContent = p.titulo;
            cuerpoEl.textContent = p.cuerpo;
            notaEl.textContent = p.nota;

            lector.classList.toggle("tema-morado-rojo", p.tema === "tema-morado-rojo");
            document.querySelectorAll(".dot-poema").forEach((d, i) => d.classList.toggle("activo", i === poemaIdx));

            if (poemasVistos.size === CONFIG.poemas.length) {
                btnCap5.disabled = false;
                btnCap5.classList.remove("deshabilitado");
            }
            lector.scrollTop = 0;
            lector.classList.remove("cambiando");
        }, 180);
    }

    if (poemasIniciados) return;
    poemasIniciados = true;

    indWrap.innerHTML = "";
    CONFIG.poemas.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "dot-poema" + (i === 0 ? " activo" : "");
        indWrap.appendChild(dot);
    });

    btnPrev.addEventListener("click", () => renderPoema(poemaIdx - 1));
    btnNext.addEventListener("click", () => renderPoema(poemaIdx + 1));
    btnCap5.addEventListener("click", () => { if (!btnCap5.disabled) irACapitulo(5); });

    let touchStartX = 0;
    lector.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lector.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) renderPoema(dx < 0 ? poemaIdx + 1 : poemaIdx - 1);
    });

    renderPoema(0);
}

/* =====================================================================
   CAPÍTULO V: EL FRASCO DE LUCIÉRNAGAS Y PAPELITOS
   ===================================================================== */
let frascoIniciado = false;

function iniciarCapituloFrasco() {
    if (frascoIniciado) return;
    frascoIniciado = true;

    const canvas = document.getElementById("canvas-frasco");
    const subEl = document.getElementById("sub-frasco");
    const contadorEl = document.getElementById("contador-frasco");
    const cardEl = document.getElementById("papelito-card");
    const numEl = document.getElementById("papelito-num");
    const textoEl = document.getElementById("papelito-texto");
    const btnCap6 = document.getElementById("btn-ir-cap6");

    let abiertos = 0;
    let tiempo = 0;
    let pulsoTapa = 0;

    const luciernagas = Array.from({ length: 18 }, () => ({
        x: (Math.random() - 0.5) * 1.4,
        y: (Math.random() - 0.5) * 1.5,
        vx: (Math.random() - 0.5) * 0.012,
        vy: (Math.random() - 0.5) * 0.012,
        fase: Math.random() * Math.PI * 2,
        r: Math.random() * 2.2 + 1.6
    }));
    const liberadas = [];

    function abrirPapelito() {
        pulsoTapa = 1;
        const rect = canvas.getBoundingClientRect();
        const cx = rect.width / 2, bocaY = rect.height * 0.30;

        for (let i = 0; i < 14; i++) {
            liberadas.push({
                x: cx + (Math.random() - 0.5) * 32,
                y: bocaY + (Math.random() - 0.5) * 12,
                vx: (Math.random() - 0.5) * 2.2,
                vy: -(Math.random() * 2.2 + 0.9),
                r: Math.random() * 2.4 + 1.4,
                vida: 1
            });
        }

        const idx = abiertos % CONFIG.papelitosFrasco.length;
        if (abiertos < CONFIG.papelitosFrasco.length) abiertos++;

        cardEl.classList.add("abriendo");
        setTimeout(() => {
            numEl.textContent = `✦ Papelito ${idx + 1} de ${CONFIG.papelitosFrasco.length} ✦`;
            textoEl.textContent = CONFIG.papelitosFrasco[idx];
            cardEl.classList.remove("abriendo");
        }, 200);

        contadorEl.textContent = `${abiertos} / ${CONFIG.papelitosFrasco.length} papelitos`;
        if (abiertos < CONFIG.papelitosFrasco.length) {
            subEl.textContent = `Toca el frasco otra vez para sacar el siguiente papelito (${abiertos} / ${CONFIG.papelitosFrasco.length})`;
        } else {
            subEl.textContent = "✦ Todos los papelitos leídos · Sigue tocando si quieres liberar más luciérnagas ✦";
            btnCap6.disabled = false;
            btnCap6.classList.remove("deshabilitado");
        }
    }

    canvas.addEventListener("click", abrirPapelito);
    btnCap6.addEventListener("click", () => { if (!btnCap6.disabled) irACapitulo(6); });

    function animar() {
        if (capituloActual === 5) {
            const { ctx, w, h } = configurarCanvasRetina(canvas);
            tiempo += 0.025;
            pulsoTapa = Math.max(0, pulsoTapa - 0.035);
            ctx.clearRect(0, 0, w, h);

            const cx = w / 2, cy = h * 0.56;
            const jw = Math.min(138, w * 0.38), jh = Math.min(175, h * 0.56);

            const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, jh * 0.95);
            halo.addColorStop(0, `rgba(255, 220, 118, ${0.28 + pulsoTapa * 0.18})`);
            halo.addColorStop(0.55, "rgba(232, 184, 78, 0.08)");
            halo.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath(); ctx.arc(cx, cy, jh * 0.95, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
            ctx.beginPath(); ctx.ellipse(cx, cy + jh * 0.54, jw * 0.52, 9, 0, 0, Math.PI * 2); ctx.fill();

            const x0 = cx - jw / 2, y0 = cy - jh / 2;
            ctx.save();
            ctx.fillStyle = "rgba(255, 244, 212, 0.07)";
            ctx.strokeStyle = "rgba(255, 236, 188, 0.42)";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.roundRect(x0, y0, jw, jh, [28, 28, 22, 22]); ctx.fill(); ctx.stroke();

            const coloresPapel = ["#f6e6be", "#edd6a4", "#f8e2c4", "#e8cf9b", "#f3deb4"];
            for (let i = 0; i < 5; i++) {
                ctx.save();
                ctx.translate(cx + (i - 2) * (jw * 0.14), y0 + jh - 18 - (i % 2) * 5);
                ctx.rotate((i - 2) * 0.22);
                ctx.fillStyle = coloresPapel[i];
                ctx.globalAlpha = i < abiertos ? 0.32 : 0.72;
                ctx.beginPath(); ctx.roundRect(-11, -7, 22, 13, 2); ctx.fill();
                ctx.restore();
            }

            for (const l of luciernagas) {
                l.x += l.vx; l.y += l.vy; l.fase += 0.06;
                if (l.x < -0.78 || l.x > 0.78) l.vx *= -1;
                if (l.y < -0.76 || l.y > 0.62) l.vy *= -1;
                const lx = cx + l.x * (jw * 0.46), ly = cy + l.y * (jh * 0.44);
                const brillo = 0.55 + Math.sin(l.fase) * 0.45;
                const lg = ctx.createRadialGradient(lx, ly, 0.5, lx, ly, l.r * 5.2);
                lg.addColorStop(0, `rgba(255, 252, 215, ${brillo})`);
                lg.addColorStop(0.35, `rgba(255, 215, 102, ${brillo * 0.7})`);
                lg.addColorStop(1, "rgba(255, 200, 80, 0)");
                ctx.fillStyle = lg;
                ctx.beginPath(); ctx.arc(lx, ly, l.r * 5.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "#fffde6";
                ctx.beginPath(); ctx.arc(lx, ly, l.r * 0.5, 0, Math.PI * 2); ctx.fill();
            }

            const cuelloW = jw * 0.64;
            ctx.fillStyle = "rgba(255, 240, 205, 0.14)";
            ctx.strokeStyle = "rgba(255, 236, 188, 0.48)";
            ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.roundRect(cx - cuelloW / 2, y0 - 15, cuelloW, 16, 6); ctx.fill(); ctx.stroke();

            const corchoW = cuelloW * 0.86, salto = pulsoTapa * 9;
            const cg = ctx.createLinearGradient(cx - corchoW / 2, 0, cx + corchoW / 2, 0);
            cg.addColorStop(0, "#7c5230"); cg.addColorStop(0.5, "#b58250"); cg.addColorStop(1, "#6b4425");
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.roundRect(cx - corchoW / 2, y0 - 29 - salto, corchoW, 17, [5, 5, 2, 2]); ctx.fill();

            ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
            ctx.lineWidth = 3; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(x0 + 14, y0 + 26); ctx.lineTo(x0 + 14, y0 + jh - 32); ctx.stroke();
            ctx.restore();

            for (let i = liberadas.length - 1; i >= 0; i--) {
                const f = liberadas[i];
                f.x += f.vx + Math.sin(tiempo * 3 + i) * 0.4; f.y += f.vy; f.vida -= 0.015;
                if (f.vida <= 0) { liberadas.splice(i, 1); continue; }
                const g = ctx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, f.r * 4.5);
                g.addColorStop(0, `rgba(255, 252, 220, ${f.vida})`);
                g.addColorStop(0.4, `rgba(255, 214, 102, ${f.vida * 0.7})`);
                g.addColorStop(1, "rgba(255, 200, 80, 0)");
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 4.5, 0, Math.PI * 2); ctx.fill();
            }
        }
        requestAnimationFrame(animar);
    }
    animar();
}

/* =====================================================================
   CAPÍTULO VI: VINILO INTERACTIVO (SALTA AL SEGUNDO EXACTO DE CADA VERSO)
   ===================================================================== */
let viniloIniciado = false;

function iniciarCapituloVinilo() {
    const btnVinilo = document.getElementById("btn-vinilo");
    const brazo = document.getElementById("brazo-aguja");
    const tabs = document.querySelectorAll(".tab-vinilo");
    const versoEl = document.getElementById("verso-cancion");
    const notaEl = document.getElementById("nota-vinilo");
    const btnIrCap7 = document.getElementById("btn-ir-cap7");

    function mostrarFragmento(idx, saltarAudio = false) {
        const frag = CONFIG.fragmentosVinilo[idx];
        tabs.forEach((t, i) => t.classList.toggle("activo", i === idx));
        versoEl.textContent = frag.verso;
        notaEl.textContent = frag.nota;

        if (saltarAudio) {
            // Efecto sutil de levantar y apoyar la aguja en el surco correspondiente
            brazo.classList.remove("puesto");
            setTimeout(() => {
                saltarEnPielCanela(frag.segundo);
                brazo.classList.add("puesto");
            }, 220);
        }
    }

    if (viniloIniciado) {
        actualizarIndicadorMusica(!audioPrincipal.paused, "Piel Canela");
        return;
    }
    viniloIniciado = true;

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            mostrarFragmento(parseInt(tab.dataset.idx, 10), true);
        });
    });

    btnVinilo.addEventListener("click", alternarMusicaGlobal);
    btnIrCap7.addEventListener("click", () => irACapitulo(7));

    actualizarIndicadorMusica(!audioPrincipal.paused, "Piel Canela");
    mostrarFragmento(0, false);
}

/* =====================================================================
   CAPÍTULO VII: RAMO COMPLETO DE FLORES AMARILLAS
   ===================================================================== */
let ramoIniciado = false;

function iniciarCapituloRamo() {
    if (ramoIniciado) return;
    ramoIniciado = true;

    const canvas = document.getElementById("canvas-peonia");
    const subEl = document.getElementById("sub-peonia");
    const etiquetaEl = document.getElementById("etiqueta-flor-activa");
    const textoEl = document.getElementById("texto-peonia");
    const btnCap8 = document.getElementById("btn-ir-cap8");

    let etapa = 0;
    let animEtapas = [0, 0, 0, 0, 0];
    let tiempo = 0;

    let bokehJardin = Array.from({ length: 24 }, () => ({
        x: Math.random(), y: Math.random(),
        r: Math.random() * 18 + 6,
        vy: Math.random() * 0.001 + 0.0003,
        fase: Math.random() * Math.PI * 2,
        rosado: Math.random() < 0.35
    }));
    let rafagas = [];

    function avanzarRamo(ev) {
        const rect = canvas.getBoundingClientRect();
        const clickX = ev.clientX ? ev.clientX - rect.left : rect.width / 2;
        const clickY = ev.clientY ? ev.clientY - rect.top : rect.height * 0.45;

        if (etapa < 5) {
            etapa++;
            const info = CONFIG.etapasRamo[etapa - 1];
            etiquetaEl.textContent = `✦ ${info.etiqueta} ✦`;
            textoEl.style.opacity = "0";
            setTimeout(() => {
                textoEl.textContent = info.texto;
                textoEl.style.opacity = "1";
            }, 200);

            if (etapa < 5) {
                subEl.textContent = `Toca el ramo para seguir añadiendo flores (${etapa} / 5)`;
            } else {
                subEl.textContent = "✦ Tu ramo amarillo está listo (toca para lanzar pétalos) ✦";
                btnCap8.disabled = false;
                btnCap8.classList.remove("deshabilitado");
            }
        }

        for (let i = 0; i < 24; i++) {
            const a = Math.random() * Math.PI * 2, v = Math.random() * 2.6 + 0.9;
            rafagas.push({
                x: clickX, y: clickY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.5,
                vida: 1, color: etapa === 5 && i % 3 === 0 ? "#e2789a" : "#ffea99"
            });
        }
    }

    canvas.addEventListener("click", avanzarRamo);
    btnCap8.addEventListener("click", () => { if (!btnCap8.disabled) irACapitulo(8); });

    function dibujarTallo(ctx, x0, y0, cxCtrl, cyCtrl, x1, y1, grosor = 3.8) {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "#1d4633"); g.addColorStop(0.55, "#3a7f5e"); g.addColorStop(1, "#6db48d");
        ctx.strokeStyle = g; ctx.lineWidth = grosor; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cxCtrl, cyCtrl, x1, y1); ctx.stroke();
    }

    function dibujarHoja(ctx, hx, hy, dir, escala, sway) {
        ctx.save();
        ctx.translate(hx, hy); ctx.rotate(dir * 0.62 + sway * 0.01);
        const hg = ctx.createLinearGradient(0, 0, dir * 44 * escala, -16 * escala);
        hg.addColorStop(0, "#245941"); hg.addColorStop(1, "#63ad85");
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(dir * 22 * escala, -18 * escala, dir * 46 * escala, -5 * escala);
        ctx.quadraticCurveTo(dir * 22 * escala, 13 * escala, 0, 0); ctx.fill();
        ctx.restore();
    }

    function dibujarPeonia(ctx, x, y, escala, p, t) {
        if (p <= 0.01) return;
        ctx.save(); ctx.translate(x, y);
        const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 95 * escala * p);
        halo.addColorStop(0, `rgba(255, 224, 128, ${0.34 * p})`); halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, 95 * escala * p, 0, Math.PI * 2); ctx.fill();

        const capas = [
            { n: 12, largo: 64 * escala * p, ancho: 24 * escala * p, c1: "#b8821c", c2: "#e8b948", off: 0 },
            { n: 10, largo: 52 * escala * p, ancho: 21 * escala * p, c1: "#d49b2a", c2: "#f5cf6b", off: 0.28 },
            { n: 8,  largo: 39 * escala * p, ancho: 17 * escala * p, c1: "#e6b43c", c2: "#ffe494", off: 0.56 },
            { n: 6,  largo: 26 * escala * p, ancho: 12 * escala * p, c1: "#f5ca56", c2: "#fff2bd", off: 0.85 }
        ];
        capas.forEach((capa, idx) => {
            for (let i = 0; i < capa.n; i++) {
                ctx.save(); ctx.rotate((Math.PI * 2 * i) / capa.n + capa.off + Math.sin(t + idx) * 0.02);
                const grad = ctx.createLinearGradient(0, 0, 0, -capa.largo);
                grad.addColorStop(0, capa.c1); grad.addColorStop(0.68, capa.c2); grad.addColorStop(1, "#fff8d6");
                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-capa.ancho, -capa.largo * 0.25, -capa.ancho * 1.05, -capa.largo * 0.82, 0, -capa.largo);
                ctx.bezierCurveTo(capa.ancho * 1.05, -capa.largo * 0.82, capa.ancho, -capa.largo * 0.25, 0, 0);
                ctx.fill(); ctx.strokeStyle = "rgba(255, 245, 200, 0.25)"; ctx.lineWidth = 0.7; ctx.stroke();
                ctx.restore();
            }
        });
        const rC = 10 * escala * p;
        const cGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, rC * 1.6);
        cGrad.addColorStop(0, "#fffbe0"); cGrad.addColorStop(0.5, "#f5be3d"); cGrad.addColorStop(1, "rgba(180,110,20,0)");
        ctx.fillStyle = cGrad; ctx.beginPath(); ctx.arc(0, 0, rC * 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function dibujarGirasol(ctx, x, y, escala, p, t) {
        if (p <= 0.01) return;
        ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18 + Math.sin(t * 0.9) * 0.03);
        const rCentro = 18 * escala * p, nPet = 20;
        for (let capa = 0; capa < 2; capa++) {
            const largo = (capa === 0 ? 52 : 44) * escala * p, ancho = (capa === 0 ? 11.5 : 9.5) * escala * p;
            const offset = capa * (Math.PI / nPet);
            for (let i = 0; i < nPet; i++) {
                ctx.save(); ctx.rotate((Math.PI * 2 * i) / nPet + offset);
                const g = ctx.createLinearGradient(0, -rCentro * 0.6, 0, -largo);
                g.addColorStop(0, "#cc7a00"); g.addColorStop(0.55, capa === 0 ? "#f5b81d" : "#ffd84d"); g.addColorStop(1, "#fff0a6");
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.moveTo(0, -rCentro * 0.6);
                ctx.quadraticCurveTo(-ancho, -largo * 0.62, 0, -largo);
                ctx.quadraticCurveTo(ancho, -largo * 0.62, 0, -rCentro * 0.6); ctx.fill();
                ctx.restore();
            }
        }
        const cg = ctx.createRadialGradient(-3, -3, 2, 0, 0, rCentro);
        cg.addColorStop(0, "#6d4222"); cg.addColorStop(0.65, "#3e2210"); cg.addColorStop(1, "#231207");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rCentro, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(232, 184, 92, 0.55)";
        for (let i = 0; i < 32; i++) {
            const rr = rCentro * 0.85 * Math.sqrt(i / 32), aa = i * 2.39996;
            ctx.beginPath(); ctx.arc(Math.cos(aa) * rr, Math.sin(aa) * rr, 1.1 * escala, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }

    function dibujarTulipan(ctx, x, y, escala, p, t) {
        if (p <= 0.01) return;
        ctx.save(); ctx.translate(x, y); ctx.rotate(0.2 + Math.sin(t * 1.1) * 0.03); ctx.scale(p, p);
        const s = 48 * escala;
        const gBack = ctx.createLinearGradient(0, 6, 0, -s * 1.15);
        gBack.addColorStop(0, "#c88612"); gBack.addColorStop(0.6, "#f7c73b"); gBack.addColorStop(1, "#fff1ad");
        ctx.fillStyle = gBack;
        ctx.beginPath(); ctx.moveTo(0, 8);
        ctx.bezierCurveTo(-s * 0.5, -s * 0.2, -s * 0.36, -s * 0.92, 0, -s * 1.16);
        ctx.bezierCurveTo(s * 0.36, -s * 0.92, s * 0.5, -s * 0.2, 0, 8); ctx.fill();
        [-1, 1].forEach((dir) => {
            const gSide = ctx.createLinearGradient(0, 10, dir * s * 0.5, -s);
            gSide.addColorStop(0, "#d49518"); gSide.addColorStop(0.65, "#ffe066"); gSide.addColorStop(1, "#fff7c8");
            ctx.fillStyle = gSide;
            ctx.beginPath(); ctx.moveTo(0, 10);
            ctx.bezierCurveTo(dir * s * 0.65, 2, dir * s * 0.72, -s * 0.65, dir * s * 0.28, -s * 1.02);
            ctx.bezierCurveTo(dir * s * 0.04, -s * 0.55, dir * s * 0.05, -s * 0.15, 0, 10); ctx.fill();
        });
        ctx.restore();
    }

    function dibujarMargarita(ctx, x, y, escala, p, rot) {
        if (p <= 0.01) return;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        const largo = 26 * escala * p;
        for (let i = 0; i < 14; i++) {
            ctx.save(); ctx.rotate((Math.PI * 2 * i) / 14);
            const g = ctx.createLinearGradient(0, 0, 0, -largo);
            g.addColorStop(0, "#f5d76e"); g.addColorStop(0.5, "#fff5cc"); g.addColorStop(1, "#ffffff");
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.ellipse(0, -largo * 0.55, 3.6 * escala * p, largo * 0.45, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = "#f2a900"; ctx.beginPath(); ctx.arc(0, 0, 6.5 * escala * p, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function dibujarLavanda(ctx, x0, y0, x1, y1, p) {
        if (p <= 0.01) return;
        const mx = x0 + (x1 - x0) * p, my = y0 + (y1 - y0) * p;
        dibujarTallo(ctx, x0, y0, (x0 + mx) / 2, (y0 + my) / 2 + 10, mx, my, 2);
        for (let i = 0; i < 7; i++) {
            const frac = 0.62 + i * 0.06;
            const bx = x0 + (mx - x0) * frac, by = y0 + (my - y0) * frac;
            ctx.fillStyle = i % 2 === 0 ? "#c69cff" : "#a370f2";
            ctx.beginPath();
            ctx.ellipse(bx - 3, by, 3.2 * p, 4.8 * p, -0.35, 0, Math.PI * 2);
            ctx.ellipse(bx + 3, by - 2, 3.2 * p, 4.8 * p, 0.35, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function dibujarLazo(ctx, x, y, escala, p) {
        if (p <= 0.01) return;
        ctx.save(); ctx.translate(x, y); ctx.scale(p, p);

        ctx.fillStyle = "#8a42d6";
        ctx.beginPath(); ctx.moveTo(-4, 4);
        ctx.quadraticCurveTo(-24 * escala, 34 * escala, -34 * escala, 60 * escala);
        ctx.lineTo(-20 * escala, 56 * escala);
        ctx.quadraticCurveTo(-12 * escala, 32 * escala, 2, 6); ctx.fill();

        ctx.fillStyle = "#c93855";
        ctx.beginPath(); ctx.moveTo(4, 4);
        ctx.quadraticCurveTo(24 * escala, 34 * escala, 34 * escala, 60 * escala);
        ctx.lineTo(20 * escala, 56 * escala);
        ctx.quadraticCurveTo(12 * escala, 32 * escala, -2, 6); ctx.fill();

        [-1, 1].forEach((dir) => {
            const g = ctx.createLinearGradient(0, 0, dir * 42 * escala, 0);
            g.addColorStop(0, "#7c32b8"); g.addColorStop(1, "#d94362");
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.moveTo(0, 0);
            ctx.bezierCurveTo(dir * 20 * escala, -22 * escala, dir * 48 * escala, -16 * escala, dir * 44 * escala, 2);
            ctx.bezierCurveTo(dir * 42 * escala, 18 * escala, dir * 18 * escala, 14 * escala, 0, 2);
            ctx.fill(); ctx.strokeStyle = "rgba(255, 224, 150, 0.35)"; ctx.lineWidth = 0.9; ctx.stroke();
        });

        const gCentro = ctx.createLinearGradient(-16 * escala, 0, 16 * escala, 0);
        gCentro.addColorStop(0, "#a83254"); gCentro.addColorStop(0.5, "#d94869"); gCentro.addColorStop(1, "#7b39bd");
        ctx.fillStyle = gCentro;
        ctx.beginPath(); ctx.roundRect(-14 * escala, -7 * escala, 28 * escala, 14 * escala, 6); ctx.fill();
        ctx.restore();
    }

    function animar() {
        if (capituloActual === 7) {
            const { ctx, w, h } = configurarCanvasRetina(canvas);
            tiempo += 0.02;
            for (let i = 0; i < 5; i++) animEtapas[i] += ((etapa > i ? 1 : 0) - animEtapas[i]) * 0.07;
            ctx.clearRect(0, 0, w, h);

            for (const b of bokehJardin) {
                b.y -= b.vy; b.fase += 0.022;
                if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
                const bx = b.x * w + Math.sin(b.fase) * 10, by = b.y * h;
                const g = ctx.createRadialGradient(bx, by, 1, bx, by, b.r);
                const col = b.rosado ? "244, 166, 190" : "255, 224, 142";
                g.addColorStop(0, `rgba(${col}, ${0.18 + Math.sin(b.fase) * 0.08})`);
                g.addColorStop(1, `rgba(${col}, 0)`);
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(bx, by, b.r, 0, Math.PI * 2); ctx.fill();
            }

            const cx = w / 2, nudoY = h * 0.72, baseY = h * 0.95;
            const escala = Math.min(w, h) / 360, sway = Math.sin(tiempo) * 4;

            const brilloTotal = 0.16 + (etapa / 5) * 0.24;
            const halo = ctx.createRadialGradient(cx, h * 0.44, 10, cx, h * 0.44, Math.min(w, h) * 0.56);
            halo.addColorStop(0, `rgba(255, 220, 128, ${brilloTotal})`);
            halo.addColorStop(0.6, `rgba(232, 152, 178, ${brilloTotal * 0.3})`);
            halo.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = halo;
            ctx.beginPath(); ctx.arc(cx, h * 0.44, Math.min(w, h) * 0.56, 0, Math.PI * 2); ctx.fill();

            const peoX = cx + sway * 0.9, peoY = h * 0.36;
            const girX = cx - 86 * escala + sway * 0.7, girY = h * 0.44;
            const tulX = cx + 82 * escala + sway * 0.8, tulY = h * 0.45;
            const marg1X = cx - 54 * escala + sway, marg1Y = h * 0.58;
            const marg2X = cx + 56 * escala + sway, marg2Y = h * 0.57;

            if (etapa === 0) {
                dibujarTallo(ctx, cx, baseY, cx - 6, h * 0.68, peoX, peoY + 12, 4);
                dibujarHoja(ctx, cx - 3, h * 0.68, -1, 0.85 * escala, sway);
                dibujarPeonia(ctx, peoX, peoY + 10, escala, 0.28 + Math.sin(tiempo * 2) * 0.03, tiempo);
            }
            if (animEtapas[3] > 0.02) {
                dibujarLavanda(ctx, cx, nudoY, cx - 108 * escala + sway, h * 0.28, animEtapas[3]);
                dibujarLavanda(ctx, cx, nudoY, cx + 108 * escala + sway, h * 0.29, animEtapas[3]);
                dibujarTallo(ctx, cx + 8, baseY, cx - 12, nudoY, marg1X, marg1Y, 2.6);
                dibujarTallo(ctx, cx - 8, baseY, cx + 12, nudoY, marg2X, marg2Y, 2.6);
            }
            if (animEtapas[1] > 0.02) {
                const gx = cx + (girX - cx) * animEtapas[1], gy = nudoY + (girY - nudoY) * animEtapas[1];
                dibujarTallo(ctx, cx + 16, baseY, cx - 10, nudoY, gx, gy, 4);
                dibujarHoja(ctx, cx - 34 * escala, h * 0.61, -1, 0.9 * escala * animEtapas[1], sway);
            }
            if (animEtapas[2] > 0.02) {
                const tx = cx + (tulX - cx) * animEtapas[2], ty = nudoY + (tulY - nudoY) * animEtapas[2];
                dibujarTallo(ctx, cx - 16, baseY, cx + 10, nudoY, tx, ty, 3.8);
                dibujarHoja(ctx, cx + 34 * escala, h * 0.61, 1, 0.9 * escala * animEtapas[2], sway);
            }
            if (animEtapas[0] > 0.02) {
                dibujarTallo(ctx, cx, baseY, cx - 4 + sway * 0.3, h * 0.62, peoX, peoY + 8, 4.2);
                dibujarHoja(ctx, cx - 5, h * 0.64, -1, 0.8 * escala * animEtapas[0], sway);
                dibujarHoja(ctx, cx + 5, h * 0.56, 1, 0.75 * escala * animEtapas[0], sway);
            }

            dibujarGirasol(ctx, girX, girY, escala, animEtapas[1], tiempo);
            dibujarTulipan(ctx, tulX, tulY, escala, animEtapas[2], tiempo);
            dibujarPeonia(ctx, peoX, peoY, escala, animEtapas[0], tiempo);
            dibujarMargarita(ctx, marg1X, marg1Y, escala, animEtapas[3], tiempo * 0.15);
            dibujarMargarita(ctx, marg2X, marg2Y, escala, animEtapas[3], -tiempo * 0.15);
            dibujarLazo(ctx, cx, nudoY, escala, animEtapas[4]);

            for (let i = rafagas.length - 1; i >= 0; i--) {
                const rf = rafagas[i];
                rf.x += rf.vx; rf.y += rf.vy; rf.vida -= 0.022;
                if (rf.vida <= 0) { rafagas.splice(i, 1); continue; }
                ctx.globalAlpha = rf.vida; ctx.fillStyle = rf.color;
                ctx.beginPath(); ctx.arc(rf.x, rf.y, 2.3, 0, Math.PI * 2); ctx.fill();
                ctx.globalAlpha = 1;
            }
        }
        requestAnimationFrame(animar);
    }
    animar();
}

/* =====================================================================
   CAPÍTULO VIII: CARTA FINAL Y LLUVIA DE PÉTALOS
   ===================================================================== */
let finalIniciado = false;
let lluviaActiva = false;

function iniciarCapituloFinal() {
    if (finalIniciado) return;
    finalIniciado = true;

    const contenedorCarta = document.getElementById("carta-scroll");
    const acciones = document.getElementById("acciones-finales");
    const confirmada = document.getElementById("respuesta-confirmada");
    const btnAceptar = document.getElementById("btn-aceptar-orbita");
    const btnEnviar = document.getElementById("btn-enviar-respuesta");
    const txtBtnRespuesta = document.getElementById("txt-btn-respuesta");
    const btnReiniciar = document.getElementById("btn-reiniciar");
    const btnReiniciar2 = document.getElementById("btn-reiniciar-2");

    contenedorCarta.innerHTML = "";
    CONFIG.cartaFinal.forEach((parrafo, idx) => {
        const p = document.createElement("p");
        p.textContent = parrafo;
        if (idx === CONFIG.cartaFinal.length - 1) p.classList.add("firma-carta");
        contenedorCarta.appendChild(p);
    });

    txtBtnRespuesta.textContent = CONFIG.whatsappNumero
        ? "Responder por WhatsApp ✦"
        : "Copiar mensaje para responder ✦";

    btnAceptar.addEventListener("click", () => {
        lluviaActiva = true;
        acciones.classList.add("oculto-bloque");
        confirmada.classList.remove("oculto-bloque");
    });

    btnEnviar.addEventListener("click", () => {
        if (CONFIG.whatsappNumero) {
            const url = `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp)}`;
            window.open(url, "_blank");
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(CONFIG.mensajeWhatsapp).then(() => {
                txtBtnRespuesta.textContent = "✦ Mensaje copiado, listo para pegar ✦";
            }).catch(() => {
                txtBtnRespuesta.textContent = "✦ Listo para enviar ✦";
            });
        }
    });

    const volverInicio = () => irACapitulo(1);
    btnReiniciar.addEventListener("click", volverInicio);
    btnReiniciar2.addEventListener("click", volverInicio);

    const canvas = document.getElementById("canvas-final");
    const particulas = [];

    function animarFinal() {
        if (capituloActual === 8) {
            const { ctx, w, h } = configurarCanvasRetina(canvas);
            ctx.clearRect(0, 0, w, h);

            const maxPart = lluviaActiva ? 95 : 30;
            if (particulas.length < maxPart) {
                const tipo = Math.random();
                particulas.push({
                    x: Math.random() * w,
                    y: lluviaActiva ? h + 10 : Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.85,
                    vy: -(Math.random() * 1.4 + 0.45),
                    r: Math.random() * 2.6 + 0.9,
                    esPetalo: tipo > 0.45,
                    rot: Math.random() * Math.PI * 2,
                    vRot: (Math.random() - 0.5) * 0.04,
                    color: tipo < 0.35 ? "244, 170, 192" : (tipo < 0.55 ? "206, 162, 255" : "255, 224, 128"),
                    alfa: Math.random() * 0.6 + 0.25
                });
            }

            for (let i = particulas.length - 1; i >= 0; i--) {
                const p = particulas[i];
                p.x += p.vx; p.y += p.vy; p.rot += p.vRot;
                if (p.y < -15) { p.y = h + 10; p.x = Math.random() * w; }
                ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
                ctx.fillStyle = `rgba(${p.color}, ${p.alfa})`;
                if (p.esPetalo) {
                    ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
                } else {
                    ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }
        }
        requestAnimationFrame(animarFinal);
    }
    animarFinal();
}