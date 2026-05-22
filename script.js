// Validación simple del formulario de contacto
const form = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const mensaje = document.getElementById("mensaje").value;

  if (nombre === "" || correo === "" || mensaje === "") {
    respuesta.textContent = "Por favor llena todos los campos.";
    respuesta.style.color = "red";
  } else {
    respuesta.textContent = "Mensaje enviado correctamente. ¡Gracias por apoyar!";
    respuesta.style.color = "green";
    form.reset();
  }
});

// Agregar eventos nuevos al calendario
function agregarEvento() {
  const nombreEvento = document.getElementById("nuevoEvento").value;
  const fechaEvento = document.getElementById("fechaEvento").value;
  const horaEvento = document.getElementById("horaEvento").value;
  const lugarEvento = document.getElementById("lugarEvento").value;
  const tabla = document.getElementById("tabla-eventos");

  if (nombreEvento === "" || fechaEvento === "" || horaEvento === "" || lugarEvento === "") {
    alert("Por favor llena todos los datos del evento.");
  } else {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${fechaEvento}</td>
      <td>${nombreEvento}</td>
      <td>${horaEvento}</td>
      <td>${lugarEvento}</td>
      <td>Disponible</td>
    `;

    tabla.appendChild(fila);

    document.getElementById("nuevoEvento").value = "";
    document.getElementById("fechaEvento").value = "";
    document.getElementById("horaEvento").value = "";
    document.getElementById("lugarEvento").value = "";

    alert("Evento agregado correctamente al calendario.");
  }
}

// Efecto visual en botones
const botones = document.querySelectorAll(".boton");

botones.forEach(boton => {
  boton.addEventListener("mouseover", () => {
    boton.style.opacity = "0.8";
  });

  boton.addEventListener("mouseout", () => {
    boton.style.opacity = "1";
  });
});

