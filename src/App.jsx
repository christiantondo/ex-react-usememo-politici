import React, { useState, useEffect, useMemo } from 'react';

const PoliticianCard = React.memo(({ name, image, position, biography }) => {
    console.log("Card")
    return (
        <div>
            <img src={image} alt={name} />
            <h2>{name}</h2>
            <p><strong>Posizione:</strong>{position}</p>
            <p>{biography}</p>
        </div>
    );
})

function App() {

    const [politicians, setPoliticians] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("http://localhost:3333/politicians")
            .then(res => res.json())
            .then(data => setPoliticians(data))
            .catch(error => console.error(error));
    }, []);

    const filteredPoliticians = useMemo(() => {
        return politicians.filter(politician => {
            const isInName = politician.name.toLowerCase().includes(search.toLowerCase());
            const isInBiography = politician.biography.toLowerCase().includes(search.toLowerCase());
            return isInName || isInBiography;
        })
    }, [politicians, search]);

    return (
        <div>
            <h1>Lista Politici</h1>
            <input
                type="text"
                placeholder='Cerca Politico'
                value={search}
                onChange={e => setSearch(e.target.value)}
            />
            <div>
                {filteredPoliticians.map(politician => (
                    <PoliticianCard key={politician.id} {...politician} />
                ))}
            </div>
        </div>
    )
}

export default App
