import React from 'react';

type Option = {
  text: string;
  value: string;
};

type MobileSortSheetProps = {
  options: Option[];
  // eslint-disable-next-line no-unused-vars
  handleOptionClick: (option: Option) => void;
  isFootbarHidden: boolean;
};

const MobileSortSheet = ({
  options,
  handleOptionClick,
  isFootbarHidden,
}: MobileSortSheetProps) => (
  <div
    className={`fixed w-full bg-white px-5 py-4 z-20 lg:hidden left-0 right-0 border-t rounded-t-3xl ${
      isFootbarHidden ? 'bottom-0' : 'bottom-20'
    }`}
  >
    <div className="flex flex-col items-center space-y-2">
      {options.map((option) => (
        <button
          key={option.value}
          className="w-full py-3 px-4 text-base text-left hover:bg-gray-100"
          onClick={() => handleOptionClick(option)}
        >
          {option.text}
        </button>
      ))}
    </div>
  </div>
);

export default MobileSortSheet;
