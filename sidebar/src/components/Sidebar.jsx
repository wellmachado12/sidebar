import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="sidebar">
      <nav className="navigation">
        <ul>
          <li>
            <Link to="/" className={pathname === '/' ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/sobre" className={pathname === '/sobre' ? 'active' : ''}>
              Sobre
            </Link>
          </li>
          <li>
            <Link to="/contato" className={pathname === '/contato' ? 'active' : ''}>
              Contato
            </Link>
          </li>
          <li>
            <Link to="/configuracoes" className={pathname === '/configuracoes' ? 'active' : ''}>
              Configurações
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;