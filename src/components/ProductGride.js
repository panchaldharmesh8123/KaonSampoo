import React from "react";
import "../App.css";
import imgurl1 from "../images/02.jpeg";
import imgurl2 from "../images/k2.jpeg";
import imgurl3 from "../images/tb.jpeg";
import imgurl4 from "../images/mcon.jpeg";
import imgurl5 from "../images/03.jpeg";
import imgurl6 from "../images/ms03.jpeg";
import imgurl7 from "../images/mc4.jpeg";
import imgurl8 from "../images/01.jpeg";
import imgurl9 from "../images/c1.jpeg";
import imgurl10 from "../images/cyst.jpeg";
import imgurl11 from "../images/blutox.jpeg";
import imgurl12 from "../images/agn.jpeg";

const products = [
  {
    id: 1,
    img: imgurl3,
    alt: "Product 3",
    title: "Keratin bote-x keratin ",
    details: ["Mini kit 100 ml", "₹2450 "]
  },
  {
    id: 2,
    img: imgurl8,
    alt: "Product 3",
    title: "Clarifying shampoo",
    details: ["250 ml", "₹500 "]
  },
  {
    id: 3,
    img: imgurl9,
    alt: "Product 3",
    title: "Clarifying shampoo ",
    details: ["1000 ml", "₹1000 "]
  },
  {
    id: 4,
    img: imgurl1,
    alt: "Product 1",
    title: "Keratin bote-x treatment",
    details: ["250 ml", "₹3100 "]
  },
  {
    id: 5,
    img: imgurl2,
    alt: "Product 2",
    title: "Keratin bote-x hair treatment",
    details: ["1000 ml", "₹10,000 "]
  },
  {
    id: 6,
    img: imgurl7,
    alt: "Product 3",
    title: "Moisturizing conditioner",
    details: ["250 ml", "₹700 "]
  },
  {
    id: 7,
    img: imgurl5,
    alt: "Product 3",
    title: "Moisturizing shampoo",
    details: ["250 ml", "₹750 "]
  },
  {
    id: 8,
    img: imgurl6,
    alt: "Product 3",
    title: "Moisturizing shampoo",
    details: ["1000 ml", "₹2000 "]
  },
  {
    id: 9,
    img: imgurl4,
    alt: "Product 3",
    title: "Moisturizing conditioner ",
    details: ["1000 ml", "₹2000 "]
  },
  {
    id: 10,
    img: imgurl10,
    alt: "Product 3",
    title: "CYSTEINE hair treatment ",
    details: ["1000 ml", "₹26,000 "]
  },
  {
    id: 11,
    img: imgurl11,
    alt: "Product 3",
    title: "BLUETOX hair repair treatment",
    details: ["1000 ml", "₹15,000 "]
  },
  {
    id: 12,
    img: imgurl12,
    alt: "Product 3",
    title: "Argan hair Mask ",
    details: ["200 ml ", "₹850 ", "500ml", "₹1650"]
  }
];

const ProductGride = () => {
  return (
    <>
      <div className="textprod" id="shop">
        <h2>Best Seller</h2>
        <h3>Browse the collection of our new products.</h3>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-item" key={product.id}>
            <img src={product.img} alt={product.alt} />
            <h3>{product.title}</h3>
            <div className="paraprod">
              {product.details.map((detail, index) => (
                <p key={index}>{detail}</p>
              ))}
            </div>
            <button className="prodbtn">Buy Now</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductGride;
