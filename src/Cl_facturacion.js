export default class Cl_Facturacion {
    constructor() {
        this._acSubtotalFactura = 0;
    }
    procesarArticulos(articulo) {
        this._acSubtotalFactura += articulo.subTotalArticulo();
    }
    subtotalFactura() {
        return this._acSubtotalFactura;
    }
    monto_iva() {
        return this._acSubtotalFactura * 0.16;
    }
    precioFinal() {
        return this._acSubtotalFactura + this.monto_iva();
    }
}
