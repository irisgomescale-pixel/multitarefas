import React from 'react';

function Desafio2() {
  const perfil = () => {
    const nome = document.getElementById('nome');
    const foto = document.getElementById('foto');
    const titulo = document.getElementById('titulo');
    const imagem = document.getElementById('imagem');

    titulo.textContent = nome.value;
    imagem.src = foto.value;
  };

  return (
    <div>
      <h2> nome da foto</h2>
      <input type="text" id="nome" placeholder="digite um titulo" />
      <br />
      <input type="text" id="foto" placeholder="digite um link" />
      <br />
      <button onClick={perfil}>Enviar</button>

      <div className="card text-center w-50 mx-auto">
        <div className="card-body">
          <h3 id="titulo" className="display-3"></h3>
          <img src="" alt="" id="imagem" className="rouder border border-info border-4 img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default Desafio2;
