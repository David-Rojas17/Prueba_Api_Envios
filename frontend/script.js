// URL base de la API del backend
const API_URL = 'http://localhost:3000/shipments';

const formEnvio = document.getElementById('form-envio');
const mensajeForm = document.getElementById('mensaje-form');
const tablaBody = document.getElementById('tabla-envios-body');
const btnRefrescar = document.getElementById('btn-refrescar');

const seccionDetalle = document.getElementById('seccion-detalle');
const detalleEnvio = document.getElementById('detalle-envio');
const selectEstado = document.getElementById('select-estado');
const btnCambiarEstado = document.getElementById('btn-cambiar-estado');
const mensajeDetalle = document.getElementById('mensaje-detalle');
const btnCerrarDetalle = document.getElementById('btn-cerrar-detalle');

let idSeleccionado = null;

// Registrar un nuevo envío
formEnvio.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nuevoEnvio = {
    origen: document.getElementById('origen').value,
    destino: document.getElementById('destino').value,
    remitente: document.getElementById('remitente').value,
    destinatario: document.getElementById('destinatario').value,
    peso_kg: parseFloat(document.getElementById('peso_kg').value),
    descripcion: document.getElementById('descripcion').value,
  };

  try {
    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoEnvio),
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo registrar el envío');
    }

    mensajeForm.textContent = 'Envío registrado correctamente.';
    formEnvio.reset();
    cargarEnvios();
  } catch (error) {
    mensajeForm.textContent = 'Error: ' + error.message;
  }
});

// Cargar y mostrar el listado de envíos
async function cargarEnvios() {
  try {
    const respuesta = await fetch(API_URL);
    const envios = await respuesta.json();

    tablaBody.innerHTML = '';

    envios.forEach((envio) => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${envio.origen}</td>
        <td>${envio.destino}</td>
        <td>${envio.estado}</td>
        <td>${new Date(envio.fecha_creacion).toLocaleString()}</td>
        <td><button onclick="verDetalle('${envio.id}')">Ver detalle</button></td>
      `;
      tablaBody.appendChild(fila);
    });
  } catch (error) {
    tablaBody.innerHTML = '<tr><td colspan="5">No se pudieron cargar los envíos.</td></tr>';
  }
}

// Ver el detalle de un envío
async function verDetalle(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`);
    if (!respuesta.ok) {
      throw new Error('Envío no encontrado');
    }
    const envio = await respuesta.json();

    idSeleccionado = envio.id;

    detalleEnvio.innerHTML = `
      <p><strong>Origen:</strong> ${envio.origen}</p>
      <p><strong>Destino:</strong> ${envio.destino}</p>
      <p><strong>Remitente:</strong> ${envio.remitente}</p>
      <p><strong>Destinatario:</strong> ${envio.destinatario}</p>
      <p><strong>Peso (kg):</strong> ${envio.peso_kg}</p>
      <p><strong>Descripción:</strong> ${envio.descripcion || '-'}</p>
      <p><strong>Estado:</strong> ${envio.estado}</p>
      <p><strong>Fecha creación:</strong> ${new Date(envio.fecha_creacion).toLocaleString()}</p>
      <p><strong>Última actualización:</strong> ${new Date(envio.fecha_actualizacion).toLocaleString()}</p>
    `;

    selectEstado.value = envio.estado;
    mensajeDetalle.textContent = '';
    seccionDetalle.style.display = 'block';
  } catch (error) {
    alert('Error al cargar el detalle: ' + error.message);
  }
}

// Cambiar el estado del envío seleccionado esto se hace desde postman (funcionalidad opcional)
btnCambiarEstado.addEventListener('click', async () => {
  try {
    const respuesta = await fetch(`${API_URL}/${idSeleccionado}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado: selectEstado.value }),
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo actualizar el estado');
    }

    mensajeDetalle.textContent = 'Estado actualizado correctamente.';
    verDetalle(idSeleccionado);
    cargarEnvios();
  } catch (error) {
    mensajeDetalle.textContent = 'Error: ' + error.message;
  }
});

btnCerrarDetalle.addEventListener('click', () => {
  seccionDetalle.style.display = 'none';
  idSeleccionado = null;
});

btnRefrescar.addEventListener('click', cargarEnvios);

// Cargar los envíos al abrir la página
cargarEnvios();
