import React from "react";

const Btn = ({ text, ...props }) => {
  return <button {...props}>{text}</button>;
};

export default Btn;
