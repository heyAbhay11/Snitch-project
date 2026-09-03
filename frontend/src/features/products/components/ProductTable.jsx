import React from 'react';
import Button from '../../../components/Button';

/**
 * Table View layout for Seller Products with horizontal scrolling for smaller screens
 */
const ProductTable = ({ products, formatCurrency, formatDate, onSelectProduct }) => {
    return (
        <div className="bg-[#121212] border border-[#2a2a2a] rounded-xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto min-w-full">
                <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#181818] border-b border-[#2a2a2a] text-[#a0a8a2] font-mono uppercase tracking-wider text-[10px] sm:text-[11px]">
                        <tr>
                            <th className="py-3.5 px-4 sm:px-6 min-w-55">Product</th>
                            <th className="py-3.5 px-4 sm:px-6 min-w-25">Price</th>
                            <th className="py-3.5 px-4 sm:px-6 min-w-22.5">Media</th>
                            <th className="py-3.5 px-4 sm:px-6 min-w-25">Status</th>
                            <th className="py-3.5 px-4 sm:px-6 min-w-30">Created Date</th>
                            <th className="py-3.5 px-4 sm:px-6 text-right min-w-27.5">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1c1c1c]">
                        {products.map((product) => {
                            const firstImage = product.images?.[0]?.url || '/images/banner.png';
                            return (
                                <tr key={product._id} className="hover:bg-[#161616] transition-colors group">
                                    <td className="py-3.5 px-4 sm:px-6">
                                        <div className="flex items-center gap-3 sm:gap-4">
                                            <img
                                                src={firstImage}
                                                alt={product.title}
                                                className="w-10 h-12 sm:w-12 sm:h-14 object-cover object-top rounded border border-[#2a2a2a] shrink-0"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80';
                                                }}
                                            />
                                            <div>
                                                <h3 className="font-bold text-white group-hover:text-[#94d4b0] transition-colors line-clamp-1">
                                                    {product.title}
                                                </h3>
                                                <p className="text-[11px] sm:text-xs text-[#8a938c] line-clamp-1 max-w-xs mt-0.5">
                                                    {product.description}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5 px-4 sm:px-6 font-mono font-bold text-[#94d4b0]">
                                        {formatCurrency(product.price?.amount, product.price?.currency)}
                                    </td>
                                    <td className="py-3.5 px-4 sm:px-6 font-mono text-[#a0a8a2] text-xs">
                                        {product.images?.length || 0} files
                                    </td>
                                    <td className="py-3.5 px-4 sm:px-6">
                                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold bg-emerald-950/80 text-[#94d4b0] border border-emerald-800/50">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#94d4b0]" />
                                            Active
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-4 sm:px-6 text-[#8a938c] font-mono text-xs">
                                        {formatDate(product.createdAt)}
                                    </td>
                                    <td className="py-3.5 px-4 sm:px-6 text-right">
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            fullWidth={false}
                                            onClick={() => onSelectProduct(product)}
                                            className="px-2.5! py-1! text-[11px]!"
                                        >
                                            View Details
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductTable;
