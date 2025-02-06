import { Outlet } from 'react-router-dom';

export function RootLayout() {
    return (
      <>
      {/* Top menu goes here, before the outlet */}
        <div>menu</div>
        <Outlet />
      </>
    );
  }