/* eslint-disable no-unused-vars */
import React from "react";

interface HarvastUserSelectorProps {
  onSelect: (user: string) => void;
  onNext: () => void;
}

const HarvastUserSelector: React.FC<HarvastUserSelectorProps> = ({
  onSelect,
  onNext,
}) => {
  const handleSelect = (user: string) => {
    onSelect(user);
    onNext();
  };

  return (
    <div>
      <h2>Select Harvast User</h2>
    </div>
  );
};

export default HarvastUserSelector;
