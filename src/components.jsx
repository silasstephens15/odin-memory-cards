import { useState } from "react";

let score = 0;

function Card({ img, alt }) {
  const [selected, setSelected] = useState(false);
  const changeSelected = () => {
    if (!selected) {
      score++;
    } else {
      score = 0;
    }
    setSelected(!selected);
  };
  return (
    <div className="card" onClick={changeSelected}>
      <img src={img} alt={alt} />
    </div>
  );
}

export { Card };
