// Esperamos a que todo el HTML cargue antes de ejecutar el código
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. REFERENCIAS: Guardamos los elementos del HTML en variables para usarlos
    const input = document.getElementById('characterInput');
    const button = document.getElementById('buscarBtn');
    const resultado = document.getElementById('resultado');

    // 2. FUNCIÓN PRINCIPAL: Esta función es 'async' (asíncrona) porque pedir datos a internet tarda unos segundos
    const buscarPersonaje = async () => {
        // Obtenemos lo que escribió el usuario y le quitamos los espacios
        const nombre = input.value.trim().toLowerCase();

        // Si no escribió nada, mostramos error y paramos
        if (!nombre) {
            resultado.innerHTML = '<p class="text-red-400 font-bold">¡Escribe un nombre por favor!</p>';
            return;
        }

        try {
            // --- EL CONSUMO DE LA API ---
            // Aquí usamos 'fetch' para "llamar" a la API de Rick and Morty
            // Usamos comillas invertidas (backticks) `` para insertar la variable nombre
            const respuesta = await fetch(`https://rickandmortyapi.com/api/character/?name=${nombre}`);

            // Si la API dice que no encontró nada (Error 404)
            if (!respuesta.ok) {
                throw new Error('Personaje no encontrado en este universo.');
            }

            // Convertimos la respuesta de texto a formato JSON (datos entendibles)
            const datos = await respuesta.json();
            
            // La API de Rick and Morty devuelve un array (lista) de resultados. Tomamos el primero [0].
            const personaje = datos.results[0];

            // 3. MOSTRAR RESULTADOS (Manipulación del DOM)
            // Creamos el HTML de la tarjeta y lo metemos dentro del div 'resultado'
            resultado.innerHTML = `
                <div class="bg-gray-800 p-6 rounded-xl shadow-lg border border-green-500 transform hover:scale-105 transition">
                    <img src="${personaje.image}" alt="${personaje.name}" class="w-48 h-48 mx-auto rounded-full border-4 border-green-400 mb-4 shadow-md">
                    <h2 class="text-3xl font-bold text-green-300">${personaje.name}</h2>
                    <p class="text-gray-300 mt-2 text-lg">Especie: <span class="font-bold text-white">${personaje.species}</span></p>
                    <p class="text-gray-300">Estado: <span class="font-bold ${personaje.status === 'Alive' ? 'text-green-400' : 'text-red-400'}">${personaje.status}</span></p>
                </div>
            `;

        } catch (error) {
            // Si algo falla (internet, nombre mal escrito), mostramos el error
            resultado.innerHTML = `<p class="text-red-400 font-bold">Error: ${error.message}</p>`;
        }
    };

    // 4. EVENTOS: Decimos cuándo debe ejecutarse la función
    button.addEventListener('click', buscarPersonaje);

    // Un extra: permitir buscar presionando la tecla "Enter"
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarPersonaje();
    });
});