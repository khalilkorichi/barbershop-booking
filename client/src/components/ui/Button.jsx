import React from 'react';

const variants = {
  primary: 'btn-primary',
  secondary: 'bg-bg-card hover:bg-bg-card-hover text-text-primary border border-border',
  ghost: 'bg-transparent hover:bg-white/5 text-text-secondary',
  danger: 'bg-danger/10 hover:bg-danger/20 text-danger border border-danger/20',
  outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-bg-dark',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] font-[Cairo]';

  return (
    <button
      type={type}
      className={`${baseClasses} ${variant === 'primary' ? variants.primary : variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {icon && !loading && <span>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
