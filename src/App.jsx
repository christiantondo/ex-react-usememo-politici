import { useState, useEffect } from 'react';

function App() {

    const [politicians, setPoliticians] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then(res => res.json())
            .then(data => setPoliticians(data))
            .catch(error => console.error(error));
    }, []);

    console.log(politicians)

    return (
        <div>
            <h1>Lista Politici</h1>
            <div>
                {politicians.map(politician => (
                    <div key={politician.id}>
                        <img src={politician.image} alt={politician.name} />
                        <h2>{politician.name}</h2>
                        <p><strong>Posizione:</strong>{politician.position}</p>
                        <p>{politician.biography}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App
