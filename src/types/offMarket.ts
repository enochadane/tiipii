import React from "react";

export interface OptionType {
  value: string;
  label: string;
}

export interface OffMarketContextProps {
  city: string;
  neighborhoods: string[];
  subtotal: number;
  selectedUser: OptionType | null;
  setCity: React.Dispatch<React.SetStateAction<string>>;
  setNeighborhoods: React.Dispatch<React.SetStateAction<string[]>>;
  setSubtotal: React.Dispatch<React.SetStateAction<number>>;
  setSelectedUser: React.Dispatch<React.SetStateAction<OptionType | null>>;
}
