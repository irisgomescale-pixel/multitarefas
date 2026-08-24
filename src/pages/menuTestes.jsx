import react from 'react';
import { Outlet, Link } from 'react-router-dom';

function MenuTestes() {
  return (
    <div>
      <nav>
        <Link to="teste1" className="btn btn-info">
          teste 1
        </Link>
        <Link to="teste2" className="btn btn-info">
          teste 2
        </Link>
        <Link to="teste3" className="btn btn-info">
          teste 3
        </Link>
        <Link to="teste4" className="btn btn-info">
          teste 4
        </Link>
        <Link to="teste5" className="btn btn-info">
          teste 5
        </Link>
        <Link to="teste6" className="btn btn-info">
          teste 6
        </Link>
      </nav>
      <div>
        <Outlet/>
      </div>
    </div>
  );
}

export default MenuTestes;
