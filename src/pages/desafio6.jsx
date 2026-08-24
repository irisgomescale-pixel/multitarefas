import React, { useState, useEffect } from 'react';

function Desafio6() {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [birthday, setBirthday] = useState('');
  const [gender, setGender] = useState('');
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    fetch('https://fakerapi.it/api/v1/persons')
      .then((resposta) => resposta.json())
      .then((post) => {
        setFirstname(post.data[indice].firstname);
        setLastname(post.data[indice].lastname);
        setBirthday(post.data[indice].birthday);
        setGender(post.data[indice].gender);
      });
  }, [indice]);

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg border-0 rounded-4 p-4 bg-light"
        style={{ width: '500px' }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">React com APIs 2.0</h2>
          <p className="text-muted">API Fake Persons</p>
        </div>

        <div className="card bg-success-subtle border-success rounded-3 p-3">
          <h4 className="text-success text-center mb-3">Perfil Gerado</h4>

          <ul className="list-group">
            <li className="list-group-item">
              <strong>Firstname:</strong> {firstname}
            </li>

            <li className="list-group-item">
              <strong>Lastname:</strong> {lastname}
            </li>

            <li className="list-group-item">
              <strong>Birthday:</strong> {birthday}
            </li>

            <li className="list-group-item">
              <strong>Gender:</strong> {gender}
            </li>
          </ul>
        </div>

        <button
          className="btn btn-primary mt-4 w-100 rounded-pill"
          onClick={() => setIndice(Math.floor(Math.random() * 100))}
        >
          🔄 Mudar Post
        </button>
      </div>
    </div>
  );
}

export default Desafio6;
