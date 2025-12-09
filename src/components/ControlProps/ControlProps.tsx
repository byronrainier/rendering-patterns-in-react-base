type ToggleProps = {
  isToggled?: boolean;
  onToggle?: (value: boolean) => void;
};

export const Toggle: React.FC<ToggleProps> = ({
  isToggled = false,
  onToggle,
}) => {
  const [internalToggle, setInternalToggle] = useState(isToggled);

  const Toggle = () => {
    const newToggleState = !internalToggle;
    setInternalToggle(newToggleState);
    // alert(`Toggle is now ${newToggleState ? "ON" : "OFF"}`);

    if (onToggle) {
      onToggle(newToggleState);
    }
  };
  return (
    <button
      onClick={Toggle}
      style={{
        backgroundColor: internalToggle ? "green" : "red",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      {internalToggle ? "ON" : "OFF"}
    </button>
  );
};

export const ParentComponent = () => {
  const [toggleState, setToggleState] = useState(false);
  return (
    <div>
      <p>Toggle state: {toggleState ? "ON" : "OFF"}</p>
      <Toggle isToggled={toggleState} onToggle={setToggleState} />
      <p> El boton indica que esta: {toggleState ? "Encendido" : "Apagado"}</p>
    </div>
  );
};

import React, { useState } from "react";
