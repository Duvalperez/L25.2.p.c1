export default class Cl_articulo{
    private _nombre:string = "";
    private _precio:number = 0;
    private _cantidad:number = 0;

    constructor(nombre:string,precio:number,cantidad:number){
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }
    set nombre(nombre:string){
        this._nombre = nombre;

    }
    get nombre():string{
        return this._nombre;
    }
    set  precio(precio:number){
        this._precio = +precio;
    }
    get precio():number{
        return this._precio;
    }
    set cantidad(cantidad:number){
        this._cantidad = +cantidad;
    }
    get cantidad():number{
        return this._cantidad;
    }
    subTotalArticulo(): number{
        return this._cantidad * this._precio
    }
}