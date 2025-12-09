import classes from "./CompoundComponents.module.css";
import React from "react";

type TabsProps = { children?: React.ReactNode };

const Tabs = ({ children }: TabsProps) => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
  };

  const tabElements = React.Children.toArray(children).filter((child) =>
    React.isValidElement(child)
  ) as React.ReactElement[];

  return (
    <div className={classes.Tabs}>
      <ul>
        {tabElements.map((child, index) => (
          <li
            key={index}
            className={index === activeIndex ? classes.ActiveTab : ""}
            onClick={() => handleTabClick(index)}
          >
            {child.props.label}
          </li>
        ))}
      </ul>
      <p className={classes.TabContent}>
        {tabElements[activeIndex]?.props.children}
      </p>
    </div>
  );
};

export default Tabs;
