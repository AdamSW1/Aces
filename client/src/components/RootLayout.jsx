import { Outlet } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';

/**
 * The root layout component that includes the header, footer, and renders child routes
 *
 * This will make every page in our site include a header and a footer
 *
 * @component
 * @returns {React.JSX.Element} The root layout containing the header, child route content, and footer
 */
export function RootLayout() {
    return (
      <>
        <Header />
        <Outlet />
        <Footer />
      </>
    );
  }