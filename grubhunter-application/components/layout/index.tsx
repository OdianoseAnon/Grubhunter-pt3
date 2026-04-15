import { ReactNode } from 'react';
import { Header } from '../header';

interface Props {
  children: ReactNode;
}

export const Layout = ({ children }: Props) => {
  return (
    <>
      <Header />
      <main className="layout-grid">
        {children}
      </main>
    </>
  );
};