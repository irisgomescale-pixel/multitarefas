import react from 'react';
import { Outlet, Link } from 'react-router-dom';

function MenuGeral() {
  return (
    <div>
      <nav>
        <Link to="helloword" className="btn btn-warning">
          Hello Word
        </Link>
        <Link to="menutestes" className="btn btn-info">
          testes
        </Link>
        <Link to="menudesafios" className="btn btn-info">
          Desafios
        </Link>
        <Link to="Projeto" className="btn btn-info">
          Projeto TCC
        </Link>
        <Link to="/" className="btn btn-info">
          *
        </Link>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default MenuGeral;
