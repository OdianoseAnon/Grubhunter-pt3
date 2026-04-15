import { ReactNode } from 'react';
import styles from './index.module.css';

interface Props {
  disabled?: boolean;
  children: ReactNode;
  variant?: 'blue' | 'outline' | 'default';
  clickHandler?: () => void;
}

export const Button = ({ disabled = false, children, variant = 'default', clickHandler }: Props) => {
  const renderContent = () => {
    if (disabled || !clickHandler) {
      return <span>{children}</span>;
    }
    return <span onClick={clickHandler}>{children}</span>;
  };

  const className = `${styles.root} ${styles[variant]} ${disabled ? styles.disabled : ''}`;

  return (
    <div className={className}>
      {renderContent()}
    </div>
  );
};