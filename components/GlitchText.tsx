import React from 'react';

interface GlitchTextProps {
    text: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl';
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = '', size = 'xl', as = 'span' }) => {
    const Tag = as;
    const sizeClasses = {
        'sm': 'text-sm',
        'md': 'text-base',
        'lg': 'text-lg',
        'xl': 'text-xl',
        '2xl': 'text-2xl',
        '4xl': 'text-4xl',
        '6xl': 'text-6xl',
    };

    return (
        <div className={`glitch-wrapper inline-block ${className}`}>
             <Tag className={`glitch-text font-orbitron font-bold uppercase tracking-widest text-white ${sizeClasses[size]}`} data-text={text}>
                {text}
            </Tag>
        </div>
    );
};

export default GlitchText;