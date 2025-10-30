import { ReactNode } from 'react';

export interface CardProps {
  title: string;
  imageSrc: string;
  location?: string;
  pricePerNight?: number;
  rating?: number;
  onClick?: () => void;
}

export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}
