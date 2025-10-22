// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Se inicializa una lista (array) vacía para almacenar los nombres de los amigos.
let amigos = [];

/**
 * Permite obtener una copia inmutable de la lista de amigos.
 * Útil para inspeccionar el estado interno sin modificarlo.
 */
function obtenerAmigos() {
    return [...amigos];
}

/**
 * Restablece la lista de amigos. Se usa principalmente en los test unitarios.
 */
function limpiarAmigos() {
    amigos = [];
}

/**
 * Agrega un nuevo amigo a la lista tras validar la entrada.
 */
function agregarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    // .trim() elimina espacios en blanco al inicio y al final.
    const nombre = inputAmigo.value.trim();

    // 1. Verificación de nombre vacío
    if (nombre === '') {
        alert('Por favor, ingrese un nombre. No se pueden añadir nombres vacíos.');
        return; // Detiene la ejecución de la función si el campo está vacío.
    }

    // 2. Verificación de nombre duplicado (insensible a mayúsculas/minúsculas)
    if (amigos.map(amigo => amigo.toLowerCase()).includes(nombre.toLowerCase())) {
        alert('Este nombre ya ha sido agregado. Por favor, ingrese un nombre diferente.');
        inputAmigo.value = ''; // Limpia el campo de entrada
        return; // Detiene la ejecución si el nombre ya existe.
    }

    // Si pasa las validaciones, se añade el nombre a la lista.
    amigos.push(nombre);

    // Actualiza la lista de nombres visible en la pantalla.
    actualizarListaVisual();

    // Limpia el campo de texto y lo deja listo para el siguiente nombre.
    inputAmigo.value = '';
    inputAmigo.focus();
}

/**
 * Realiza el sorteo de forma aleatoria entre los amigos agregados.
 */
function sortearAmigo() {
    // Verifica que haya suficientes participantes para un sorteo.
    if (amigos.length < 2) {
        alert('Debe agregar al menos 2 amigos para poder realizar el sorteo.');
        return; // Detiene la función si no hay suficientes amigos.
    }

    // Genera un índice aleatorio basado en el tamaño de la lista.
    // Math.random() genera un número entre 0 y 1.
    // Se multiplica por la longitud de la lista para obtener un número en el rango deseado.
    // Math.floor() redondea hacia abajo para obtener un índice de array válido (0, 1, 2, etc.).
    const indiceGanador = Math.floor(Math.random() * amigos.length);

    // Obtiene el nombre del ganador usando el índice aleatorio.
    const ganador = amigos[indiceGanador];

    // Muestra el resultado del sorteo en la pantalla.
    const resultadoUI = document.getElementById('resultado');
    resultadoUI.innerHTML = `<li>¡El amigo sorteado es: <strong>${ganador}</strong>!</li>`;
}

/**
 * Función auxiliar para refrescar la lista de amigos en el HTML.
 */
function actualizarListaVisual() {
    const listaUI = document.getElementById('listaAmigos');
    listaUI.innerHTML = ''; // Limpia la lista actual para evitar duplicados visuales.

    // Recorre la lista de amigos y crea un elemento <li> por cada uno.
    for (let amigo of amigos) {
        const itemLista = document.createElement('li');
        itemLista.textContent = amigo;
        listaUI.appendChild(itemLista);
    }
}

/**
 * (Opcional) Permite agregar amigos presionando la tecla "Enter".
 * Mejora la experiencia de usuario.
 */
if (typeof document !== 'undefined') {
    const inputTeclado = document.getElementById('amigo');
    if (inputTeclado && typeof inputTeclado.addEventListener === 'function') {
        inputTeclado.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                agregarAmigo();
            }
        });
    }
}

if (typeof module !== 'undefined') {
    module.exports = {
        agregarAmigo,
        sortearAmigo,
        actualizarListaVisual,
        obtenerAmigos,
        limpiarAmigos
    };
}
