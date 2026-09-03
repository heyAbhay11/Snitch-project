import React from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button';

/**
 * Empty state component for 0 search results or 0 products created
 */
const DashboardEmptyState = ({ searchQuery, onClearSearch }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#121212] border border-[#2a2a2a] rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-90">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#1c1c1c] border border-[#2a2a2a] flex items-center justify-center text-[#94d4b0] mb-4">
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            </div>

            <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-white mb-2">
                {searchQuery ? 'No matching products found' : 'No Products Created Yet'}
            </h3>

            <p className="text-[#8a938c] text-xs sm:text-sm max-w-md mb-6 leading-relaxed">
                {searchQuery
                    ? `No items in your seller catalog match "${searchQuery}". Try clearing your search prompt.`
                    : 'Begin building your atelier catalog by listing your luxury fashion designs.'}
            </p>

            {searchQuery ? (
                <Button variant="secondary" fullWidth={false} size="sm" onClick={onClearSearch}>
                    Clear Search Filter
                </Button>
            ) : (
                <Button variant="primary" fullWidth={false} onClick={() => navigate('/seller/create-product')}>
                    + Create First Product
                </Button>
            )}
        </div>
    );
};

export default DashboardEmptyState;
