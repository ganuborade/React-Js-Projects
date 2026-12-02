import React from "react";
import ReactDOM from "react-dom/client";

console.log(React);
console.log(ReactDOM);


let name = React.createElement("p", null, "Product Name: Tv");
let price = React.createElement("p", null, "Product Price: 50000");
let description = React.createElement("p", null, "Product Description: This is a smart TV with 4K resolution and HDR support.");
let rating = React.createElement("p", null, "Product Rating: 4.5/5");

let div=React.createElement("div",null,[name,price,description,rating]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(div);
