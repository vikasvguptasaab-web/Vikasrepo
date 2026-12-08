
import React from "react";
import { CartContext } from "./CartContext";

class Home extends React.Component {

    static contextType = CartContext;

    render() {

        const products = [
            { id: 1, image: "/tshirt1.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 2, image: "/tshirt2.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 3, image: "/tshirt3.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 4, image: "/tshirt4.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 5, image: "/tshirt5.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 6, image: "/tshirt6.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 7, image: "/tshirt7.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 8, image: "/tshirt8.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 9, image: "/tshirt9.jpg", name: "Men Casual T-Shirt", price: 999 },
            { id: 10, image: "/tshirt10.jpg", name: "Men Casual T-Shirt", price: 999 }
        ];

        return (
            <div className="userpage1">

                {/* Banner Section */}
                <div className="banner">

                    <img
                        src="/background6.jpg"
                        className="w-banner"
                        alt="Fashion background"
                    />

                    <div className="banner-text">

                        <h1>
                            <b>Men-Women Collection</b>
                        </h1>

                        <p>
                            <b>Look Smart. Feel Confident.</b>
                        </p>

                        <button className="shopbutton">
                            Shop Now →
                        </button>

                        <img
                            src="/me.png"
                            className="men-image"
                            alt="Men collection"
                        />

                        <img
                            src="/wome.png"
                            className="women-image"
                            alt="Women collection"
                        />

                    </div>
                </div>

                {/* Products Section */}
                <div className="productcontainer">

                    {products.map((product) => (

                        <div className="product-box" key={product.id}>

                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                            />

                            <h3>{product.name}</h3>

                            <p className="product-rating">
                                ⭐⭐⭐⭐⭐
                            </p>

                            <h3>₹{product.price}</h3>

                            <button
                                type="button"
                                onClick={() => this.context.addToCart(product)}
                            >
                                Add to Cart
                            </button>

                        </div>

                    ))}

                </div>

            </div>
        );
    }
}

export default Home;
