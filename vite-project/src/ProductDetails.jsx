import { useState } from 'react';
import './ProductDetails.css';

const ProductDetails = ({ onCalculate, onReset }) => {
    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unitPrice, setUnitPrice] = useState('');
    const handleCalculate = () => {

        
        if (!productName || !quantity || !unitPrice) {
            alert('Enter product details');
            return;
        }
        const qty = Number(quantity);
        const price = Number(unitPrice);
        if (isNaN(qty) || isNaN(price) || qty <= 0 || price <= 0) {
            alert('Enter valid numbers for quantity and unit price');
            return;
        }
       
        onCalculate({ productName, quantity: qty, unitPrice: price });
    };
    const handleReset = () => {
        setProductName('');
        setQuantity('');
        setUnitPrice('');
        onReset(); 
    };
    return (
        <div className="product-details">
            <h3>Item Details</h3>
            <div className="form-group">
                <label>Product Name</label>
                <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Enter product name"
                />
            </div>
            <div className="form-group">

                <label>Quantity</label>
                <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Enter quantity"
                    min="1"
                />
            </div>
            <div className="form-group">
                <label>Unit Price</label>
                <input
                    type="number"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(e.target.value)}
                    placeholder="Enter unit price"
                    min="0"
                    step="0.01"
                />
            </div>
            <div className="button-group">
                <button className="calculate-btn" onClick={handleCalculate}>
                    Calculate
                </button>
                <button className="reset-btn" onClick={handleReset}>
                    Reset
                </button>
            </div>
        </div>
    );
};
export default ProductDetails;