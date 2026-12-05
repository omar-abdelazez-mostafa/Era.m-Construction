import { Link, type LinkProps } from 'react-router-dom';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

type ButtonVariant = 'primary' | 'secondary-dark' | 'secondary-light' | 'ghost-dark' | 'ghost-light';
type ButtonSize = 'md' | 'lg' | 'sm';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type RouterLinkButtonProps = BaseProps &
  LinkProps & {
    as: 'link';
  };

type ExternalAnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'anchor';
  };

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalAnchorButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
  } = props;

  const classes = [
    'mc-btn',
    `mc-btn--${variant}`,
    `mc-btn--${size}`,
    fullWidth ? 'mc-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (props.as === 'link') {
    const { as: _as, variant: _v, size: _s, fullWidth: _fw, className: _c, children: _ch, ...rest } = props;
    return (
      <Link className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (props.as === 'anchor') {
    const { as: _as, variant: _v, size: _s, fullWidth: _fw, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, fullWidth: _fw, className: _c, children: _ch, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
