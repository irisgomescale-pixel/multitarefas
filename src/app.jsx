//bibliotecas
import React from 'react';
import { BrowserRouter, Router, Route, Routes } from 'react-router-dom';

//menus
import MenuTest from './pages/menuTestes.jsx';
import MenuGeral from './pages/menuGeral.jsx';

//pag
import Helloword from './pages/helloword.jsx';
import Projeto from './pages/Projeto.jsx';
import Header from './pages/header.jsx';
import Teste1 from './pages/teste1.jsx';
import Teste2 from './pages/Teste2.jsx';
import Teste3 from './pages/Teste3.jsx';
import Teste4 from './pages/Teste4.jsx';
import Teste5 from './pages/Teste5.jsx';
import Teste6 from './pages/Teste6.jsx';
import Footer from './pages/footer.jsx';
import Padrao from './pages/Padrao.jsx';
import Erro from './pages/Erro.jsx';

//desafios
import Desafio1 from './pages/desafio1.jsx';
import MenuDesafios from './pages/menudesafios.jsx';
import Desafio2 from './pages/desafio2.jsx';
import Desafio3 from './pages/desafio3.jsx';
import Desafio4 from './pages/desafio4.jsx';
import Desafio5 from './pages/desafio5.jsx';
import Desafio6 from './pages/desafio6.jsx';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <hr />
        <MenuGeral />
        <Routes>
          <Route path="/" element={<Padrao />} />
          <Route path="helloword" element={<Helloword />} />
          <Route path="Projeto" element={<Projeto />} />
          <Route path="menutestes" element={<MenuTest />}>
            <Route path="teste1" element={<Teste1 />} />
            <Route path="teste2" element={<Teste2 />} />
            <Route path="teste3" element={<Teste3 />} />
            <Route path="teste4" element={<Teste4 />} />
            <Route path="teste5" element={<Teste5 />} />
            <Route path="teste6" element={<Teste6 />} />
          </Route>
          <Route path="menudesafios" element={<MenuDesafios/>}>
            <Route path="desafio1" element={<Desafio1/>} />
            <Route path="desafio2" element={<Desafio2/>} />
            <Route path="desafio3" element={<Desafio3/>} />
            <Route path="desafio4" element={<Desafio4/>} />
            <Route path="desafio5" element={<Desafio5/>} />
            <Route path="desafio6" element={<Desafio6/>} />
          </Route>

          <Route path="*" element={<Erro />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
