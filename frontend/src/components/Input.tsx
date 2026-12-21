import React, { useId, useState } from 'react';
// import './tokens.css'; // Adjust path to match your project structure
// import './Input.css';

export type InputStatus = 'default' | 'green' | 'red' | 'yellow';
export type InputSize = 'sm' | 'md' | 'lg';
export type InputShape = 'rounded' | 'pill' | 'square';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  status?: InputStatus;
  size?: InputSize;
  shape?: InputShape;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Input({
  label,
  helperText,
  errorMessage,
  status = 'default',
  size = 'md',
  shape = 'rounded',
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled = false,
  required = false,
  type = 'text',
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;
  const activeStatus: InputStatus = errorMessage ? 'red' : status;
  const displayMessage = errorMessage || helperText;

  const containerClasses = [
    'input-container',
    `input-container--${size}`,
    `input-container--${shape}`,
    activeStatus !== 'default' ? `input-container--${activeStatus}` : '',
    disabled ? 'input-container--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`input-wrapper ${fullWidth ? 'input-wrapper--full' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}

      <div className={containerClasses}>
        {leftIcon && <span className="input-icon">{leftIcon}</span>}

        <input
          id={inputId}
          type={resolvedType}
          className="input-field"
          disabled={disabled}
          required={required}
          aria-invalid={activeStatus === 'red'}
          {...props}
        />

        {isPassword && !disabled && (
          <button
            type="button"
            className="input-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        )}

        {!isPassword && rightIcon && <span className="input-icon">{rightIcon}</span>}
      </div>

      {displayMessage && (
        <span className={`input-message input-message--${activeStatus}`}>
          {displayMessage}
        </span>
      )}
    </div>
  );
}
