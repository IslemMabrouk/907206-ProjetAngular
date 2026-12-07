export interface Product {
    id:string;
    name: string;
    price:number;
    description:string;
    imgURl:string;


    // déclaration d'une méthode
    getPriceWithTax():number;
}