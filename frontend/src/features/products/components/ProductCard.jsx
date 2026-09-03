import React, { useState } from 'react';
import Button from '../../../components/Button';

/**
 * Product Card component for Grid view
 */
const ProductCard = ({ product, formatCurrency, formatDate, onSelectProduct }) => {
    const images = product.images || [];
    const [activeIdx, setActiveIdx] = useState(0);
    const currentImage = images[activeIdx]?.url || '/images/banner.png';

    return (
        <article className="bg-[#121212] border border-[#2a2a2a] hover:border-[#94d4b0]/50 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-lg">
            <div>
                {/* Image Display & Thumbnail Selector */}
                <div className="relative aspect-4/3 sm:aspect-4/3 w-full bg-[#181818] overflow-hidden group/img">
                    <img
                        src={currentImage}
                        alt={product.title || 'Product'}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80';
                        }}
                    />

                    {/* Status Badge */}
                    <div className="absolute top-2.5 left-2.5 z-10">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold bg-emerald-950/80 text-[#94d4b0] border border-emerald-800/50 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#94d4b0] animate-pulse" />
                            Active Listing
                        </span>
                    </div>

                    {/* Image Count Badge */}
                    <div className="absolute top-2.5 right-2.5 z-10">
                        <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-mono tracking-wider font-medium bg-black/70 text-[#a0a8a2] border border-white/10 backdrop-blur-md">
                            {images.length} {images.length === 1 ? 'Image' : 'Images'}
                        </span>
                    </div>

                    {/* Thumbnail Selector (on hover/touch) */}
                    {images.length > 1 && (
                        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-1.5 bg-black/60 backdrop-blur-md p-1.5 rounded-lg border border-white/10 opacity-90 group-hover/img:opacity-100 transition-opacity">
                            {images.slice(0, 6).map((img, idx) => (
                                <button
                                    key={img._id || idx}
                                    onClick={() => setActiveIdx(idx)}
                                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded overflow-hidden border transition-all ${
                                        activeIdx === idx
                                            ? 'border-[#94d4b0] scale-110'
                                            : 'border-transparent opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                            {images.length > 6 && (
                                <span className="text-[9px] text-[#8a938c] font-mono ml-0.5">+{images.length - 6}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Details Section */}
                <div className="p-4 sm:p-5 space-y-2.5 sm:space-y-3">
                    <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base sm:text-lg font-bold text-white tracking-wide line-clamp-1 group-hover:text-[#94d4b0] transition-colors">
                            {product.title}
                        </h2>
                        <span className="text-sm sm:text-base font-extrabold text-[#94d4b0] font-mono whitespace-nowrap bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-800/30">
                            {formatCurrency(product.price?.amount, product.price?.currency)}
                        </span>
                    </div>

                    <p className="text-xs text-[#8a938c] line-clamp-2 leading-relaxed whitespace-pre-line">
                        {product.description || 'No description provided.'}
                    </p>
                </div>
            </div>

            {/* Footer Action */}
            <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-[#1c1c1c] flex items-center justify-between gap-2">
                <span className="text-[10px] sm:text-[11px] text-[#666e69] font-mono">
                    Added {formatDate(product.createdAt)}
                </span>

                <Button
                    variant="secondary"
                    size="sm"
                    fullWidth={false}
                    onClick={() => onSelectProduct(product)}
                    className="px-2.5! py-1! text-[11px]!"
                >
                    Quick View
                </Button>
            </div>
        </article>
    );
};

export default ProductCard;
