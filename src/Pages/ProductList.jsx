import React, { useEffect, useState } from 'react'
import { useApi } from '../hooks/useApi';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../hooks/useTheme';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const { getProducts, loading, error} = useApi();
    const { addToCart, isInCart } = useCart();
    const { isLightMode } = useTheme();

    useEffect(() => {
      loadProducts();

    }, []);

    const loadProducts = async () => {
        const result = await getProducts();
        if(result.success) {
            //Add mock prices to products
            const productsWithPrice = result.data.slice(0, 10).map(product => ({
                ...product,
                price: Math.floor(Math.random() * 100) + 10
            }));
            setProducts(productsWithPrice);
        }
    };

    const handleAddToCart = (product) => {
        addToCart(product)
        alert(`${product.title.slice(0, 30)} Added to Cart`);
    };
    if(loading) return <div>Loading products...</div>;
    if(error) return <div>Error: {error}</div>

    const cardStyle = {
        backgroundColor: isLightMode ? '#fff' : '#444',
        color: isLightMode ? '#333' : '#fff',
        border: `1px solid ${isLightMode ? '#ddd' : '#666'}`,
        borderRadius: '8px',
        padding: '15px',
        margin: '10px'
    };

  return (
    <div  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', padding: '20px' }}>
        {products.map(product => (
            <div key={product.id} style={cardStyle}>
                <h3>{product.title.slice(0, 40)}</h3>
                <p>{product.body.slice(0, 80)}...</p>
                <p><strong>Price: ${product.price}</strong></p>
                
                <button
                onClick={() => handleAddToCart(product)}
                style={{
                            backgroundColor: isInCart(product.id) ? '#28a745' : '#007bff',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}>
                            {isInCart(product.id) ?'✓ In Cart' : 'Add to Cart'}

                </button>
            </div>
        ))

        }
    </div>
  )
}

export default ProductList