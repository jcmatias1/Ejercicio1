const formulario = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const curso = document.getElementById("curso");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

function validarSoloTexto(texto){
    const patron = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    return patron.test(texto);
}

function validarSoloNumeros(valor){
    const patron = /^[0-9]+$/;
    return patron.test(valor);
}

function mostrarMensaje(texto, tipo){
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

formulario.addEventListener("submit", function(evento){

    evento.preventDefault();

    const nombreIngresado = nombre.value.trim();
    const edadIngresada = edad.value.trim();
    const cursoIngresado = curso.value.trim();

    if(nombreIngresado === "" || edadIngresada === "" || cursoIngresado === ""){
        mostrarMensaje("Todos los campos son obligatorios.", "error");
        return;
    }

    if(!validarSoloTexto(nombreIngresado)){
        mostrarMensaje("El nombre solo debe contener letras.", "error");
        return;
    }

    if(!validarSoloNumeros(edadIngresada)){
        mostrarMensaje("La edad solo debe contener números.", "error");
        return;
    }

    if(!validarSoloTexto(cursoIngresado)){
        mostrarMensaje("El curso solo debe contener texto.", "error");
        return;
    }

    resultado.innerHTML = `
        <div class="dato"><strong>Nombre:</strong> ${nombreIngresado}</div>
        <div class="dato"><strong>Edad:</strong> ${edadIngresada}</div>
        <div class="dato"><strong>Curso:</strong> ${cursoIngresado}</div>
    `;

    mostrarMensaje("Datos registrados correctamente.", "correcto");

    formulario.reset();
});
