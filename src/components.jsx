import { useState } from "react";

const IMAGE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

const CARDS = [
  { id: 1, name: "", src: "" },
  { id: 2, name: "", src: "" },
  { id: 3, name: "", src: "" },
  { id: 4, name: "", src: "" },
  { id: 5, name: "", src: "" },
  { id: 6, name: "", src: "" },
  { id: 7, name: "", src: "" },
  { id: 8, name: "", src: "" },
  { id: 9, name: "", src: "" },
];

const choosePokemon = async (card) => {
  const card_names = CARDS.map((card) => card.name);
  while (card_names.includes(card.name)) {
    const pokeID = Math.floor(150 * Math.random());
    card.src = IMAGE_URL + String(pokeID) + ".png";
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + String(pokeID),
    );
    const name = await response.json();
    card.name = name["species"]["name"];
  }
  return card.name;
};

function Card({ img, alt, id, onClick }) {
  return (
    <div className="card" onClick={() => onClick(id)}>
      <h3>{alt}</h3>
      <img src={img} alt={alt} />
    </div>
  );
}

function Container() {
  const [score, setScore] = useState(0);
  //Fisher-Yates Shuffle
  function shuffle(array) {
    let currentIndex = array.length;

    while (currentIndex != 0) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }
  }

  const [cardStates, setCardStates] = useState(() => {
    CARDS.forEach((card) => {
      choosePokemon(card).then((result) => {
        card.name = result;
        setCardStates((prev) => ({ ...prev, [card.id + "name"]: result }));
      });
    });
    return Object.fromEntries([
      ...CARDS.map((card) => [card.id, false]),
      ...CARDS.map((card) => [card.id + "name", 1]),
    ]);
  });
  const handleClick = (id) => {
    if (!cardStates[id]) {
      setScore(score + 1);
      setCardStates((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setScore(0);
      CARDS.map((card) => (cardStates[card.id] = false));
      CARDS.forEach((card) => {
        choosePokemon(card).then((result) => {
          card.name = result;
          setCardStates((prev) => ({ ...prev, [card.id + "name"]: result }));
        });
      });
    }
    shuffle(CARDS);
  };
  return (
    <>
      <header>
        <h1>Memory Game</h1>
        <h2>Score: {score}</h2>
      </header>
      <div className="container">
        {CARDS.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            img={card.src}
            alt={cardStates[card.id + "name"]}
            onClick={handleClick}
          />
        ))}
      </div>
    </>
  );
}

export { Container };
