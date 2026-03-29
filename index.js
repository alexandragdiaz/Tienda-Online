
const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");
const { calcularTotalCarrito } = require("./utilidades");

// Usuarios
const user1 = new Usuario("Alexandra", "alex@email.com");
const admin = new Usuario("Carlos", "admin@email.com", "admin");
const vip = new UsuarioVIP("Sofia", "vip@email.com", "Gold");

// Productos
const prod1 = new Producto("Laptop", 2000, "Tecnología");
const prod2 = new Producto("Silla Gamer", 800, "Muebles");

const digital1 = new ProductoDigital("Curso JS", 100, "mensual");
const digital2 = new ProductoDigital("Plantillas Canva", 50, "de por vida");

// Desactivar usuario
user1.desactivar();

// Descuento
const precioConDescuento = prod1.aplicarDescuento(20);
console.log("Precio con descuento:", precioConDescuento);

// Tarjetas productos
console.log(prod1.tarjeta());
console.log(prod2.tarjeta());
console.log(digital1.tarjeta());
console.log(digital2.tarjeta());

// Resumen usuarios
console.log(user1.resumen());
console.log(admin.resumen());
console.log(vip.resumen());

// Total carrito (reto)
const carrito = [prod1, prod2, digital1];
console.log("Total carrito:", calcularTotalCarrito(carrito));