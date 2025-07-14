import {  createContext, useState } from "react";

export const ProductContext =  createContext();

const ProductProvider = ({children})=>{
    const [product, setProduct] = useState([
        {
            id:1,
            name:'iphone',
            price:15000,
            stock:'Available',
            image:'https://cdn.mos.cms.futurecdn.net/yDn3ZSXu9eSBxmXQDZ4PCF-1200-80.jpg'
        },
        {
            id:2,
            name:'iphone',
            price:15000,
            stock:'Available',
            image:'https://cdn.mos.cms.futurecdn.net/yDn3ZSXu9eSBxmXQDZ4PCF-1200-80.jpg'
        },
        {
            id:3,
            name:'ipad',
            price:15000,
            stock:'Available',
            image:'https://www.shutterstock.com/image-photo/kuala-lumpur-malaysia-march-3-260nw-2594079951.jpg'
        },
        {
            id:3,
            name:'ipad',
            price:15000,
            stock:'Available',
            image:'https://www.shutterstock.com/image-photo/kuala-lumpur-malaysia-march-3-260nw-2594079951.jpg'
        },
        {
            id:3,
            name:'ipad',
            price:15000,
            stock:'Available',
            image:'https://www.shutterstock.com/image-photo/kuala-lumpur-malaysia-march-3-260nw-2594079951.jpg'
        },
    ]);
    return (
        <ProductContext.Provider value={{product,setProduct}}>
            {children}
        </ProductContext.Provider>
    )
}

export default ProductProvider;