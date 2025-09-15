// VARIABLES Y STORAGE
// Traigo el carrito del localStorage o arranco con un array vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


// DOM: tomo los elementos del HTML que voy a usar
const botonesAgregar = document.querySelectorAll(".btn-agregar");
const contadorCarrito = document.getElementById("contadorCarrito");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const botonVaciar = document.getElementById("vaciarCarrito");


// FUNCIONES

// Esta función mete un producto en el carrito
function meterAlCarrito(producto) {
    const productoEncontrado = carrito.find(p => p.id === producto.id);

    if (productoEncontrado) {
        // Si ya estaba, le sumo uno
        productoEncontrado.cantidad++;
    } else {
        // Si no estaba, lo agrego nuevo
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito();
    mostrarCarrito();
}

// Esta función suma +1 a la cantidad de un producto
function sumarUno(id) {
    const producto = carrito.find(p => p.id === id);
    if (producto) {
        producto.cantidad++;
        guardarCarrito();
        mostrarCarrito();
    }
}

// Esta función resta -1 a la cantidad de un producto
function restarUno(id) {
    const producto = carrito.find(p => p.id === id);
    if (producto) {
        if (producto.cantidad > 1) {
            producto.cantidad--;
        } else {
            // Si le saco el último, lo borro del carrito
            carrito = carrito.filter(p => p.id !== id);
        }
        guardarCarrito();
        mostrarCarrito();
    }
}

// Esta función arma de nuevo la lista del carrito en el HTML
function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach(prod => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${prod.nombre} - $${prod.precio} x ${prod.cantidad}
            <button onclick="sumarUno(${prod.id})">+</button>
            <button onclick="restarUno(${prod.id})">-</button>
            <button onclick="borrarProducto(${prod.id})">Eliminar</button>
        `;
        listaCarrito.appendChild(li);

        // Voy acumulando el total
        total += prod.precio * prod.cantidad;
    });

    // Actualizo la cantidad total de productos
    contadorCarrito.textContent = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    // Muestro el total en pesos
    totalCarrito.textContent = `Total: $${total.toLocaleString("es-AR")}`;
}

// Esta función borra un producto entero del carrito
function borrarProducto(id) {
    carrito = carrito.filter(p => p.id !== id);
    guardarCarrito();
    mostrarCarrito();
}

// Esta función vacía el carrito entero
function vaciarTodo() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
}

// Esta función guarda el carrito en el localStorage
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


// EVENTOS: cuando aprieto "Agregar al carrito" en un producto
botonesAgregar.forEach(btn => {
    btn.addEventListener("click", e => {
        const card = e.target.closest(".card");
        const producto = {
            id: parseInt(card.dataset.id),
            nombre: card.querySelector("h3").textContent,
            precio: parseFloat(card.dataset.precio)
        };
        meterAlCarrito(producto);
    });
});

// Cuando aprieto "Vaciar carrito"
botonVaciar.addEventListener("click", vaciarTodo);


// INICIO: al arrancar la página muestro el carrito que esté guardado
mostrarCarrito();
