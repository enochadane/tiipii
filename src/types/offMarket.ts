import React from "react";

export interface OptionType {
  value: string;
  label: string;
  mlsNumbers?: string[];
  email?: string;
}

export interface OffMarketContextProps {
  region: string;
  cities: string[];
  subtotal: number;
  selectedUser: OptionType | null;
  setRegion: React.Dispatch<React.SetStateAction<string>>;
  setCities: React.Dispatch<React.SetStateAction<string[]>>;
  setSubtotal: React.Dispatch<React.SetStateAction<number>>;
  setSelectedUser: React.Dispatch<React.SetStateAction<OptionType | null>>;
}
