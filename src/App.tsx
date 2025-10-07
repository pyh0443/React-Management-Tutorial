import { useState } from "react";
import "./App.css";
import Sample from "./Sample";
import Sample2 from "./Sample2";
import Sample3 from "./Sample3";
// import ImgBox from "./ImgBox";
// import ImgBox2 from "./ImgBox2";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Sample name="마지모사" age="32" color="violet">
        <ul>
          <li>sdfsdf</li>
          <li>sdfsdf</li>
          <li>sdfsdf</li>
        </ul>
      </Sample>
      <Sample2>
        <ul>
          <li>aaaaa</li>
          <li>bbbbb</li>
          <li>ccccc</li>
        </ul>
      </Sample2>
      <Sample3 />
    </>
  );
}

export default App;
