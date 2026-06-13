import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = () => (
  <div className="app-shell">
    <Sidebar />
    <main className="main">
      <Header />
      <section className="content">
        <Outlet />
      </section>
    </main>
  </div>
);

export default Layout;
