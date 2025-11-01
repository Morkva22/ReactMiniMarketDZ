import { useMemo } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

export const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();

    const total = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price, 0);
    }, [cartItems]);

    const itemCount = useMemo(() => cartItems.length, [cartItems]);

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h2 className="cart-title">
                    🛒 Кошик
                    {itemCount > 0 && (
                        <span className="cart-badge">{itemCount}</span>
                    )}
                </h2>
                {cartItems.length > 0 && (
                    <button onClick={clearCart} className="clear-cart-btn">
                        ❌ Очистити
                    </button>
                )}
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>
                    <p>Кошик порожній</p>
                </div>
            ) : (
                <div>
                    <div className="cart-items">
                        {cartItems.map((item, index) => (
                            <div key={index} className="cart-item">
                                <div className="cart-item-info">
                                    <span className="cart-item-emoji">{item.emoji}</span>
                                    <div>
                                        <p className="cart-item-name">{item.name}</p>
                                        <p className="cart-item-price">${item.price}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(index)}
                                    className="remove-btn"
                                >
                                    🗑️
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-total">
                        <div className="total-row">
                            <span className="total-label">Загальна сума:</span>
                            <span className="total-amount">${total}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};