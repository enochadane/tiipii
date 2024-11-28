import { OffMarketContextProps, OptionType } from "@/types/offMarket";
import React, { createContext, useState, useContext, ReactNode } from "react";

interface OffMarketProviderProps {
  children: ReactNode;
}

const OffMarketContext = createContext<OffMarketContextProps>({
  city: "",
  neighborhoods: [],
  subtotal: 0,
  selectedUser: { label: "", value: "" },
  setCity: () => {},
  setNeighborhoods: () => {},
  setSelectedUser: () => {},
  setSubtotal: () => {},
});

export const OffMarketContextWrapper = ({ children }: OffMarketProviderProps) => {
  const [city, setCity] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [selectedUser, setSelectedUser] = useState<OptionType | null>({
    label: "",
    value: "",
  });

  return (
    <OffMarketContext.Provider
      value={{
        city,
        neighborhoods,
        subtotal,
        selectedUser,
        setCity,
        setNeighborhoods,
        setSubtotal,
        setSelectedUser,
      }}
    >
      {children}
    </OffMarketContext.Provider>
  );
};

export const useOffMarketContext = (): OffMarketContextProps => {
  const context = useContext(OffMarketContext);
  if (!context) {
    throw new Error("useOffMarket must be used within a OffMarketContextWrapper");
  }
  return context;
};
