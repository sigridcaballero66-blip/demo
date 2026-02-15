import axios from "axios";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import { useState } from 'react';

export function CartItemDetails({ cartItem, deliveryOptions , loadCart, deleteCartItem}) {
    const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);

    const updateQuantity  = async () => {
        if(isUpdatingQuantity) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                                quantity: Number(quantity),
                            })
            await loadCart();
            setIsUpdatingQuantity(false);
        } else {
            setIsUpdatingQuantity(true);
        }
        
    }
    const handleQuantityKeyDown = (event) => {
        const keyPressed = event.key;

        if(keyPressed === 'Enter'){
            updateQuantity();
            setIsUpdatingQuantity(false);
        } else if(keyPressed === 'Escape'){
            setQuantity(cartItem.quantity);
            setIsUpdatingQuantity(false);

        }
    }
    return (
        <>
            <div className="cart-item-details-grid">
                <img className="product-image"
                    src={cartItem.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">
                        {cartItem.product.name}
                    </div>
                    <div className="product-price">
                        {formatMoney(cartItem.product.priceCents)}
                    </div>
                    <div className="product-quantity">
                        <span>
                            Quantity: 
                            {isUpdatingQuantity ? <input className="quantity-label" type="text" value={quantity} onKeyDown={handleQuantityKeyDown   } onChange={
                                (event) => {
                                    setQuantity(event.target.value);
                                }
                            }/>
                                     : <span className="quantity-label">{cartItem.quantity}</span>
                            }
                        </span>
                        <span onClick={updateQuantity} className="update-quantity-link link-primary">
                            Update
                        </span>
                        <span className="delete-quantity-link link-primary"
                            onClick={deleteCartItem}>
                            Delete
                        </span>
                    </div>
                </div>

                <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart}/>
            </div>
        </>
    );
}