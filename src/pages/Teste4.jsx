import React from 'react';
import { useState, useEffect } from 'react';

function Teste4() {
  const [ numero, setNumero ] = useState(0);
  const  [ estado, setEstado ] = useState("");
  const  [ tempo, setTempo ] = useState(0);
  //Sempre executa o código abaixo quando houver mudança na variável de escolha
  useEffect(() => {
    document.title = `numero: ${numero}`
    if (numero > 0) {
      setEstado('positivo');
    } else if (numero < 0) {
      setEstado('negativo');
    } else {
      setEstado('neutro');
    }
  }, [numero]);

  // executa o código abaixo quando começar a executar
  useEffect(() => {
    alert('oiee esse é o teste de Effect');
    //document.body.style.color = "red";
    //new Audio("musica.mp3").play();
    setInterval(() =>{
      setTempo(tempo => tempo + 1);
    },1000);
  },[]);

  return (
    <div>
      <h2>usando o useEffect</h2>
      <h3>Temporizador: {tempo} </h3>
      <h3>contador: {numero}</h3>
      <h3>Estado: {estado} </h3>
      <button
        onClick={() => {
          setNumero(numero + 1);
        }}
      >
        ++
      </button>
      <button
        onClick={() => {
          setNumero(numero - 1);
        }}
      >
        --
      </button>
    </div>
  );
}

export default Teste4;
