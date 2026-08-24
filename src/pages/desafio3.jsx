import React from 'react';

function Desafio3() {
  const perfil = () => {
    const nome = document.getElementById('nome');
    const foto = document.getElementById('foto');
    const titulo = document.getElementById('titulo');
    const imagem = document.getElementById('imagem');
    const texto = document.getElementById('texto');
    const conteudo = document.getElementById('conteudo');


    titulo.textContent = nome.value;
    imagem.src = foto.value;
    conteudo.textContent = texto.value;
  };

  return (
    <div>
      <h2> Dados do card </h2>
      <input type="text" id="nome" placeholder="digite um titulo" />
      <br />
      <input type="text" id="foto" placeholder="digite um link" />
      <br />
      <input type="text" id="texto" placeholder="digite seu conteudo" />
      <br />
      <button onClick={perfil}>Enviar</button>

      <div className="card text-center w-50 mx-auto bg-body-tertiary">
        <div className="card-body">
          <h2 id="titulo" className="display-2"></h2>
          <img src="" alt="" id="imagem" className="rouder border border-success border-5 img-fluid" />
          <p id="conteudo" className="lead fw-bold"></p>
        </div>
      </div>
    </div>
  );
}

export default Desafio3;
