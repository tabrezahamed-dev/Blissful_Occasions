import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  to?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  to,
  fullWidth = false,
}) => {
  const baseStyles = 'font-medium rounded-full transition-all duration-300 flex items-center justify-center';
  
  const sizeStyles = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-2.5',
    lg: 'text-lg px-8 py-3',
  };
  
  const variantStyles = {
    primary: 'bg-gold-400 text-white hover:bg-gold-500 hover:scale-105 hover:shadow-lg',
    secondary: 'bg-blush-400 text-white hover:bg-blush-500 hover:scale-105 hover:shadow-lg',
    outline: 'bg-transparent border-2 border-gold-400 text-gold-500 hover:bg-gold-50 hover:scale-105',
  };
  
  const widthStyle = fullWidth ? 'w-full' : '';
  
  const buttonStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`;
  
  if (to) {
    return (
      <Link
        to={to}
        className={buttonStyles}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }
  
  return (
    <button
      type={type}
      className={buttonStyles}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;