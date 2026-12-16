
// ==========================================
// CONFIGURACIÓN DE LA API
// ==========================================

const API_URL = 'http://localhost:8080/api/estudiantes';

const tabla = document.getElementById('tablaEstudiantes');
const form = document.getElementById('formEstudiante');
const mensaje = document.getElementById('mensaje');

const btnRegistrar = document.getElementById('btnRegistrar');
const btnActualizar = document.getElementById('btnActualizar');
const btnCancelar = document.getElementById('btnCancelar');

// ==========================================
// MOSTRAR MENSAJES
// ==========================================

function mostrarMensaje(texto, tipo) {
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo}`;
    alerta.textContent = texto;

    mensaje.replaceChildren(alerta);

    setTimeout(() => {
        if (alerta.parentNode) alerta.remove();
    }, 4000);
}

// ==========================================
// OBTENER DATOS DEL FORMULARIO
// ==========================================

function obtenerDatosFormulario() {
    return {
        nombres: document.getElementById('nombres').value.trim(),
        apellidos: document.getElementById('apellidos').value.trim(),
        correo: document.getElementById('correo').value.trim(),
        carrera: document.getElementById('carrera').value.trim()
    };
}

// ==========================================
// VALIDAR DATOS
// ==========================================

function validar(estudiante) {
    if (
        !estudiante.nombres ||
        !estudiante.apellidos ||
        !estudiante.correo ||
        !estudiante.carrera
    ) {
        return 'Todos los campos son obligatorios.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)) {
        return 'Ingresa un correo electrónico válido.';
    }

    return null;
}

// ==========================================
// LISTAR ESTUDIANTES - GET
// ==========================================

async function listarEstudiantes() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const estudiantes = await respuesta.json();
        mostrarEstudiantes(estudiantes);

    } catch (error) {
        console.error('Error al listar:', error);
        mostrarMensaje('No se pudo cargar la lista de estudiantes.', 'danger');
    }
}

// ==========================================
// MOSTRAR ESTUDIANTES EN LA TABLA
// ==========================================

function mostrarEstudiantes(estudiantes) {
    tabla.replaceChildren();

    if (estudiantes.length === 0) {
        const fila = tabla.insertRow();
        const celda = fila.insertCell();

        celda.colSpan = 6;
        celda.textContent = 'No hay estudiantes registrados.';
        celda.className = 'text-center';

        return;
    }

    estudiantes.forEach(e => {
        const fila = tabla.insertRow();

        [
            e.id,
            e.nombres,
            e.apellidos,
            e.correo,
            e.carrera
        ].forEach(valor => {
            fila.insertCell().textContent = valor ?? '';
        });

        const acciones = fila.insertCell();

        const btnEditar = document.createElement('button');
        btnEditar.type = 'button';
        btnEditar.className = 'btn btn-sm btn-primary me-2';
        btnEditar.textContent = 'Editar';

        btnEditar.addEventListener('click', () => {
            cargarParaEditar(e);
        });

        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.className = 'btn btn-sm btn-danger';
        btnEliminar.textContent = 'Eliminar';

        btnEliminar.addEventListener('click', () => {
            eliminarEstudiante(e.id);
        });

        acciones.append(btnEditar, btnEliminar);
    });
}

// ==========================================
// REGISTRAR ESTUDIANTE - POST
// ==========================================

async function registrarEstudiante(evento) {
    evento.preventDefault();

    const estudiante = obtenerDatosFormulario();
    const error = validar(estudiante);

    if (error) {
        mostrarMensaje(error, 'warning');
        return;
    }

    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(estudiante)
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }

        mostrarMensaje('Estudiante registrado correctamente.', 'success');

        form.reset();
        await listarEstudiantes();

    } catch (error) {
        console.error('Error al registrar:', error);
        mostrarMensaje('No se pudo registrar al estudiante.', 'danger');
    }
}

// ==========================================
// CARGAR DATOS PARA EDITAR
// ==========================================

function cargarParaEditar(estudiante) {
    document.getElementById('idEstudiante').value = estudiante.id;
    document.getElementById('nombres').value = estudiante.nombres ?? '';
    document.getElementById('apellidos').value = estudiante.apellidos ?? '';
    document.getElementById('correo').value = estudiante.correo ?? '';
    document.getElementById('carrera').value = estudiante.carrera ?? '';

    btnRegistrar.classList.add('d-none');
    btnActualizar.classList.remove('d-none');
    btnCancelar.classList.remove('d-none');
}

// ==========================================
// CANCELAR EDICIÓN
// ==========================================

function cancelarEdicion() {
    form.reset();

    document.getElementById('idEstudiante').value = '';

    btnRegistrar.classList.remove('d-none');
    btnActualizar.classList.add('d-none');
    btnCancelar.classList.add('d-none');
}

// ==========================================
// ACTUALIZAR ESTUDIANTE - PUT
// ==========================================

async function actualizarEstudiante() {
    const id = document.getElementById('idEstudiante').value;

    if (!id) {
        mostrarMensaje('Selecciona un estudiante para editar.', 'warning');
        return;
    }

    const estudiante = obtenerDatosFormulario();
    const error = validar(estudiante);

    if (error) {
        mostrarMensaje(error, 'warning');
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(estudiante)
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }

        mostrarMensaje('Estudiante actualizado correctamente.', 'success');

        cancelarEdicion();
        await listarEstudiantes();

    } catch (error) {
        console.error('Error al actualizar:', error);
        mostrarMensaje('No se pudo actualizar al estudiante.', 'danger');
    }
}

// ==========================================
// ELIMINAR ESTUDIANTE - DELETE
// ==========================================

async function eliminarEstudiante(id) {
    if (!confirm('¿Deseas eliminar a este estudiante?')) {
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }

        mostrarMensaje('Estudiante eliminado correctamente.', 'success');
        await listarEstudiantes();

    } catch (error) {
        console.error('Error al eliminar:', error);
        mostrarMensaje('No se pudo eliminar al estudiante.', 'danger');
    }
}

// ==========================================
// EVENTOS
// ==========================================

form.addEventListener('submit', registrarEstudiante);

btnActualizar.addEventListener('click', actualizarEstudiante);
btnCancelar.addEventListener('click', cancelarEdicion);

// ==========================================
// CARGA INICIAL
// ==========================================

document.addEventListener('DOMContentLoaded', listarEstudiantes);
