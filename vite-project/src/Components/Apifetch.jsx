import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import './ProductList2.css';

const Api = 'https://fakestoreapi.com/products'; // its api url to fetch data//

const Apifetch = () => {
    const [products, setProducts] = useState([]);// its stored product data from api//
    const [error, setError] = useState(null);// to store error message if api fails//
    const [loading, setLoading] = useState(true);// to show loading while data is coming //

    useEffect(() => {
        const fetchProducts2 = async () => {
            try {
                const response = await axios.get(Api);
                setTimeout(() => {
                    setProducts(response.data);
                    setLoading(false);
                }, 3000);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to fetch products');
                setLoading(false);
            }
        };
        fetchProducts2();
    }, []);

    return (
        <div>
            <h1>Products Are:</h1>{
            loading && <p style={{ color: 'green', fontFamily: 'monospace', fontSize: '20px' }}>Loading...</p>}
            {/* //its shows loading ...only when loading === true// */}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {products.map((product) => ( // product is an array map method is to loop through data//
                <div key={product.id} // react needs unique keys to track items
                    style={{ marginBottom: '20px' }}>
                    <img className='container'
                        src={product.image}
                        alt={product.title}
                        style={{
                            width: '350px',
                            height: '350px',
                            backgroundColor: 'yellow',
                            borderRadius: '10px',
                            objectFit: 'cover',
                            backgroundColor: 'yellow',
                            display: 'flex',
                            boxShadow: '10px 10px 10px black',
                            justifyContent: 'center',
                            alignItems: 'center',
                            border: '5px solid red'

                        }}
                    />
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <p>Rating: {product.rating.rate}</p>
                </div>
            ))}
        </div>
    );
};

export default Apifetch;