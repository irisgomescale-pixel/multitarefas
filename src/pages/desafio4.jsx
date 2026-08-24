import React from 'react';

function Desafio4() {
  const somando = () => {
    const numero1 = Number(document.getElementById('numero1').value);
    const numero2 = Number(document.getElementById('numero2').value);
    const resultado = document.getElementById('resultado');
    let soma = numero1 + numero2;

    resultado.textContent = `${numero1} + ${numero2} = ${soma}`;
  };
  const calcularMedia = () => {
    const matematica = Number(document.getElementById('matematica').value);
    const portugues = Number(document.getElementById('portugues').value);
    const historia = Number(document.getElementById('historia').value);
    const geografia = Number(document.getElementById('geografia').value);
    const ciencias = Number(document.getElementById('ciencias').value);
    const mediaCorte = Number(document.getElementById('mediaCorte').value);
    const resultadoMedia = document.getElementById('resultadoMedia');
    const textoSituacao = document.getElementById('textoSituacao');

    let soma = matematica + portugues + historia + geografia + ciencias;
    let media = soma / 5;
    resultadoMedia.textContent = `Média = ${media.toFixed(2)}`;

    if (media >= mediaCorte) {
      textoSituacao.textContent = `Aprovado`;
      textoSituacao.style.background = 'green';
    } else {
      textoSituacao.textContent = `Reprovado`;
      textoSituacao.style.background = 'red';
    }
  };
  const calcularIMC = () => {
    const peso = Number(document.getElementById('peso').value);
    const altura = Number(document.getElementById('altura').value);
    let IMC = peso / (altura * altura);
    const textoIMC = document.getElementById('textoIMC');
    const grauIMC = document.getElementById('grauIMC');
    let situacao = '';
    if ((IMC <= 18, 5)) {
      situacao = 'Abaixo do peso';
    } else if (IMC < 24.9) {
      situacao = 'Peso Normal';
    } else if (IMC < 29.9) {
      situacao = 'Sobrepeso';
    } else if (IMC < 34.9) {
      situacao = 'Obesidade Grau 1';
    } else if (IMC < 39.9) {
      situacao = 'Obesidade Grau 2';
    } else {
      situacao = 'Obesidade Grau 3';
    }
    textoIMC.textContent = `IMC: ${IMC}`;
    grauIMC.textContent = situacao;
  };

  const conversoes = () => {
    const grau = Number(document.getElementById('grau').value);
    const conversao = document.getElementById('conversao').value;
    const resultadoGrau = document.getElementById('resultadoGrau');
    let F = (grau * 1.8) + 32;
    let C = (grau - 32) * 1.8;
    
    if (conversao == "C") { 
      resultadoGrau.textContent = `C = ${C}`
    }
    else if (conversao == "F"){
    resultadoGrau.textContent = `F = ${F}`
    }

  };



  return (
    <div>
      <h2>Calculadoras Diversas</h2>
      <div>
        <h3>Easy: soma de dois números</h3>
        <input type="number" id="numero1" placeholder="digite N1" />
        <input type="number" id="numero2" placeholder="digite N2" /> <br />
        <button onClick={somando}> Calcular</button>
        <p id="resultado"></p>
      </div>

      <div>
        <h3>Média de 5 matérias</h3>
        <input type="number" id="matematica" placeholder="Matemática" />
        <input type="number" id="portugues" placeholder="Português" />
        <br />
        <input type="number" id="historia" placeholder="História" />
        <input type="number" id="geografia" placeholder="Geografia" />
        <br />
        <input type="number" id="ciencias" placeholder="Ciências" />
        <br />
        <hr />
        <input type="number" id="mediaCorte" placeholder="Média Corte" /> <br />
        <button onClick={calcularMedia}> Calcular Média</button>
        <p id="resultadoMedia"></p>
        <p id="textoSituacao"></p>
        <div id="imc">
          <h2> calculo de IMC </h2>
          <input type="number" id="peso" placeholder="digite seu peso" />
          <br />
          <input
            type="number"
            id="altura"
            placeholder="digite digite sua altura"
          />
          <br />
          <button onClick={calcularIMC}> Calcular IMC</button>
          <br />
          <p id="textoIMC"></p>
          <p id="grauIMC"></p>
        </div>
        <div id="graus">
          <h2>conversão de graus</h2>
          <input
            type="number"
            id="grau"
            placeholder="digite o valor de conversão"
          />
          <select name="conversao" id="conversao">
            <option value="C"> Celsius</option>
            <option value="F">Fahrenheit</option>
          </select>
          <button onClick={conversoes}> Calcular  Conversão</button>
          <p id ="resultadoGrau"></p>
        </div>
      </div>
    </div>
  );
}

export default Desafio4;
