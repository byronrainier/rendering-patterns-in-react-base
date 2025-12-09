type ChildComponentProps = {
  render: (name: string) => JSX.Element;
};

export const ChildComponent: React.FC<ChildComponentProps> = ({ render }) => {
  // const name = "ByronHenriquez";
  const name2 = "RainesYahir";
  return <div>{render(name2)}</div>;
};

export const ParentComponent = () => {
  return <ChildComponent render={(name2) => <p>Hello, {name2}!</p>} />;
};
