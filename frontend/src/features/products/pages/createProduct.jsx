import React, { useState, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router';
import { useProduct } from '../hook/useProduct';

const MAX_IMAGES = 7;

/* ─── Reusable style tokens ─────────────────────────────────────────── */
const INPUT =
    'w-full bg-[#121212] border border-[#2a2a2a] rounded-lg px-4 py-3.5 ' +
    'text-base text-[#e5e2e1] placeholder-[#4f5752] focus:ring-1 focus:ring-[#94d4b0] ' +
    'focus:border-[#94d4b0] transition-all duration-300 outline-none shadow-sm';

const LABEL =
    'block text-xs md:text-sm uppercase tracking-[0.12em] text-[#a0a8a2] font-semibold mb-2 ' +
    'group-focus-within:text-[#94d4b0] transition-colors';

/* ─── Image Panel — extracted so it renders identically on both breakpoints ─ */
function ImagePanel({ images, isDragging, onDropZoneClick, onDragOver, onDragLeave, onDrop, onRemove, fileInputRef, onFileChange }) {
    return (
        <div className="flex flex-col gap-6">
            {/* Section header */}
            <div className="flex flex-col gap-1">
                <span className="text-sm md:text-base uppercase tracking-[0.12em] text-[#e5e2e1] font-semibold">
                    Product Images
                </span>
                <p className="text-xs md:text-sm text-[#8a938c] tracking-wide">
                    Up to {MAX_IMAGES} images. First image becomes the cover.
                </p>
            </div>

            {/* Drop Zone */}
            <div
                role="button"
                tabIndex={0}
                aria-label="Upload product images"
                onClick={onDropZoneClick}
                onKeyDown={(e) => e.key === 'Enter' && onDropZoneClick()}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={[
                    'border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 select-none',
                    'py-10 px-6 transition-all duration-300 group',
                    isDragging
                        ? 'border-[#94d4b0] bg-emerald-900/15 cursor-copy'
                        : images.length >= MAX_IMAGES
                            ? 'border-[#2a2a2a] bg-[#101010] opacity-40 cursor-not-allowed'
                            : 'border-[#2a2a2a] bg-[#121212] hover:border-[#94d4b0] hover:bg-emerald-950/20 cursor-pointer',
                ].join(' ')}
            >
                {/* Upload icon */}
                <div className="w-12 h-12 rounded-full bg-[#1c1c1c] flex items-center justify-center group-hover:bg-[#94d4b0]/10 transition-colors">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24" height="24"
                        viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
                        className={`transition-colors duration-300 ${isDragging ? 'text-[#94d4b0]' : 'text-[#8a938c] group-hover:text-[#94d4b0]'}`}
                    >
                        <polyline points="16 16 12 12 8 16" />
                        <line x1="12" y1="12" x2="12" y2="21" />
                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                    </svg>
                </div>

                <div className="text-center">
                    <p className={`text-sm font-medium transition-colors duration-300 ${isDragging ? 'text-[#94d4b0]' : 'text-[#e5e2e1]'}`}>
                        {images.length >= MAX_IMAGES
                            ? 'Maximum 7 images reached'
                            : isDragging
                                ? 'Release to upload'
                                : 'Click to upload or drag & drop'}
                    </p>
                    <p className="text-xs text-[#8a938c] mt-1">PNG, JPG, WEBP up to 10MB</p>
                </div>

                {images.length > 0 && images.length < MAX_IMAGES && (
                    <span className="text-xs uppercase tracking-[0.15em] text-[#94d4b0] font-semibold bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-800/30">
                        {images.length} / {MAX_IMAGES} uploaded
                    </span>
                )}
            </div>

            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={onFileChange}
                aria-hidden="true"
            />

            {/* Thumbnail grid - 4 cols for clear visible preview */}
            <div className="grid grid-cols-4 gap-3">
                {/* Filled slots */}
                {images.map((img, index) => (
                    <div
                        key={img.preview}
                        className="relative aspect-square rounded-lg bg-[#181818] border border-[#2e2e2e] overflow-hidden group shadow-sm"
                    >
                        <img
                            src={img.preview}
                            alt={`Product image ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {/* Cover badge */}
                        {index === 0 && (
                            <span className="absolute bottom-0 left-0 right-0 text-center text-[10px] tracking-widest uppercase bg-[#94d4b0] text-[#003823] font-bold py-1">
                                Cover
                            </span>
                        )}
                        {/* Remove button */}
                        <button
                            type="button"
                            onClick={() => onRemove(index)}
                            aria-label={`Remove image ${index + 1}`}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-rose-600 shadow-md cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                ))}

                {/* Empty placeholder slots */}
                {Array.from({ length: MAX_IMAGES - images.length }).map((_, i) => (
                    <div
                        key={`empty-${i}`}
                        className="aspect-square rounded-lg bg-[#101010] border border-dashed border-[#262626] flex items-center justify-center text-[#555]"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                        </svg>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Main Page ──────────────────────────────────────────────────────── */
const CreateProduct = () => {
    const { handleCreateProduct } = useProduct();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priceAmount: '',
        priceCurrency: 'INR',
    });

    const [images, setImages] = useState([]); // { file, preview }[]

    /* ── Field change ── */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    /* ── Image helpers ── */
    const addImages = useCallback((files) => {
        const slots = MAX_IMAGES - images.length;
        if (slots <= 0) return;
        const incoming = Array.from(files).slice(0, slots).map(file => ({
            file,
            preview: URL.createObjectURL(file),
        }));
        setImages(prev => [...prev, ...incoming].slice(0, MAX_IMAGES));
    }, [images.length]);

    const removeImage = (index) => {
        setImages(prev => {
            URL.revokeObjectURL(prev[index].preview);
            return prev.filter((_, i) => i !== index);
        });
    };

    /* ── Drag & drop ── */
    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        addImages(e.dataTransfer.files);
    };
    const handleFileChange = (e) => { addImages(e.target.files); e.target.value = ''; };
    const openFilePicker = () => { if (images.length < MAX_IMAGES) fileInputRef.current?.click(); };

    /* ── Submit ── */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('priceAmount', formData.priceAmount);
            data.append('priceCurrency', formData.priceCurrency);
            images.forEach(({ file }) => data.append('images', file));
            await handleCreateProduct(data);
            images.forEach(({ preview }) => URL.revokeObjectURL(preview));
            navigate('/');
        } catch (err) {
            console.error('Product creation failed:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    /* ── Shared image panel props ── */
    const imagePanelProps = {
        images,
        isDragging,
        onDropZoneClick: openFilePicker,
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
        onRemove: removeImage,
        fileInputRef,
        onFileChange: handleFileChange,
    };

    return (
        <main className="min-h-screen bg-[#0a0a0a] text-[#e5e2e1] font-sans selection:bg-emerald-500/30 relative">

            {/* ── Ambient Glows ── */}
            <div className="fixed inset-0 pointer-events-none z-0"
                style={{ background: 'radial-gradient(circle at top right, rgba(148,212,176,0.08) 0%, transparent 50%)' }} />
            <div className="fixed inset-0 pointer-events-none z-0"
                style={{ background: 'radial-gradient(circle at bottom left, rgba(148,212,176,0.05) 0%, transparent 55%)' }} />

            {/* ── Outer wrapper ── */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-10 md:py-16">

                {/* ── Page header ── */}
                <header className="mb-10 flex flex-col gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-[#8a938c] hover:text-[#94d4b0] transition-colors duration-200 w-fit group"
                        aria-label="Go back"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                            className="transition-transform duration-200 group-hover:-translate-x-1">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                        <span className="text-xs uppercase tracking-[0.18em] font-semibold">Back to Atelier</span>
                    </Link>

                    <div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#e5e2e1] uppercase leading-tight">
                            Create New Listing
                        </h1>
                        <p className="mt-2 text-xs md:text-sm tracking-wider text-[#8a938c] uppercase font-medium">
                            Add your piece to the collective catalog.
                        </p>
                    </div>
                </header>

                {/* ── Form ── */}
                <form onSubmit={handleSubmit}>
                    <div className="lg:grid lg:grid-cols-[1fr_420px] lg:gap-14 xl:gap-18 items-start">

                        {/* ══ LEFT COL — text fields ══════════════════════════════ */}
                        <div className="flex flex-col gap-6">

                            {/* Title */}
                            <div className="relative group">
                                <label className={LABEL} htmlFor="title">Product Title</label>
                                <input
                                    id="title" name="title" type="text"
                                    value={formData.title} onChange={handleChange}
                                    placeholder="e.g. Oversized Heavyweight Cotton Hoodie" required
                                    className={INPUT}
                                />
                            </div>

                            {/* Description */}
                            <div className="relative group">
                                <label className={LABEL} htmlFor="description">Description</label>
                                <textarea
                                    id="description" name="description"
                                    rows={5}
                                    value={formData.description} onChange={handleChange}
                                    placeholder="Describe the silhouette, fabric weight, styling details, and fit..."
                                    required
                                    className={`${INPUT} resize-none leading-relaxed`}
                                />
                            </div>

                            {/* Price + Currency row */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="relative group">
                                    <label className={LABEL} htmlFor="priceAmount">Price</label>
                                    <input
                                        id="priceAmount" name="priceAmount"
                                        type="number" step="0.01" min="0"
                                        value={formData.priceAmount} onChange={handleChange}
                                        placeholder="0.00" required
                                        className={INPUT}
                                    />
                                </div>

                                <div className="relative group">
                                    <label className={LABEL} htmlFor="priceCurrency">Currency</label>
                                    <div className="relative">
                                        <select
                                            id="priceCurrency" name="priceCurrency"
                                            value={formData.priceCurrency} onChange={handleChange}
                                            className={`${INPUT} appearance-none cursor-pointer pr-10`}
                                        >
                                            <option value="INR" className="bg-[#181818]">INR (₹) — Indian Rupee</option>
                                            <option value="USD" className="bg-[#181818]">USD ($) — US Dollar</option>
                                            <option value="EUR" className="bg-[#181818]">EUR (€) — Euro</option>
                                            <option value="GBP" className="bg-[#181818]">GBP (£) — British Pound</option>
                                        </select>
                                        {/* Caret */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                                            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a938c] pointer-events-none">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* ── Images section (mobile / tablet only — below lg) ── */}
                            <div className="lg:hidden mt-4 pt-4 border-t border-[#222222]">
                                <ImagePanel {...imagePanelProps} />
                            </div>

                            {/* Submit */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    id="publish-listing-btn"
                                    disabled={isSubmitting}
                                    className="w-full cursor-pointer bg-gradient-to-r from-[#94d4b0] to-[#059669] text-[#002d1d] font-bold py-4 px-6 rounded-lg tracking-[0.2em] uppercase text-xs md:text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(148,212,176,0.3)] hover:brightness-110 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Publishing Listing...' : 'Publish Listing'}
                                </button>

                                <p className="mt-3 text-center text-xs text-[#8a938c] tracking-wide">
                                    All fields and at least one image are recommended before publishing.
                                </p>
                            </div>
                        </div>

                        {/* ══ RIGHT COL — image panel (desktop only) ══════════════ */}
                        <div className="hidden lg:block">
                            <div className="sticky top-12 bg-[#101010]/70 border border-[#222222] rounded-2xl p-6 backdrop-blur-sm">
                                <ImagePanel {...imagePanelProps} />
                            </div>
                        </div>

                    </div>
                </form>
            </div>
        </main>
    );
};

export default CreateProduct;
