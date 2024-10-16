import React, { useState } from "react";
import Select, { MultiValue } from "react-select";
import { useListingsContext } from "@/context/ListingsContext";
import ExportCSVButton from "@components/listings/ExportCSV";

interface OptionType {
  value: string;
  label: string;
}

const FilterForm = () => {
  const { filters, setFilters } = useListingsContext();
  const [formData, setFormData] = useState({
    city: filters.city,
    minBedrooms: filters.minBedrooms,
    maxBedrooms: filters.maxBedrooms,
    minBathrooms: filters.minBathrooms,
    maxBathrooms: filters.maxBathrooms,
    minBedroomsPlus: filters.minBedroomsPlus,
    maxBedroomsPlus: filters.maxBedroomsPlus,
    status: filters.status,
    lastStatus: filters.lastStatus,
    type: filters.type,
  });

  const statusOptions = [
    { value: "A", label: "A" },
    { value: "U", label: "U" },
  ];

  const lastStatusOptions = [
    { value: "Sus", label: "Sus" },
    { value: "Exp", label: "Exp" },
    { value: "Sld", label: "Sld" },
    { value: "Ter", label: "Ter" },
    { value: "Dft", label: "Dft" },
    { value: "Lsd", label: "Lsd" },
    { value: "Sc", label: "Sc" },
    { value: "Sce", label: "Sce" },
    { value: "Lc", label: "Lc" },
    { value: "Pc", label: "Pc" },
    { value: "Ext", label: "Ext" },
    { value: "New", label: "New" },
  ];

  const typeOptions = [
    { value: "sale", label: "Sale" },
    { value: "lease", label: "Lease" },
  ];

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (
    selectedOptions: MultiValue<OptionType>,
    field: string
  ) => {
    const values = selectedOptions.map((option) => option.value);
    setFormData((prev) => ({ ...prev, [field]: values }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setFilters({ ...formData, page: 1 });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col py-5 px-5 md:px-10 xl:px-16"
    >
      <div className="w-1/4">
        <label>
          City:
          <input
            type="text"
            name="city"
            value={formData.city || ""}
            onChange={handleInputChange}
            className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
          />
        </label>
      </div>

      <div className="flex flex-col space-y-5 py-5 w-1/2">
        <div className="flex space-x-5">
          <label className="w-1/2">
            Min Bedrooms:
            <input
              type="number"
              name="minBedrooms"
              value={formData.minBedrooms}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>

          <label className="w-1/2">
            Max Bedrooms:
            <input
              type="number"
              name="maxBedrooms"
              value={formData.maxBedrooms}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>
        </div>

        <div className="flex space-x-5">
          <label className="w-1/2">
            Min Bedrooms Plus:
            <input
              type="number"
              name="minBedroomsPlus"
              value={formData.minBedroomsPlus}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>

          <label className="w-1/2">
            Max Bedrooms Plus:
            <input
              type="number"
              name="maxBedroomsPlus"
              value={formData.maxBedroomsPlus || ""}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>
        </div>
      </div>

      <div className="pb-5 w-1/2">
        <div className="flex space-x-5">
          <label className="w-1/2">
            Min Bathrooms:
            <input
              type="number"
              name="minBathrooms"
              value={formData.minBathrooms}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>

          <label className="w-1/2">
            Max Bathrooms:
            <input
              type="number"
              name="maxBathrooms"
              value={formData.maxBathrooms}
              onChange={handleInputChange}
              className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
            />
          </label>
        </div>
      </div>

      <div className="flex space-x-5">
        <label>
          Status:
          <Select
            isMulti
            name="status"
            options={statusOptions}
            value={statusOptions.filter((option) =>
              formData.status?.includes(option.value)
            )}
            onChange={(selected) => handleMultiSelectChange(selected, "status")}
          />
        </label>

        <label>
          Last Status:
          <Select
            isMulti
            name="lastStatus"
            options={lastStatusOptions}
            value={lastStatusOptions.filter((option) =>
              formData.lastStatus?.includes(option.value)
            )}
            onChange={(selected) =>
              handleMultiSelectChange(selected, "lastStatus")
            }
          />
        </label>

        <label>
          Type:
          <Select
            isMulti
            name="type"
            options={typeOptions}
            value={typeOptions.filter((option) =>
              formData.type?.includes(option.value)
            )}
            onChange={(selected) => handleMultiSelectChange(selected, "type")}
          />
        </label>
      </div>

      <div className="flex justify-between py-5">
        <button
          type="submit"
          className="flex justify-center bg-black px-5 rounded-3xl text-white py-2 font-semibold"
        >
          Apply Filters
        </button>

        <ExportCSVButton />
      </div>
    </form>
  );
};

export default FilterForm;
