import React from 'react';

function Teste2() {
  const teste = () =>{
    alert('teste funcionando');
  }
  const teste2 =(texto) => alert(texto);
  const teste3 =() =>{
    const texto = document.getElementById('texto');
    texto.textContent = 'teste2';
    alert('TA VENDO PROFESSOR EU SEI');
  } 
 return (
    <div>
     <h2>teste2</h2>
     <button onClick={teste}>teste</button>
     <button onClick={() => teste2("é isso aiiiiiiii")}>teste Dois</button>
     <button onClick={teste3}>teste 3</button>
     <p id="texto" ></p>
    </div>
  );
}

export default Teste2;
