import { Outlet } from 'react-router-dom';

function LayoutInstitucional() {
  return (
    <div className="portal-institucional">
      {/* Aquí se integrarán <NavbarPublica /> y <Footer /> en feature/componentes-ui */}
      <main className="flex-grow-1">
        <Outlet />
      </main>
    </div>
  );
}

export default LayoutInstitucional;
