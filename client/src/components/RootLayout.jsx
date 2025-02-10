import { Outlet } from 'react-router-dom';
import Header from './common/header';
import Footer from './common/Footer';

export function RootLayout() {
    return (
      <>
      {/* Top menu goes here, before the outlet */}
        <Header />
        <Outlet />
        <Footer />
      </>
    );
  }