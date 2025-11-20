let nombre = "Brayam Warnes";
console.log(`Bienvenido ${nombre}`);

// =========================
//   ELEMENTOS DEL DOM
// =========================
const listaItems = document.getElementById("listaItems");
const itemInput = document.getElementById("itemInput");
const cantidadInput = document.getElementById("cantidadInput");
const precioInput = document.getElementById("precioInput");
const caducidadInput = document.getElementById("caducidadInput");
const msgVacio = document.getElementById("msgVacio");
const tablaItems = document.getElementById("tablaItems");

const listaSemana = document.getElementById("listaSemana");
const alertaSemana = document.getElementById("alertaSemana");
const agregarBtn = document.getElementById("agregarBtn");
const cancelarBtn = document.getElementById("cancelarBtn");

// =========================
//   VARIABLES IMPORTANTES
// =========================
let inventario = [];
let editandoId = null;

// =========================
//   AGREGAR O ACTUALIZAR ITEM
// =========================
function agregaritem() {
    const nombre = itemInput.value.trim();
    const cantidad = cantidadInput.value.trim();
    const precio = precioInput.value.trim();
    const caducidad = caducidadInput.value;

    if (!nombre || !cantidad || !precio || !caducidad) {
        alert("Por favor completa todos los campos.");
        return;
    }

    if (editandoId !== null) {
        const item = inventario.find(p => p.id === editandoId);
        item.nombre = nombre;
        item.cantidad = cantidad;
        item.precio = precio;
        item.caducidad = caducidad;

        editandoId = null;
        cancelarBtn.style.display = "none";
        agregarBtn.textContent = "Agregar";

        limpiarCampos();
        renderItems();
        revisarCaducidades();
        return;
    }

    const nuevoItem = {
        id: Date.now(),
        nombre,
        cantidad,
        precio,
        caducidad
    };

    inventario.push(nuevoItem);
    limpiarCampos();
    renderItems();
    revisarCaducidades();
}

// =========================
//   RENDERIZAR LA LISTA (tabla)
// =========================
function renderItems() {
    listaItems.innerHTML = "";

    if (inventario.length === 0) {
        msgVacio.style.display = "block";
        tablaItems.style.display = "none";
        return;
    } else {
        msgVacio.style.display = "none";
        tablaItems.style.display = "table";
    }

    inventario.forEach(item => {
        const tr = document.createElement("tr");

        // Nombre
        const tdNombre = document.createElement("td");
        tdNombre.textContent = item.nombre;
        tr.appendChild(tdNombre);

        // Cantidad
        const tdCantidad = document.createElement("td");
        tdCantidad.textContent = item.cantidad;
        tr.appendChild(tdCantidad);

        // Precio
        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = `$${item.precio}`;
        tr.appendChild(tdPrecio);

        // Caducidad
        const tdCaducidad = document.createElement("td");
        tdCaducidad.textContent = item.caducidad;
        tr.appendChild(tdCaducidad);

        // Acciones
        const tdAcciones = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-tabla btn-editar";
        btnEditar.onclick = () => editarItem(item.id);
        tdAcciones.appendChild(btnEditar);

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.className = "btn-tabla btn-eliminar";
        btnEliminar.onclick = () => eliminarItem(item.id);
        tdAcciones.appendChild(btnEliminar);

        tr.appendChild(tdAcciones);

        listaItems.appendChild(tr);
    });
}

// =========================
//   EDITAR ITEM
// =========================
function editarItem(id) {
    const item = inventario.find(p => p.id === id);
    if (!item) return;

    itemInput.value = item.nombre;
    cantidadInput.value = item.cantidad;
    precioInput.value = item.precio;
    caducidadInput.value = item.caducidad;

    editandoId = id;
    cancelarBtn.style.display = "inline-block";
    agregarBtn.textContent = "Actualizar";
}

// =========================
//   ELIMINAR ITEM
// =========================
function eliminarItem(id) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    inventario = inventario.filter(p => p.id !== id);
    renderItems();
    revisarCaducidades();
}

// =========================
//   CANCELAR EDICIÓN
// =========================
function cancelarEdicion() {
    editandoId = null;
    limpiarCampos();
    cancelarBtn.style.display = "none";
    agregarBtn.textContent = "Agregar";
}

// =========================
//   LIMPIAR CAMPOS
// =========================
function limpiarCampos() {
    itemInput.value = "";
    cantidadInput.value = "";
    precioInput.value = "";
    caducidadInput.value = "";
}

// =========================
//   DETECTAR CADUCIDADES DE LA SEMANA
// =========================
function revisarCaducidades() {
    const hoy = new Date();
    hoy.setHours(0,0,0,0);

    const semana = new Date();
    semana.setDate(hoy.getDate() + 7);
    semana.setHours(23,59,59,999);

    const proximos = inventario.filter(item => {
        const fechaCad = new Date(item.caducidad);
        fechaCad.setHours(12,0,0,0); // evita desfase por zona horaria
        return fechaCad >= hoy && fechaCad <= semana;
    });

    if (proximos.length === 0) {
        alertaSemana.style.display = "none";
        return;
    }

    alertaSemana.style.display = "block";
    listaSemana.innerHTML = "";

    proximos.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} — Caduca el ${item.caducidad}`;
        listaSemana.appendChild(li);
    });
}
