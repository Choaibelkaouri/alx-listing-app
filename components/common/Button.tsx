import { ButtonHTMLAttributes } from 'react';
import { ButtonProps } from '../../interfaces';

const base =
  'inline-flex items-center justify-center rounded-2xl border text-sm font-medium transition focus:outline-none focus-visible:ring disabled:opacity-60 disabled:cursor-not-allowed';

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-gray-900 text-white border-gray-900 hover:bg-gray-800 focus-visible:ring-gray-300',
  secondary:
    'bg-white text-gray-900 border-gray-200 hover:bg-gray-50 focus-visible:ring-gray-300',
  ghost:
    'bg-transparent text-gray-900 border-transparent hover:bg-gray-100 focus-visible:ring-gray-300',
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-9 px-3',
  md: 'h-10 px-4',
  lg: 'h-11 px-5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
