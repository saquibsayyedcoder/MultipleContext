// components/ShoppingCart.jsx (Uses Cart + Auth + Theme)
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useTheme } from "../hooks/useTheme";


const ShoppingCart = () => {
    const { cart, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
    const { isAuthenticated } = useAuth();
    const { isLightMode } = useTheme();

    const containerStyle = {
        backgroundColor: isLightMode ? '#f8f9fa' : '#2d2d2d',
        color: isLightMode ? '#333' : '#fff',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '800px',
        margin: '20px auto'
    };

    const handleCheckout = () => {
        if (!isAuthenticated) {
            alert('Please login to checkout!');
            return;
        }
        alert(`Order placed! Total: $${totalPrice}`);
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <div style={containerStyle}>
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some products to get started!</p>
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <h2>Shopping Cart ({totalItems} items)</h2>
            {cart.map(item => (
                <div key={item.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: `1px solid ${isLightMode ? '#ddd' : '#555'}`,
                    padding: '10px 0'
                }}>
                    <div style={{ flex: 2 }}>
                        <h4>{item.title.slice(0, 40)}</h4>
                        <p>${item.price}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        <button onClick={() => removeFromCart(item.id)} style={{ color: 'red' }}>
                            Remove
                        </button>
                    </div>
                    <div style={{ minWidth: '80px', textAlign: 'right' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                    </div>
                </div>
            ))}
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
                <button onClick={clearCart} style={{ marginRight: '10px' }}>Clear Cart</button>
                <button onClick={handleCheckout} style={{ backgroundColor: '#28a745', color: 'white' }}>
                    Checkout
                </button>
            </div>
        </div>
    );
};

export default ShoppingCart;