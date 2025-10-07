import React from "react";

// const Sample = (props) => {
//   return (
//     <div>
//       hello I am {props.name} my age {props.age}
//       {props.children}
//     </div>
//   );
// };

const Sample = ({ name, age, color, children }) => {
  return (
    <div style={{ color: color || "black" }}>
      hello I am {name} my age {age}
      {children}
    </div>
  );
};

export default Sample;
