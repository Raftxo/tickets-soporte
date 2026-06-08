let contador = 0;

const btn = document.getElementById("btnTicket");
const equipoInput = document.getElementById("equipo");
const problemaInput = document.getElementById("problema");
const lista = document.getElementById("listaIncidencias");
const contadorSpan = document.getElementById("contador");

btn.addEventListener("click", function () {

    const equipo = equipoInput.value.trim();
    const problema = problemaInput.value.trim();

    // ✅ Validación
    if (equipo === "" || problema === "") {
        alert("Por favor, rellena todos los campos");
        return;
    }

    // ✅ Crear elemento
    const li = document.createElement("li");
    li.textContent = `${equipo}: ${problema}`;

    lista.appendChild(li);

    // ✅ Contador
    contador++;
    contadorSpan.textContent = contador;

    // ✅ Limpiar inputs
    equipoInput.value = "";
    problemaInput.value = "";
});