import React from 'react';

class Products extends React.Component{

    produtsData=[
        {id:1, name:'Mobile', price:10000},
        {id:2, name:'Laptop', price:50000},
        {id:3, name:'Tablet', price:20000},
        {id:4, name:'Smart Watch', price:15000}
    ];
    render(){
        return(

            <article>
                {
                    this.produtsData.map((product)=>{
                        return(
                            <div>
                                <h1>Product Name: {product.name}</h1>
                                <p>Product Price: {product.price}</p>
                                <p>Product rating: {product.rating}</p>
                            </div>
                        )
                    })
                }

            </article>
        );
    }
}

export default Products;