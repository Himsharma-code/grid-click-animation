import "./styles.css";
import { useState, useEffect } from "react";
export default function App() {
  const [isReverse, setIsReverse] = useState(false);
  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  const [clicked, setClicked] = useState([]);
  console.log(clicked);

  const onClick = (el) => {
    const clone = [...clicked];
    clone.push(el);
    setClicked(clone);
    if (clone.length >= 8) {
      setIsReverse(true);
    }
  };

  useEffect(() => {
    let timer;
    if (isReverse) {
      timer = setInterval(() => {
        const clone = [...clicked];
        clone.pop();
        setClicked(clone);
        if (clone.length === 0) {
          setIsReverse(false);
        }
      }, 500);
    } else {
      clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [isReverse, clicked]);

  const Row = ({ row }) => {
    return (
      <div style={{ display: "flex" }}>
        {row.map((el) => {
          return (
            <div
              onClick={() => onClick(el)}
              style={{
                border: "1px solid black",
                height: 50,
                width: 50,
                display: "flex",
                visibility: el === 5 ? "hidden" : "visibility",
                justifyContent: "center",
                alignItems: "center",
                margin: "4px",
                cursor: "pointer",
                backgroundColor: clicked?.includes(el) ? "green" : "white",
              }}
            >
              {el}
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <div className="App">
      <div style={{ border: "1px solid black", padding: "5px" }}>
        {matrix.map((row) => {
          return <Row row={row} />;
        })}
      </div>
    </div>
  );
}
