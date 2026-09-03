import React from 'react';

/**
 * Metric Card Component
 */
const MetricCard = ({ label, value, subtext, icon, isHighlight = false }) => (
    <div className="bg-[#121212] border border-[#2a2a2a] rounded-xl p-4 sm:p-5 md:p-6 flex flex-col justify-between hover:border-[#94d4b0]/40 transition-all duration-300 group">
        <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.12em] text-[#a0a8a2] line-clamp-1">{label}</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1c1c1c] flex items-center justify-center text-[#94d4b0] group-hover:bg-[#94d4b0]/10 transition-colors shrink-0">
                {icon}
            </div>
        </div>
        <div className="mt-3 sm:mt-4">
            <span className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight block ${isHighlight ? 'text-[#94d4b0]' : 'text-white'}`}>
                {value}
            </span>
            <span className="text-[11px] sm:text-xs text-[#8a938c] block mt-1 line-clamp-1">{subtext}</span>
        </div>
    </div>
);

/**
 * Overview component rendering 4 key metric cards
 */
const MetricsOverview = ({ metrics, formatCurrency }) => {
    return (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            <MetricCard
                label="Total Products"
                value={metrics.totalProducts}
                subtext="Active items in catalog"
                icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                }
            />

            <MetricCard
                label="Catalog Value"
                value={formatCurrency(metrics.totalValue)}
                subtext="Combined retail value"
                isHighlight={true}
                icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                }
            />

            <MetricCard
                label="Avg. Listing Price"
                value={formatCurrency(metrics.avgPrice)}
                subtext="Per product average"
                icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                }
            />

            <MetricCard
                label="Uploaded Media"
                value={metrics.totalImages}
                subtext="High-res photography files"
                icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                }
            />
        </section>
    );
};

export default MetricsOverview;
