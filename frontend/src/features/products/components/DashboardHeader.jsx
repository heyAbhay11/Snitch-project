import React from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button';

/**
 * Top header component for the Seller Dashboard
 */
const DashboardHeader = () => {
    const navigate = useNavigate();

    return (
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 md:gap-6 border-b border-[#222222] pb-6">
            <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#94d4b0] bg-emerald-950/60 border border-emerald-800/40 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                        Seller Atelier
                    </span>
                    <span className="text-[11px] sm:text-xs text-[#8a938c] tracking-wider uppercase font-medium">
                        Catalog & Inventory Management
                    </span>
                </div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.08em] text-white mt-2">
                    SELLER DASHBOARD
                </h1>
                <p className="text-[#8a938c] text-xs sm:text-sm md:text-base mt-1">
                    Manage your created fashion items, review catalog metrics, and launch new collections.
                </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 pt-2 sm:pt-0">
                <Button
                    variant="primary"
                    size="md"
                    fullWidth={false}
                    onClick={() => navigate('/seller/create-product')}
                    icon={
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                    }
                    className="w-full! sm:w-auto!"
                >
                    Create New Product
                </Button>
            </div>
        </header>
    );
};

export default DashboardHeader;
