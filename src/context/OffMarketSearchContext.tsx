import { OffMarketContextProps, OptionType } from "@/types/offMarket";
import React, { createContext, useState, useContext, ReactNode } from "react";

interface OffMarketProviderProps {
  children: ReactNode;
}

const OffMarketSearchContext = createContext<OffMarketContextProps>({
  query: "",
  searchType: "region",
  loading: false,
  options: [],
  subtotal: 0,
  selectedUser: { label: "", value: "", email: "" },
  setQuery: () => {},
  setOptions: () => {},
  setSelectedUser: () => {},
  setSubtotal: () => {},
  setSearchType: () => {},
  setLoading: () => {},
});

export const OffMarketContextSearchWrapper = ({
  children,
}: OffMarketProviderProps) => {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<"region" | "city">("region");
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [selectedUser, setSelectedUser] = useState<OptionType | null>({
    label: "",
    value: "",
  });

  return (
    <OffMarketSearchContext.Provider
      value={{
        query,
        searchType,
        loading,
        options,
        subtotal,
        selectedUser,
        setQuery,
        setOptions,
        setSubtotal,
        setSelectedUser,
        setSearchType,
        setLoading,
      }}
    >
      {children}
    </OffMarketSearchContext.Provider>
  );
};

export const useOffMarketSearchContext = (): OffMarketContextProps => {
  const context = useContext(OffMarketSearchContext);
  if (!context) {
    throw new Error(
      "useOffMarketSearch must be used within a OffMarketContextWrapper"
    );
  }
  return context;
};
