export default class Cl_articulo {
    constructor(nombre, precio, cantidad) {
        this._nombre = "";
        this._precio = 0;
        this._cantidad = 0;
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set precio(precio) {
        this._precio = +precio;
    }
    get precio() {
        return this._precio;
    }
    set cantidad(cantidad) {
        this._cantidad = +cantidad;
    }
    get cantidad() {
        return this._cantidad;
    }
    subTotalArticulo() {
        return this._cantidad * this._precio;
    }
}
