import React, { useEffect, useState } from 'react';

function Teste6() {
  const [api, setApi] = useState([]);
  useEffect(() => {
    fetch('/Teste6.json')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setApi(dados);
      });
  }, []);

  let pessoa = {
    // atributos: variaveis dentro do objetos
    nome: 'Iris',
    idade: 16,

    // metodos: funções dentro do objeto
    apresentar() {
      alert(`Oi, meu nome é ${this.nome} e minha idade é ${this.idade}`);
    },
  };

  let animais = [
    {
      nome: 'Gato',
      especie: 'Felino',
      imagem:
        'https://inovaveterinaria.com.br/wp-content/uploads/2015/04/gato-sem-raca-INOVA-scaled.jpg',
    },
    {
      nome: 'Cachorro',
      especie: 'Canino',
      imagem:
        'https://premierpet.com.br/wp-content/uploads/2025/04/model-banner-dicasprimeirocachorro-mobile-v1-1024x1024.png',
    },
    {
      nome: 'Tartaruga',
      especie: 'Reptil',
      imagem:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnq_Kj_2m5sIrTj49Y8PkOs85-PSsKRzIhc4SJ50qfusk0m8wSEeeoJ5W_&s=10',
    },
  ];
  return (
    <div>
      <h2>Classes e Objetos</h2>
      <h3>Objetos</h3>
      <p>
        Um objeto é um tipo de variável, que possui a capacidade de guardar
        várias informações que estão relacionadas entre si.
      </p>
      <p>
        Um exemplo: Uma pessoa é um objeto. A pessoa pode ter atributos e
        métodos. Atríbutos são por exemplo: o nome, a idade, um documento,
        endereço, etc.
      </p>
      <p>
        Já métodos são as funções que ele pode realizar. Como por exemplo: Se
        apresentar.
      </p>
      <br />
      <h3>exemplo de objeto</h3>
      <p>Nome: {pessoa.nome}</p>
      <p>Idade: {pessoa.idade} anos</p>
      <button onClick={() => pessoa.apresentar()}> testar metodo</button>

      <h4> Animais</h4>
      <h5> Animal Especificos</h5>
      <p>Animal:{animais[0].nome}</p>
      <p>Especie:{animais[0].especie}</p>
      <p>
        <img src={animais[0].imagem} alt="" width="250px" />
      </p>

      <h5>todos os animais</h5>
      {animais.map((animal) => (
        <div>
          <h6>{animal.nome}</h6>
          <p> Especie: {animal.especie}</p>
          <p>
            <img src={animal.imagem} alt="" width="250px" />
          </p>
        </div>
      ))}
      <h4>Criando a propria API</h4>
      <h5> Lista de comidas</h5>
      {api.map((item) => (
        <div>
          <h6> nome:{item.comida}</h6>
          <p> origem:{item.origem}</p>
          <img src={item.imagem} alt="" width="250px" />
        </div>
      ))}
    </div>
  );
}

export default Teste6;
