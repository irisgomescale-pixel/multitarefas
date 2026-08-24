import React from 'react';
import { useState, useEffect } from 'react';

function desafio5() {
  const [qtdBolo, setQtdBolo] = useState(0);
  const [forcaClique, setForcaClique] = useState(1);
  const [conquistas, setConquistas] = useState('');
  useEffect(() =>{
    if (qtdBolo >= 86784){
      setConquistas('200x Você fez EXPLODIU TODOS OS SEUS BOLOS');
    }
    else if (qtdBolo >=  4000){
      setConquistas('200x Você fez um bolo gigante!!!!!');
    }
    else if (qtdBolo >= 1000){
      setConquistas('100x Você colocou para assar o bolo!');
    }
    else if (qtdBolo >= 200){
      setConquistas('80x Você misturou tudo!');
    }
    else if (qtdBolo >=  100){
      setConquistas('40x Você colocou os ingredientes!');
    }
    else if (qtdBolo >=  50){
      setConquistas('20x Você pegou os utensílios!');
    }
    else if (qtdBolo >=  25){
      setConquistas('10x Você separou os ingredientes!');
    }
  },[qtdBolo]);



  return (
    <div className="text-center">
      <div className="d-flex">
        <div className ="card">
          <h2>bolo Clicker</h2>
          
          <button
            onClick={() => setQtdBolo(qtdBolo + forcaClique)}
            className="bg-transparent border-0"
          >
            <img
              src="https://th.bing.com/th/id/OIP.Ofa3kHCeNgbgPWB9rkL1iQHaHa?w=172&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
              alt=""
              width="200px"
            />
          </button>
        </div>
        <div className ="card flex-grow-1">
        <h3> ultima conquista: {conquistas}</h3>
          <h3>Bolos Clicados: {qtdBolo}</h3>
          <h4>🏆 Conquistas 🏆</h4>
          {qtdBolo >= 25 && <h5>10x Você separou os ingredientes!</h5>}
          {qtdBolo >= 50 && <h5>20x Você pegou os utensílios!</h5>}
          {qtdBolo >= 100 && <h5>40x Você colocou os ingredientes!</h5>}
          {qtdBolo >= 200 && <h5>80x Você misturou tudo!</h5>}
          {qtdBolo >= 1000 && <h5>100x Você colocou para assar o bolo!</h5>}
          {qtdBolo >= 4000 && <h5>200x Você fez um bolo gigante!!!!!</h5>}
          {qtdBolo >= 86784 && (
            <h5>200x Você fez EXPLODIU TODOS OS SEUS BOLOS</h5>
          )}
          {forcaClique}
        </div>
      </div>

      <h4>supermercado</h4>
      {qtdBolo >= 30 && (
        <button
          onClick={() => {
            setForcaClique(forcaClique + 1);
            setQtdBolo(qtdBolo - 30);
          }}
        >
          {' '}
          ingredentes R$30{' '}
        </button>
      )}
      {qtdBolo >= 300 && (
        <button
          onClick={() => {
            setForcaClique(forcaClique + 100);
            setQtdBolo(qtdBolo - 1479);
          }}
        >
          {' '}
          mistura R$1479
        </button>
      )}

      {qtdBolo > 86784 && setQtdBolo(86784)}
      {qtdBolo >= 86784 && (
        <button onClick={() => setQtdBolo(0)}>zerar bolo</button>
      )}
    </div>
  );
}

export default desafio5;
