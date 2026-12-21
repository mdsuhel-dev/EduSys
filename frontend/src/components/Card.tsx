import React from 'react';
// import './tokens.css'; // Adjust path to match your project
// import './Card.css';

export type CardColor = 'white' | 'primary' | 'blue' | 'green' | 'red' | 'yellow' | 'dark';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';
export type CardShape = 'rounded' | 'pill' | 'square';
export type CardTag = 'div' | 'section' | 'article' | 'nav' | 'aside' | 'header' | 'footer';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: CardTag;
  color?: CardColor;
  padding?: CardPadding;
  shape?: CardShape;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  direction?: 'column' | 'row';
  hoverable?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
}

export function Card({
  as: Component = 'div',
  children,
  color = 'white',
  padding = 'md',
  shape = 'rounded',
  header,
  footer,
  direction = 'column',
  hoverable = false,
  fullWidth = false,
  fullHeight = false,
  className = '',
  ...props
}: CardProps) {
  const classes = [
    'card',
    `card--${color}`,
    `card--pad-${padding}`,
    `card--${shape}`,
    direction === 'row' ? 'card--row' : '',
    hoverable ? 'card--hoverable' : '',
    fullWidth ? 'card--full-width' : '',
    fullHeight ? 'card--full-height' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {header && <div className="card__header">{header}</div>}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </Component>
  );
}
