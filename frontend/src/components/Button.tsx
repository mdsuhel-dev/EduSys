import React from 'react';

// import "../styles/btncolor.css"
// import '../styles/components/button.css'

export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'blue' 
  | 'green' 
  | 'red' 
  | 'yellow' 
  | 'outline' 
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonShape = 'rounded' | 'pill' | 'square';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  leftIcon,
  rightIcon,
  isLoading = false,
  loadingText,
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  const isIconOnly = !children && Boolean(leftIcon || rightIcon);
  const isDisabled = disabled || isLoading;

  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    `btn--${shape}`,
    isIconOnly ? 'btn--icon-only' : '',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="btn__spinner" aria-hidden="true" />
          {loadingText && <span>{loadingText}</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="btn__icon">{leftIcon}</span>}
          {children && <span>{children}</span>}
          {rightIcon && <span className="btn__icon">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
