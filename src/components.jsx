import { useState } from "react";

const CARDS = [
  { id: 1, name: "placeholder", src: "" },
  { id: 2, name: "placeholder2", src: "" },
  { id: 3, name: "placeholder3", src: "" },
];

function Card({ img, alt, id, onClick }) {
  return (
    <div className="card" onClick={() => onClick(id)}>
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
  const [cardStates, setCardStates] = useState(() =>
    Object.fromEntries(CARDS.map((card) => [card.id, false])),
  );
  const handleClick = (id) => {
    if (!cardStates[id]) {
      setScore(score + 1);
      setCardStates((prev) => ({ ...prev, [id]: !prev[id] }));
    } else {
      setScore(0);
      CARDS.map((card) => (cardStates[card.id] = false));
    }
    shuffle(CARDS);
  };
  return (
    <div className="container">
      <h2>Score: {score}</h2>
      {CARDS.map((card) => (
        <Card
          key={card.id}
          id={card.id}
          img={card.src}
          alt={card.name}
          onClick={handleClick}
        />
      ))}
    </div>
  );
}

export { Container };
