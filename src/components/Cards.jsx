import "./Cards.css";
import { useState, useEffect } from "react";

function Cards() {

    const [pokemonList, setPokemonList] = useState([]);
    const [score, setScore] = useState(0);
    const [highscore, setHighscore] = useState(
        Number(localStorage.getItem("highscore")) || 0
    );
    const [clicked, setClicked] = useState([]);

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

            const arrayData = responses.map(poke => ({
                name: poke.name,
                image: poke.sprites.front_default
            }));

            setPokemonList(arrayData);

        } catch (error) {
            console.error("Error:", error);
        }
    }

    function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
    }

    function handleClick(pokemonName) {
        // Check if already clicked
        if (clicked.includes(pokemonName)) {
            // Reset score and clicked list
            setScore(0);
            setClicked([]);
        } else {
            // Add to clicked
            setClicked(prev => [...prev, pokemonName]);
            // Increase score
            setScore(prev => prev + 1);
            // Update highscore if needed
            setHighscore(prev => {
                const newHigh = Math.max(prev, score + 1);
                localStorage.setItem("highscore", newHigh);
                return newHigh;
            });
        }

        // Shuffle cards
        setPokemonList(prevList => shuffleArray(prevList));
    }

    useEffect(() => {
        getPokemonData();
    }, []);

    return (
        <div id="container">
            <div id="score-card">
                <h2>
                    Score: {score} || Highscore: {highscore}
                </h2>
            </div>

            <div id="cards-container">
                {pokemonList.length === 0 ? (
                    <p>Loading...</p>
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
