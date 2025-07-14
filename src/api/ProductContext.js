import {  createContext, useState } from "react";

export const ProductContext =  createContext();

export const ProductProvider = (children)=>{
    const [product, setProduct] = useState([
        {
            id:1,
            name:'iphone',
            price:15000,
            stock:'Available',
            image:''
        },
        {
            id:1,
            name:'iphone',
            price:15000,
            stock:'Available',
            image:''
        },
    ]);
    return (
        <ProductProvider.Provider value={{product,setProduct}}>
            {children}
        </ProductProvider.Provider>
    )
}