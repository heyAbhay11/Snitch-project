import React from 'react';
import ProductCard from './ProductCard';

/**
 * Grid View layout for Seller Products
 */
const ProductGrid = ({ products, formatCurrency, formatDate, onSelectProduct }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                    formatCurrency={formatCurrency}
                    formatDate={formatDate}
                    onSelectProduct={onSelectProduct}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
