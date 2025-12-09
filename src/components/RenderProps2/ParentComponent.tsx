import React, { useState } from "react";

interface ParentComponentProps {
  render: (data: string[]) => React.ReactNode;
}

const ParentComponent: React.FC<ParentComponentProps> = ({ render }) => {
  const data = useState(["Yahir", "Raines", "Byron"]);
  return <ul>{render(data[0])}</ul>;
};

export default ParentComponent;
