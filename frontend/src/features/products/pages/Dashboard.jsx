import React, { useEffect, useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useProduct } from '../hook/useProduct';

import DashboardHeader from '../components/DashboardHeader';
import MetricsOverview from '../components/MetricsOverview';
import DashboardControls from '../components/DashboardControls';
import ProductGrid from '../components/ProductGrid';
import ProductTable from '../components/ProductTable';
import ProductQuickViewModal from '../components/ProductQuickViewModal';
import DashboardEmptyState from '../components/DashboardEmptyState';
import DashboardSkeleton from '../components/DashboardSkeleton';

/**
 * Main Seller Dashboard Page
 * Renders seller metrics, controls, product grid/table views, and quick view modal
 */
const Dashboard = () => {
    const { handleGetSellerProducts } = useProduct();
    const sellerProducts = useSelector((state) => state.product.SellerProducts) || [];

    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'price-low' | 'price-high' | 'title'
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
    const [selectedProduct, setSelectedProduct] = useState(null); // For Quick View Modal

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                await handleGetSellerProducts();
            } catch (error) {
                console.error('Failed to load seller products:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Filter and Sort Products
    const filteredProducts = useMemo(() => {
        return sellerProducts
            .filter((product) => {
                if (!searchQuery.trim()) return true;
                const query = searchQuery.toLowerCase();
                const titleMatch = product.title?.toLowerCase().includes(query);
                const descMatch = product.description?.toLowerCase().includes(query);
                return titleMatch || descMatch;
            })
            .sort((a, b) => {
                if (sortBy === 'newest') {
                    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
                }
                if (sortBy === 'oldest') {
                    return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
                }
                if (sortBy === 'price-low') {
                    return (a.price?.amount || 0) - (b.price?.amount || 0);
                }
                if (sortBy === 'price-high') {
                    return (b.price?.amount || 0) - (a.price?.amount || 0);
                }
                if (sortBy === 'title') {
                    return (a.title || '').localeCompare(b.title || '');
                }
                return 0;
            });
    }, [sellerProducts, searchQuery, sortBy]);

    // Metrics calculations
    const metrics = useMemo(() => {
        const totalProducts = sellerProducts.length;
        const totalValue = sellerProducts.reduce((sum, p) => sum + (p.price?.amount || 0), 0);
        const avgPrice = totalProducts > 0 ? Math.round(totalValue / totalProducts) : 0;
        const totalImages = sellerProducts.reduce((sum, p) => sum + (p.images?.length || 0), 0);

        return {
            totalProducts,
            totalValue,
            avgPrice,
            totalImages,
        };
    }, [sellerProducts]);

    const formatCurrency = (amount, currency = 'INR') => {
        const symbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency;
        return `${symbol}${Number(amount || 0).toLocaleString('en-IN')}`;
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <main className="min-h-screen bg-[#0a0a0a] text-[#e5e2e1] font-sans selection:bg-[#94d4b0]/30 relative pb-20">
            {/* Background Glow Accents */}
            <div className="absolute top-0 right-1/4 w-87.5 sm:w-125 h-87.5 sm:h-125 bg-emerald-900/10 blur-[120px] sm:blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-75 sm:w-100 h-75 sm:h-100 bg-emerald-950/15 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 md:pt-12 relative z-10 space-y-6 sm:space-y-8">
                {/* 1. Header Section */}
                <DashboardHeader />

                {/* 2. Metrics Overview Bar */}
                <MetricsOverview metrics={metrics} formatCurrency={formatCurrency} />

                {/* 3. Controls & Filter Bar */}
                <DashboardControls
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                />

                {/* 4. Products Display Area */}
                {isLoading ? (
                    <DashboardSkeleton />
                ) : filteredProducts.length === 0 ? (
                    <DashboardEmptyState searchQuery={searchQuery} onClearSearch={() => setSearchQuery('')} />
                ) : viewMode === 'grid' ? (
                    <ProductGrid
                        products={filteredProducts}
                        formatCurrency={formatCurrency}
                        formatDate={formatDate}
                        onSelectProduct={(product) => setSelectedProduct(product)}
                    />
                ) : (
                    <ProductTable
                        products={filteredProducts}
                        formatCurrency={formatCurrency}
                        formatDate={formatDate}
                        onSelectProduct={(product) => setSelectedProduct(product)}
                    />
                )}
            </div>

            {/* 5. Quick View Modal */}
            <ProductQuickViewModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
                formatCurrency={formatCurrency}
                formatDate={formatDate}
            />
        </main>
    );
};

export default Dashboard;
