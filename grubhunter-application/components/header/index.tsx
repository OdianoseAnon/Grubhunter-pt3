import { Logo } from './logo';
import { AuthElement } from './auth-element';
import styles from './index.module.css';

export const Header = () => {
  return (
    <header className={styles.root}>
      <div className="layout-grid" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Logo />
        <AuthElement />
      </div>
    </header>
  );
};