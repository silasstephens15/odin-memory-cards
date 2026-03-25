import { useState } from "react";

const IMAGE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

const CARDS = [
  { id: 1, name: "", src: null },
  { id: 2, name: "", src: null },
  { id: 3, name: "", src: null },
  { id: 4, name: "", src: null },
  { id: 5, name: "", src: null },
  { id: 6, name: "", src: null },
  { id: 7, name: "", src: null },
  { id: 8, name: "", src: null },
  { id: 9, name: "", src: null },
];

const choosePokemon = async (card) => {
  let card_names = CARDS.map((card) => card.name);
  do {
    var pokeID = Math.floor(150 * Math.random());
    try {
      var response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + String(pokeID),
      );
    } catch (error) {
      console.log(error);
    }
    try {
      var name = await response.json();
    } catch (error) {
      console.log(error + "\n" + response);
    }
    card_names = CARDS.map((card) => card.name);
    card.name = name["species"]["name"];
  } while (card_names.includes(card.name));
  card.src = IMAGE_URL + String(pokeID) + ".png";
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
      choosePokemon(card)
        .then((result) => {
          card.name = result;
          setCardStates((prev) => ({ ...prev, [card.id + "name"]: result }));
        })
        .catch((e) => console.log(e));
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
