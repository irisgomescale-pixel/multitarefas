import React from 'react';
import {useState, useEffect} from 'react';

function Teste5() {
  const [titulo, setTitulo] = useState('');
  const [corpo, setCorpo] = useState('');
  const [foto, setFoto] = useState('');
  const [indice,setIndice] = useState('0');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(resposta => resposta.json())
    .then(post =>{
      setTitulo(post[indice].title);
      setCorpo(post[indice].body);
    });
    fetch('https://randomfox.ca/floof/')
    .then(resposta => resposta.json())
    .then(post =>{
      setFoto(post.image);
    });
  },[indice]);
  return (
  <div className="text-center" >
    
    <div className="card">
     <h2>React com APIs</h2>
     <h3>API JSON Placeholder</h3>

     <h4>post</h4>
     <h5>Titulo: {titulo}</h5>
     <p>Corpo: {corpo}</p>
     <p className="text-center">
       <img src= {foto} alt="" width ="500"/>
      </p> 
      <button onClick={() => setIndice(3)}>Mudar post</button>
    </div>
  </div>
  );
}

export default Teste5;