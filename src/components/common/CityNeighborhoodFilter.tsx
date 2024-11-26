/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import Select, { MultiValue } from "react-select";
import { OptionType } from "@components/common/FilterForm";

interface CityNeighborhoodFilterProps {
  resetTrigger: boolean;
  onCityChange: (city: string) => void;
  onNeighborhoodChange: (neighborhoods: string[]) => void;
}

const CityNeighborhoodFilter = ({
  resetTrigger,
  onCityChange,
  onNeighborhoodChange,
}: CityNeighborhoodFilterProps) => {
  const [city, setCity] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [neighborhoodOptions, setNeighborhoodOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [loadingNeighborhoods, setLoadingNeighborhoods] = useState(false);

  useEffect(() => {
    setCity("");
    setNeighborhoods([]);
    setNeighborhoodOptions([]);
  }, [resetTrigger]);

  const fetchNeighborhoods = async (city: string) => {
    if (!city) return;

    setLoadingNeighborhoods(true);
    try {
      const response = await fetch(`/api/neighborhoods?city=${city}`);
      const data = await response.json();
      const neighborhoodsData = data.neighborhoods;

      const options = Object.keys(neighborhoodsData).map((neighborhood) => ({
        value: neighborhood,
        label: `${neighborhood} (${neighborhoodsData[neighborhood]})`,
      }));
      setNeighborhoodOptions(options);
    } catch (error) {
      console.error("Error fetching neighborhoods:", error);
    } finally {
      setLoadingNeighborhoods(false);
    }
  };

  const handleCityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCity(event.target.value);
    onCityChange(event.target.value);
    fetchNeighborhoods(event.target.value);
  };

  const handleNeighborhoodChange = (
    selectedOptions: MultiValue<OptionType>
  ) => {
    const selectedNeighborhoods = selectedOptions.map((option) => option.value);
    setNeighborhoods(selectedNeighborhoods);
    onNeighborhoodChange(selectedNeighborhoods);
  };

  return (
    <div className="w-full">
      <div className="w-1/2">
        <label>
          City:
          <input
            type="text"
            value={city}
            onChange={handleCityChange}
            placeholder="Enter city"
            className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
          />
        </label>
      </div>

      <div className="w-1/2 pt-3">
        <label>
          Neighborhoods:
          {loadingNeighborhoods ? (
            <p>Loading neighborhoods...</p>
          ) : (
            <Select
              isMulti
              options={neighborhoodOptions}
              value={neighborhoodOptions.filter((option) =>
                neighborhoods.includes(option.value)
              )}
              onChange={handleNeighborhoodChange}
            />
          )}
        </label>
      </div>
    </div>
  );
};

export default CityNeighborhoodFilter;
