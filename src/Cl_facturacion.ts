import Cl_articulo from "./Cl_articulo";

export default class Cl_Facturacion{
    private _acSubtotalFactura:number = 0
    constructor(){  
    }
    procesarArticulos(articulo:Cl_articulo): void{
        this._acSubtotalFactura += articulo.subTotalArticulo()
    }
    subtotalFactura():number{
        return this._acSubtotalFactura;
    }
    monto_iva():number{
        return this._acSubtotalFactura * 0.16
    }

    precioFinal(): number{
       return  this._acSubtotalFactura + this.monto_iva()
    }
}