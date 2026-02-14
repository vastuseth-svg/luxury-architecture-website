import { ButtonHTMLAttributes } from 'react';

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function AnimatedButton({ children, className = '', ...props }: AnimatedButtonProps) {
  return (
    <button 
      className={`animated-btn ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
