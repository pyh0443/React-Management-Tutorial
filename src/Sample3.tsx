import { useEffect } from "react";

const sample3 = () => {
  const boxes = [];

  // 콜백 ref — 렌더링될 때마다 div DOM을 boxes 배열에 저장
  const setBoxRef = (el) => {
    if (el && !boxes.includes(el)) {
      boxes.push(el);
    }
  };

  useEffect(() => {
    console.log("모든 div DOM 돔 마사모지:", boxes);
    // boxes[0], boxes[1], boxes[2] ... 각각 div DOM 객체
  }, []);

  const handleClick = (index) => {
    boxes[index].style.backgroundColor = "lightblue";
  };

  return (
    <div>
      {[1, 2, 3, 4].map((num, index) => (
        <div
          key={num}
          ref={setBoxRef}
          onClick={() => handleClick(index)}
          style={{
            width: 100,
            height: 100,
            background: "#eee",
            margin: 10,
            textAlign: "center",
            lineHeight: "100px",
            cursor: "pointer",
          }}
        >
          Box {num}
        </div>
      ))}
    </div>
  );
};

export default sample3;
