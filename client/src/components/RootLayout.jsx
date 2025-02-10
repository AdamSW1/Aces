import { Outlet } from 'react-router-dom';
import Header from 'src/components/common/header';
import Footer from 'src/components/common/Footer';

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