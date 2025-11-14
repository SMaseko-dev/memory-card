import "./Cards.css";
import { useState, useEffect } from "react";

function Cards() {
    const [pokemonList, setPokemonList] = useState([]);
    const [counter, setCounter] = useState(0);
    const [highscore, setHighscore] = useState(0);
    const [clicked, setClicked] = useState([]);


    // Shuffle helper
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    const handleClick = (name) => {
    if (clicked.includes(name)) {
        // Reset score
        setCounter(0);
        setClicked([]);
        return;
    }

    // Add Pokémon to clicked list
    setClicked(prev => [...prev, name]);

    const newScore = counter + 1;
    setCounter(newScore);

    if (newScore > highscore) {
        setHighscore(newScore);
    }

    setPokemonList(prev => shuffleArray(prev));
    };


    async function getPokemonData() {
        const urlArray = [
            "https://pokeapi.co/api/v2/pokemon/charizard",
            "https://pokeapi.co/api/v2/pokemon/emboar",
            "https://pokeapi.co/api/v2/pokemon/infernape",
            "https://pokeapi.co/api/v2/pokemon/typhlosion",
            "https://pokeapi.co/api/v2/pokemon/blastoise",
            "https://pokeapi.co/api/v2/pokemon/feraligatr",
            "https://pokeapi.co/api/v2/pokemon/swampert",
            "https://pokeapi.co/api/v2/pokemon/empoleon"
        ];

        try {
            const responses = await Promise.all(
                urlArray.map(url => fetch(url).then(res => res.json()))
            );

            const arrayData = responses.map(res => ({
                name: res.name,
                image: res.sprites.front_default
            }));

            setPokemonList(arrayData);
        } catch (error) {
            console.error("Error:", error);
        }
    }

    useEffect(() => {
        getPokemonData();
    }, []);

    return (
        <div id="container">
            <div id="score-card">
                <h2>
                    Score: {counter} | Highscore: {highscore}
                </h2>
            </div>

            <div id="cards-container">
                {pokemonList.length === 0 ? (
                    <p>Loading Pokémon...</p>
                ) : (
                    pokemonList.map((pokemon, index) => (
                        <div id="card" key={index} onClick={() => handleClick(pokemon.name)}>
                            <img src={pokemon.image} alt={pokemon.name} />
                            <p>{pokemon.name}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Cards;
