export interface Product {
    id:string;
    name: string;
    price:number;
    description:string;
    imgURl:string;
    stock:number;


    // déclaration d'une méthode
    getPriceWithTax():number;
}