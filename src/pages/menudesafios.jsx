import react from 'react';
import { Outlet, Link } from 'react-router-dom';

function MenuDesafios() {
  return (
    <div>
      <nav>
        <Link to="desafio1" className="btn btn-info">
        Pagina Aleatória 
        </Link>
        <Link to="desafio2" className="btn btn-info">
        Perfil com foto
        </Link>
        <Link to="desafio3" className="btn btn-info">
        Criador de Artigos
        </Link>
        <Link to="desafio4" className="btn btn-info">
        Calculadoras
        </Link>
        <Link to="desafio5" className="btn btn-info">
        Cliker bolo
        </Link>
        <Link to="desafio6" className="btn btn-info">
       APP de API
        </Link>
      </nav>
      <div>
        <Outlet/>
      </div>
    </div>
  );
}

export default MenuDesafios;