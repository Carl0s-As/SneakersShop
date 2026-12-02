// ==========================================
// LÓGICA DEL CARRITO DE COMPRAS (carrito.js)
// ==========================================

// Función para actualizar el contador de productos junto al botón del carrito
function actualizarContadorCarrito() {
    let carrito = JSON.parse(localStorage.getItem('sneakers_carrito')) || [];
    let contador = document.getElementById('contador-carrito');
    if (contador) {
        contador.innerText = carrito.length;
    }
}

// 1. Función para guardar un tenis en la memoria del navegador
function agregarCarrito(nombre, precio, imagen) {
    // Lee el carrito actual de la memoria o crea un arreglo vacío si no existe
    let carrito = JSON.parse(localStorage.getItem('sneakers_carrito')) || [];
    
    // Agrega el nuevo producto
    carrito.push({ nombre: nombre, precio: precio, imagen: imagen });
    
    // Guarda el carrito actualizado en la memoria
    localStorage.setItem('sneakers_carrito', JSON.stringify(carrito));
    
    // Actualiza el número en el botón del carrito
    actualizarContadorCarrito();

    // Avisa al usuario
    alert("¡" + nombre + " se agregó a tu carrito!");
}

// 2. Función para leer la memoria y mostrar los tenis en la página del carrito
function cargarCarrito() {
    actualizarContadorCarrito();

    let contenedor = document.getElementById('lista-carrito');
    
    // Si no estamos en la página del carrito (ej. estamos en inicio), detenemos la función aquí
    if (!contenedor) return;

    let carrito = JSON.parse(localStorage.getItem('sneakers_carrito')) || [];
    let totalPago = document.getElementById('total-pago');
    let sumaTotal = 0;

    // Limpia el contenedor antes de mostrar los productos
    contenedor.innerHTML = ""; 

    // Si el carrito está vacío, muestra un mensaje
    if (carrito.length === 0) {
        contenedor.innerHTML = "<p style='font-size: 18px; color: #666;'>Tu carrito está vacío.</p>";
        totalPago.innerText = "$0.00";
        return;
    }

    // Recorre cada producto guardado y lo dibuja en la pantalla
    carrito.forEach((producto, index) => {
        sumaTotal += producto.precio;
        contenedor.innerHTML += `
            <div class="item-carrito">
                <img src="${producto.imagen}" class="img-carrito" alt="${producto.nombre}">
                <div class="detalles-item">
                    <span class="nombre-item">${producto.nombre}</span>
                </div>
                <span class="precio-item">$${producto.precio}.00</span>
                <button class="btn-eliminar" onclick="eliminarProducto(${index})" title="Eliminar">🗑️</button>
            </div>
        `;
    });

    // Actualiza el texto del total a pagar
    totalPago.innerText = "$" + sumaTotal + ".00";
}

// 3. Función para eliminar un solo producto dando clic en el bote de basura
function eliminarProducto(indice) {
    let carrito = JSON.parse(localStorage.getItem('sneakers_carrito')) || [];
    carrito.splice(indice, 1); // Borra el elemento en esa posición exacta
    localStorage.setItem('sneakers_carrito', JSON.stringify(carrito));
    cargarCarrito(); // Recarga la lista visualmente y el contador
}

// 4. Función para vaciar todo el carrito (simulando que ya se pagó)
function limpiarCarrito() {
    let carrito = JSON.parse(localStorage.getItem('sneakers_carrito')) || [];
    if(carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }
    localStorage.removeItem('sneakers_carrito');
    alert("¡Pago exitoso! Gracias por tu compra en Sneakers Shop.");
    cargarCarrito();
}

// Ejecutamos esta función automáticamente al cargar cualquier página
cargarCarrito();
