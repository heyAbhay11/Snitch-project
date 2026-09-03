import React from 'react';

/**
 * Reusable Button Component for Snitch Atelier UI
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button label or nested elements
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - Button HTML type
 * @param {'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'} [props.variant='primary'] - Visual style variant
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Button size
 * @param {boolean} [props.fullWidth=true] - Whether button takes full width of container
 * @param {boolean} [props.isLoading=false] - Show loading state with spinner
 * @param {boolean} [props.disabled=false] - Disable interactions
 * @param {React.ReactNode} [props.icon] - Optional icon element
 * @param {Function} [props.onClick] - Click handler
 * @param {string} [props.className=''] - Additional custom CSS classes
 */
const Button = ({
    children,
    type = 'button',
    variant = 'primary',
    size = 'md',
    fullWidth = true,
    isLoading = false,
    disabled = false,
    icon,
    onClick,
    className = '',
    ...props
}) => {
    // Base styles
    const baseStyles = 'inline-flex items-center justify-center font-bold tracking-[0.2em] uppercase rounded-lg transition-all duration-300 outline-none select-none cursor-pointer active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

    // Variant styles
    const variants = {
        primary: 'bg-gradient-to-r from-[#94d4b0] to-[#059669] text-[#002d1d] hover:shadow-[0_0_25px_rgba(148,212,176,0.35)] hover:brightness-110 border border-transparent',
        secondary: 'bg-[#161616] text-[#e5e2e1] border border-[#2a2a2a] hover:border-[#94d4b0] hover:text-[#94d4b0] hover:bg-[#1a1a1a]',
        outline: 'bg-transparent text-[#94d4b0] border border-[#94d4b0]/40 hover:border-[#94d4b0] hover:bg-[#94d4b0]/10',
        danger: 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-500/60',
        ghost: 'bg-transparent text-[#a0a8a2] hover:text-white hover:bg-[#1a1a1a]',
    };

    // Size styles
    const sizes = {
        sm: 'py-2 px-4 text-[11px] gap-1.5',
        md: 'py-3.5 px-6 text-xs md:text-sm gap-2',
        lg: 'py-4 px-8 text-sm md:text-base gap-2.5',
    };

    const widthStyle = fullWidth ? 'w-full' : 'w-auto';

    return (
        <button
            type={type}
            disabled={disabled || isLoading}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${widthStyle} ${className}`}
            {...props}
        >
            {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Loading...</span>
                </>
            ) : (
                <>
                    {icon && <span className="shrink-0">{icon}</span>}
                    <span>{children}</span>
                </>
            )}
        </button>
    );
};

export default Button;
