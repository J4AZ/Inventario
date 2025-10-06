class Inventario {
    constructor() {
        this.inventario = [];
    }
    agregar(Producto) {
        this.inventario.push(Producto);
    }
    agregarInicio(Producto) {
        this.inventario.push(this.inventario[this.inventario.length - 1]);
        for (let i = this.inventario.length - 2; i >= 0; i--) {
            this.inventario[i] = this.inventario[i - 1];
        }
        this.inventario[0] = Producto;
    }
    Listar() {
        let lista = "";
        for (let i = 0; i < this.inventario.length; i++) {
            lista += this.inventario[i].info();
        }
        return lista;
    }
    extraerPrimero() {
        let primero = this.inventario[0];
        for (let i = 0; i < this.inventario.length - 1; i++) {
            this.inventario[i] = this.inventario[i + 1];
        }
        this.inventario.pop();
        return primero;
    }
    eliminar(id) {
        let posicion = 0;
        while (posicion < this.inventario.length && this.inventario[posicion].id !== id) {
            posicion++;
        }
        if (posicion === this.inventario.length) {
            return null;
        }
        for (let i = posicion; i < this.inventario.length - 1; i++) {
            this.inventario[i] = this.inventario[i + 1];
        }
        this.inventario.pop();
    }
}