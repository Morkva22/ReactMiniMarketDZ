import { CartProvider } from '../context/CartContext';
import { ProductList } from './ProductList';
import { Cart } from './Cart';
import './App.css';

export default function App() {
    return (
        <CartProvider>
            <div className="app-container">
                <div className="app-content">
                    <header className="app-header">
                        <h1 className="app-title">🛒 Інтернет-магазин</h1>
                        <p className="app-subtitle">Оберіть товари та додайте їх до кошика</p>
                    </header>

                    <div className="main-grid">
                        <div className="products-section">
                            <ProductList />
                        </div>
                        <div className="cart-section">
                            <Cart />
                        </div>
                    </div>
                </div>
            </div>
        </CartProvider>
    );
}