const cortinaIzquierda = document.getElementById('cortina-izquierda');
const cortinaDerecha = document.getElementById('cortina-derecha');
const contenedorImagen = document.getElementById('contenedor-imagen');
const card = document.getElementById('card');
const btnVoltear = document.getElementById('btn-voltear');
const btnRetroceder = document.getElementById('btn-retroceder'); 
const escenario = document.getElementById('escenario');

// **1. Abrir las cortinas y revelar la imagen automáticamente**
escenario.addEventListener('click', () => {
    // Solo si las cortinas no están ya abiertas
    if (!cortinaIzquierda.classList.contains('abierta-izquierda')) {
        cortinaIzquierda.classList.add('abierta-izquierda');
        cortinaDerecha.classList.add('abierta-derecha');

        // La transición de las cortinas dura 1.5 segundos. 
        // Esperamos ese tiempo para que la imagen aparezca (opacity: 1) de forma automática.
        setTimeout(() => {
            contenedorImagen.style.opacity = '1';
            // añadir clase al escenario para mostrar el fondo de la pizzería
            escenario.classList.add('with-background');
            // ajustar el tamaño del reverso para que coincida con la imagen
            matchMensajeToImage();
            // también actualizar al redimensionar la ventana
            window.addEventListener('resize', matchMensajeToImage);
        }, 1500); 
    }
});

// **2. Voltear la imagen (Frente -> Reverso)**
btnVoltear.addEventListener('click', (event) => {
    event.stopPropagation(); // ¡Importante! Previene que el clic cierre o intente reabrir las cortinas.
    card.classList.add('volteada'); // Aplica la rotación de 180 grados.
    // lanzar confeti al voltear
    try { confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } }); } catch (e) { /* no confetti disponible */ }
});

// **3. Retroceder la imagen (Reverso -> Frente)**
btnRetroceder.addEventListener('click', (event) => {
    event.stopPropagation(); // ¡Importante! Previene que el clic cierre o intente reabrir las cortinas.
    card.classList.remove('volteada'); // Quita la rotación de 180 grados.
    // lanzar confeti al volver
    try { confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } }); } catch (e) { /* no confetti disponible */ }
});

// Función que toma las dimensiones de la imagen visible y las aplica a la caja del mensaje
function matchMensajeToImage() {
    const imagenWrapper = document.querySelector('.imagen-wrapper');
    const mensajeBox = document.querySelector('.mensaje-box');
    if (!imagenWrapper || !mensajeBox) return;

    // getBoundingClientRect para obtener el tamaño renderizado
    const rect = imagenWrapper.getBoundingClientRect();

    // Aplicar ancho y alto en píxeles a la caja del mensaje para que coincida
    mensajeBox.style.width = rect.width + 'px';
    mensajeBox.style.height = rect.height + 'px';
}