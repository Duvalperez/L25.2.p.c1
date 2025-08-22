import Cl_Facturacion from "./Cl_facturacion";
import Cl_articulo from "./Cl_articulo";

const  articulo1:Cl_articulo = new Cl_articulo("Harina",40,2);
const  articulo2:Cl_articulo = new Cl_articulo("Arroz",45,4);
const  articulo3:Cl_articulo = new Cl_articulo("Azucar",45,2);
const  articulo4:Cl_articulo = new Cl_articulo("Pasta",47.5,3);

const Factura: Cl_Facturacion = new Cl_Facturacion();

Factura.procesarArticulos(articulo1);
Factura.procesarArticulos(articulo2);
Factura.procesarArticulos(articulo3);
Factura.procesarArticulos(articulo4);

let salida: HTMLElement | null = document.getElementById("salida");{
    if (salida !== null) {
        salida.innerHTML = `Subtotal del articulo: ${articulo1.subTotalArticulo()}<br>
        Subtotal del articulo: ${articulo2.subTotalArticulo()}<br>
        Subtotal del articulo: ${articulo3.subTotalArticulo()}<br>
        Subtotal del articulo: ${articulo4.subTotalArticulo()}<br>
        Subtotal Factura: ${Factura.subtotalFactura()}<br>
        Monto a pagar por IVA (16%): ${Factura.monto_iva()}<br>
        Total de la factura: ${Factura.precioFinal()}<br>
        `;
    } else {
        console.log("Error")
    }
}

