
import React, { useState, useEffect } from 'react';

function Projeto() {
  const [name, setname] = useState('');
  const [weight, setweight] = useState('');
  const [ability, setability] = useState('');
  const [imagem, setImagem] = useState('');
  const [indice, setIndice] = useState(1);
  const [som, setSom]  = useState('');

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${indice}`)
      .then((resposta) => resposta.json())
      .then((pokemon) => {
        setname(pokemon.name);
        setweight(pokemon.weight);
        setability(pokemon.abilities[0].ability.name);
        setImagem(pokemon.sprites.front_default);
        setSom(pokemon.cries.latest);
      });
  }, [indice]);
const tocarSom = () => {
    const audio = new Audio(som);
    audio.volume = 0.5;
    audio.play();
  }
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#222',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '30px',
        fontFamily: 'Arial'
      }}
    >

      {/* CARTA POKÉMON */}
      <div
        style={{
          width: '350px',
          background: '#f5d76e',
          border: '10px solid #c49b2e',
          borderRadius: '20px',
          padding: '15px',
          boxShadow: '0 10px 25px black'
        }}
      >

        {/* NOME DO POKÉMON */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <h2
            style={{
              margin: '5px',
              textTransform: 'capitalize'
            }}
          >
            {name || 'Pokémon'}
          </h2>

          <strong>⚡</strong>
        </div>

        {/* ÁREA DA IMAGEM */}
        <div
          style={{
            background: '#87ceeb',
            border: '5px solid #555',
            borderRadius: '5px',
            height: '250px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '10px'
          }}
        >

          {/* POKÉMON SORTEADO */}
          <img
            src={imagem}
            alt={name}
            width="220px"
          />

        </div>

        {/* POKÉBOLA */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '10px'
          }}
        >
          <button
            onClick={() => setIndice(Math.floor(Math.random() * 1025) + 1)}
            style={{
              background: 'transparent',
              border: '0',
              cursor: 'pointer'
            }}
          >
            <img
              src="https://www.freeiconspng.com/thumbs/pokeball-png/file-pokeball-png-0.png"
              alt="Pokébola"
              width="100px"
            />
          </button>
        </div>

        <p
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '18px'
          }}
        >
          Quem é esse Pokémon???
        </p>

        {/* INFORMAÇÕES */}
        <div
          style={{
            background: '#fff8d6',
            border: '3px solid #555',
            borderRadius: '8px',
            padding: '10px'
          }}
        >

          <h3
            style={{
              margin: '5px',
              textTransform: 'capitalize'
            }}
          >
            Nome: {name}
          </h3>

          <h3 style={{ margin: '5px' }}>
            Peso: {weight}
          </h3>

          <h3
            style={{
              margin: '5px',
              textTransform: 'capitalize'
            }}
          >
            Habilidade: {ability}
          </h3>

        </div>

        <p
          style={{
            textAlign: 'center',
            fontSize: '12px',
            marginBottom: '0'
          }}
        >
          Clique na Pokébola para sortear outro Pokémon!
        </p>
        <button onClick={() => {tocarSom()}} className="btn btn-outline-primary">Soltar Som</button>
      </div>

    </div>
  );
}

export default Projeto;