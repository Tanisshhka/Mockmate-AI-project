import React from 'react';

const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
    const skeletons = {
        card: (
            <div className="glass rounded-xl p-6 space-y-4">
                <div className="skeleton h-6 w-3/4 rounded"></div>
                <div className="skeleton h-4 w-full rounded"></div>
                <div className="skeleton h-4 w-5/6 rounded"></div>
                <div className="skeleton h-10 w-1/3 rounded-lg mt-4"></div>
            </div>
        ),
        line: (
            <div className="skeleton h-4 w-full rounded"></div>
        ),
        circle: (
            <div className="skeleton h-12 w-12 rounded-full"></div>
        ),
        text: (
            <div className="space-y-2">
                <div className="skeleton h-4 w-full rounded"></div>
                <div className="skeleton h-4 w-5/6 rounded"></div>
                <div className="skeleton h-4 w-4/6 rounded"></div>
            </div>
        ),
    };

    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, index) => (
                <div key={index}>
                    {skeletons[type]}
                </div>
            ))}
        </div>
    );
};

export default LoadingSkeleton;
