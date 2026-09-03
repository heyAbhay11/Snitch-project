import React from 'react';

/**
 * Filter and Search Controls bar for Dashboard
 */
const DashboardControls = ({
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
}) => {
    return (
        <div className="bg-[#121212] border border-[#2a2a2a] rounded-xl p-3.5 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
            {/* Search Field */}
            <div className="relative flex-1">
                <svg
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a938c]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    placeholder="Search products by title or details..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg pl-10 pr-8 py-2 sm:py-2.5 text-xs sm:text-sm text-[#e5e2e1] placeholder-[#5a625d] focus:outline-none focus:border-[#94d4b0] transition-colors"
                />
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8a938c] hover:text-white"
                        title="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                {/* Sort Selector */}
                <div className="flex items-center gap-2">
                    <label htmlFor="sortBy" className="text-[11px] sm:text-xs font-mono uppercase text-[#a0a8a2] whitespace-nowrap">
                        Sort By:
                    </label>
                    <select
                        id="sortBy"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-[#181818] border border-[#2a2a2a] rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm text-[#e5e2e1] focus:outline-none focus:border-[#94d4b0] cursor-pointer"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="title">Title (A-Z)</option>
                    </select>
                </div>

                {/* View Mode Switcher */}
                <div className="flex items-center bg-[#181818] border border-[#2a2a2a] rounded-lg p-1">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-1.5 rounded-md text-xs transition-colors ${
                            viewMode === 'grid' ? 'bg-[#94d4b0] text-[#002d1d]' : 'text-[#8a938c] hover:text-white'
                        }`}
                        title="Grid View"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-1.5 rounded-md text-xs transition-colors ${
                            viewMode === 'table' ? 'bg-[#94d4b0] text-[#002d1d]' : 'text-[#8a938c] hover:text-white'
                        }`}
                        title="Table View"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardControls;
