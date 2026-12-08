
import React, { useContext } from "react";
import { CartContext } from "./CartContext";

function Addtocart() {

    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext);

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-container">

            <h1>My Shopping Cart</h1>

            {cart.length === 0 ? (

                <h2>Your Cart is Empty!</h2>

            ) : (

                <>

                    {cart.map((item) => (

                        <div className="cart-item" key={item.id}>

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div className="cart-details">

                                <h3>{item.name}</h3>

                                <p>Price: ₹{item.price}</p>

                                <div className="quantity-box">

                                    <button
                                        type="button"
                                        onClick={() => decreaseQuantity(item.id)}
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        onClick={() => increaseQuantity(item.id)}
                                    >
                                        +
                                    </button>

                                </div>

                                <p>
                                    Subtotal: ₹{item.price * item.quantity}
                                </p>

                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                    <div className="cart-total">

                        <h2>Total: ₹{totalPrice}</h2>

                        <button
                            type="button"
                            className="checkout-btn"
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                </>

            )}

        </div>
    );
}

export default Addtocart;
