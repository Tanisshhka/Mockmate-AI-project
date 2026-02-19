import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = true,
    glass = true,
    padding = 'p-6'
}) => {
    const baseClasses = 'rounded-xl transition-smooth';
    const glassClasses = glass ? 'glass' : 'bg-white dark:bg-slate-800 shadow-lg';
    const hoverClasses = hover ? 'card-hover cursor-pointer' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`${baseClasses} ${glassClasses} ${hoverClasses} ${padding} ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
