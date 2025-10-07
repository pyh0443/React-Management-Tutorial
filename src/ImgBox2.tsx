import React from "react";
import "./style.scss";

// const button1 = { borderRadius: "50%" };
// const button2 = { borderRadius: "50%" };

const styles = {
  button1: { borderRadius: "50%" },
  button2: { borderRadius: "50%" },
};

const ImgBox2 = () => {
  return (
    <div className="mybuttons">
      <h2>이미지실습</h2>
      <img
        style={{
          ...styles.button1,
          width: "200px",
          height: "200px",
          border: "solid 2px #ffff00",
        }}
        src="/img/first.jpg"
        alt="Sample"
      />
      <img
        style={{
          ...styles.button2,
          width: "200px",
          height: "200px",
          border: "solid 2px #0000ff",
        }}
        src="/img/watch.jpg"
        alt="Sample"
      />
    </div>
  );
};

export default ImgBox2;
