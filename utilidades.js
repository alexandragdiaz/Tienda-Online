
function calcularTotalCarrito(productos) {
    return productos.reduce((total, producto) => {
        return total + producto.calcularTotal();
    }, 0);
}

module.exports = {
    calcularTotalCarrito
};