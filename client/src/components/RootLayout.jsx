import { Outlet } from 'react-router-dom';
import Header from './common/header';

export function RootLayout() {
    return (
      <>
      {/* Top menu goes here, before the outlet */}
        <Header />
        <div>menu</div>
        <Outlet />
      </>
    );
  }