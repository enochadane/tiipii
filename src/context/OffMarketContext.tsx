import { OffMarketContextProps, OptionType } from "@/types/offMarket";
import React, { createContext, useState, useContext, ReactNode } from "react";

interface OffMarketProviderProps {
  children: ReactNode;
}

const OffMarketContext = createContext<OffMarketContextProps>({
  region: "",
  cities: [],
  subtotal: 0,
  selectedUser: { label: "", value: "", email: "" },
  setRegion: () => {},
  setCities: () => {},
  setSelectedUser: () => {},
  setSubtotal: () => {},
});

export const OffMarketContextWrapper = ({
  children,
}: OffMarketProviderProps) => {
  const [region, setRegion] = useState("");
  const [cities, setCities] = useState<string[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [selectedUser, setSelectedUser] = useState<OptionType | null>({
    label: "",
    value: "",
  });

  return (
    <OffMarketContext.Provider
      value={{
        region,
        cities,
        subtotal,
        selectedUser,
        setRegion,
        setCities,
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
    throw new Error(
      "useOffMarket must be used within a OffMarketContextWrapper"
    );
  }
  return context;
};
