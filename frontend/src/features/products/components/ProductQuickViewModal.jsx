import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button';

/**
 * Quick View modal dialog for inspecting product details and media
 */
const ProductQuickViewModal = ({ product, onClose, formatCurrency, formatDate }) => {
    const navigate = useNavigate();
    const images = product?.images || [];
    const [activeImageIdx, setActiveImageIdx] = useState(0);

    if (!product) return null;

    const currentImg = images[activeImageIdx]?.url || '/images/banner.png';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#121212] border border-[#2a2a2a] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 md:p-8 relative shadow-2xl space-y-5 sm:space-y-6">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#8a938c] hover:text-white p-2 rounded-lg bg-[#1c1c1c] border border-[#2a2a2a] transition-colors z-10"
                    title="Close modal"
                >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex items-center gap-2 sm:gap-3 pr-10">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#94d4b0] bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/40">
                        Product Details
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#8a938c] font-mono truncate">ID: {product._id}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Image Carousel / Gallery */}
                    <div className="space-y-3">
                        <div className="aspect-3/4 rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#181818]">
                            <img
                                src={currentImg}
                                alt={product.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {images.length > 1 && (
                            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                                {images.map((img, idx) => (
                                    <button
                                        key={img._id || idx}
                                        onClick={() => setActiveImageIdx(idx)}
                                        className={`aspect-square rounded-lg border overflow-hidden transition-all ${
                                            activeImageIdx === idx ? 'border-[#94d4b0] ring-1 ring-[#94d4b0]' : 'border-[#2a2a2a] opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Metadata & Actions */}
                    <div className="flex flex-col justify-between space-y-4">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide">{product.title}</h2>
                            <div className="mt-2 text-xl sm:text-2xl font-extrabold text-[#94d4b0] font-mono">
                                {formatCurrency(product.price?.amount, product.price?.currency)}
                            </div>

                            <div className="my-3 sm:my-4 border-t border-[#222222]" />

                            <div className="space-y-3">
                                <div>
                                    <span className="text-[10px] sm:text-xs font-mono uppercase text-[#a0a8a2] block mb-1">Description</span>
                                    <p className="text-xs sm:text-sm text-[#e5e2e1] leading-relaxed whitespace-pre-line bg-[#181818] p-3 sm:p-3.5 rounded-lg border border-[#2a2a2a] max-h-40 overflow-y-auto">
                                        {product.description || 'No description available.'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1 text-xs">
                                    <div className="bg-[#181818] p-2.5 sm:p-3 rounded-lg border border-[#2a2a2a]">
                                        <span className="text-[9px] sm:text-[10px] font-mono uppercase text-[#8a938c] block">Seller ID</span>
                                        <span className="font-mono text-[#e5e2e1] truncate block text-[11px] sm:text-xs">{product.seller || 'N/A'}</span>
                                    </div>
                                    <div className="bg-[#181818] p-2.5 sm:p-3 rounded-lg border border-[#2a2a2a]">
                                        <span className="text-[9px] sm:text-[10px] font-mono uppercase text-[#8a938c] block">Created Date</span>
                                        <span className="font-mono text-[#e5e2e1] text-[11px] sm:text-xs">{formatDate(product.createdAt)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-3 flex flex-col sm:flex-row items-center gap-2.5">
                            <Button variant="secondary" size="sm" onClick={onClose} className="w-full! sm:w-auto!">
                                Close Preview
                            </Button>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => {
                                    onClose();
                                    navigate('/seller/create-product');
                                }}
                                className="w-full! sm:w-auto!"
                            >
                                Edit Product
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductQuickViewModal;
