// components/PriceChecker.js
import React, { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

function PriceChecker() {
  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  const [productData, setProductData] = useState(null);
  const [showBilling, setShowBilling] = useState(false);

  const handleCalculate = (data) => {
    setProductData(data);
    setShowBilling(true);
  };

  const handleReset = () => {
    setProductData(null);
    setShowBilling(false);
  };

  return (
    <div>
      <h2>Price Checker</h2>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {showBilling && productData && <BillingDetails data={productData} />}
    </div>
  );
}

export default PriceChecker;