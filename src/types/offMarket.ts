import React from "react";

export interface OptionType {
  value: string;
  label: string;
  mlsNumbers?: string[];
  email?: string;
}

export interface OffMarketContextProps {
  query: string;
  searchType: "region" | "city";
  loading: boolean;
  options: OptionType[];
  subtotal: number;
  selectedUser: OptionType | null;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  setSearchType: React.Dispatch<React.SetStateAction<"region" | "city">>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setOptions: React.Dispatch<React.SetStateAction<OptionType[]>>;
  setSubtotal: React.Dispatch<React.SetStateAction<number>>;
  setSelectedUser: React.Dispatch<React.SetStateAction<OptionType | null>>;
}
