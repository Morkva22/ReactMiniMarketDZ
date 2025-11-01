import { useCart } from '../context/CartContext';
import './ProductList.css';

export const ProductList = () => {
    const { addToCart } = useCart();

    const products = [
        { id: 1, name: "Ноутбук", price: 1200, emoji: "💻" },
        { id: 2, name: "Навушники", price: 150, emoji: "🎧" },
        { id: 3, name: "Мишка", price: 80, emoji: "🖱️" },
        { id: 4, name: "Клавіатура", price: 120, emoji: "⌨️" },
        { id: 5, name: "Монітор", price: 400, emoji: "🖥️" },
        { id: 6, name: "Веб-камера", price: 90, emoji: "📷" },
    ];

    return (
        <div className="product-list-container">
            <h2 className="product-list-title">
                <span>🛍️</span> Каталог товарів
            </h2>
            <div className="products-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <div className="product-emoji">{product.emoji}</div>
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-price">${product.price}</p>
                        <button
                            onClick={() => addToCart(product)}
                            className="add-to-cart-btn"
                        >
                            ➕ Додати в кошик
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
