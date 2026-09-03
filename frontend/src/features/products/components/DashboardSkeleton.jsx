import React from 'react';

/**
 * Skeleton loading animation for product grid
 */
const DashboardSkeleton = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-[#121212] border border-[#2a2a2a] rounded-xl h-80 sm:h-96 p-4 flex flex-col justify-between">
                    <div className="bg-[#1c1c1c] h-44 sm:h-52 rounded-lg w-full mb-3" />
                    <div className="space-y-2.5">
                        <div className="bg-[#1c1c1c] h-5 rounded w-3/4" />
                        <div className="bg-[#1c1c1c] h-4 rounded w-1/2" />
                        <div className="bg-[#1c1c1c] h-10 rounded w-full mt-2" />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardSkeleton;
