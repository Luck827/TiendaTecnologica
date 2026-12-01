const formContacto =  document.getElementById("formContacto");
const respuesta = document.getElementById("respuesta");

formContacto.addEventListener("submit", function(event){
  event.preventDefault();
  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();

  formContacto.reset();
  mostrarMensaje("Gracias por contactarnos, "+ nombre +" Te respondermos a la brevedad.","exito");
});
formContacto.addEventListener("reset", function(event) {
    //limpiamos el parrafo respuesta al limpiar el formulario
    respuesta.textContent = "";
    respuesta.className = "";
});
//funcion que muestra un texto en el parrafo respuesta cuando se carga la pagina
function mostrarMensaje(texto, tipo){
    respuesta.textContent = texto;
    respuesta.className = tipo;
}