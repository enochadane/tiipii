import React, { useEffect, useState } from "react";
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
    minListPrice: filters.minListPrice,
    maxListPrice: filters.maxListPrice,
    minBedrooms: filters.minBedrooms,
    status: filters.status,
    lastStatus: filters.lastStatus,
    type: filters.type,
    filterLast45Days: filters.filterLast45Days,
    sortBy: filters.sortBy,
    propertyType: filters.propertyType,
    neighborhood: filters.neighborhood,
  });

  const [neighborhoodOptions, setNeighborhoodOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [loadingNeighborhoods, setLoadingNeighborhoods] = useState(false);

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

  useEffect(() => {
    if (formData.city) {
      fetchNeighborhoods(formData.city);
    }
  }, [formData.city]);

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

  const propertyTypeOptions = [
    { value: "detached", label: "Detached" },
    { value: "semi-detached,semi-det condo", label: "Semi-Detached" },
    { value: "condo townhouse,att/row/twnhouse", label: "Townhouse" },
    { value: "condo apt", label: "Condo Apt" },
  ];

  const sortOptions = [
    { value: "listPriceAsc", label: "Price Ascending" },
    { value: "listPriceDesc", label: "Price Descending" },
    { value: "createdOnAsc", label: "Created On Ascending" },
    { value: "createdOnDesc", label: "Created On Descending" },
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

  const handleLast45DaysFilter = () => {
    const updatedValue = !formData.filterLast45Days;

    setFormData((prev) => ({
      ...prev,
      filterLast45Days: updatedValue,
    }));

    setFilters({
      ...filters,
      filterLast45Days: updatedValue,
      page: 1,
    });
  };

  const handleSortChange = (selectedOption: OptionType | null) => {
    if (selectedOption) {
      setFormData((prev) => ({
        ...prev,
        sortBy: selectedOption.value,
      }));

      setFilters({
        ...filters,
        sortBy: selectedOption.value,
        page: 1,
      });
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setFilters({ ...formData, page: 1 });
  };

  const resetFilters = () => {
    const resetData = {
      city: "",
      minListPrice: 1,
      maxListPrice: 100000000,
      minBedrooms: 0,
      status: [],
      lastStatus: [],
      type: [],
      filterLast45Days: false,
      sortBy: "updatedOnDesc",
      propertyType: [],
      neighborhood: [],
      page: 1,
    };
    setFormData(resetData);
    setFilters({ ...resetData, page: 1 });
    setNeighborhoodOptions([]);
  };

  return (
    <div className="flex py-5 px-5 md:px-10 xl:px-16">
      <form onSubmit={handleSubmit} className="w-1/2">
        <div className="w-1/2">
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

        <div className="w-1/2 pt-3">
          <label>
            Neighborhoods:
            {loadingNeighborhoods ? (
              <p>Loading neighborhoods...</p>
            ) : (
              <Select
                isMulti
                name="neighborhood"
                options={neighborhoodOptions}
                value={neighborhoodOptions.filter((option) =>
                  formData.neighborhood.includes(option.value)
                )}
                onChange={(selected) =>
                  handleMultiSelectChange(selected, "neighborhood")
                }
              />
            )}
          </label>
        </div>

        <div className="flex space-x-5 pt-5">
          <div className="w-1/2">
            <label>
              Min List Price:
              <input
                type="number"
                name="minListPrice"
                value={formData.minListPrice}
                onChange={handleInputChange}
                className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
              />
            </label>
          </div>

          <div className="w-1/2">
            <label>
              Max List Price:
              <input
                type="number"
                name="maxListPrice"
                value={formData.maxListPrice || ""}
                onChange={handleInputChange}
                className="p-1 w-full border border-gray-300 rounded-md shadow-sm"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col space-y-5 py-5">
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
              onChange={(selected) =>
                handleMultiSelectChange(selected, "status")
              }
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

        <div className="py-5 w-1/2">
          <label>
            Property Type:
            <Select
              isMulti
              name="propertyType"
              options={propertyTypeOptions}
              value={propertyTypeOptions.filter((option) =>
                formData.propertyType.includes(option.value)
              )}
              onChange={(selected) =>
                handleMultiSelectChange(selected, "propertyType")
              }
            />
          </label>
        </div>

        <div className="flex space-x-5 py-5">
          <button
            type="submit"
            className="flex justify-center bg-black px-5 rounded-3xl text-white py-2 font-semibold"
          >
            Apply Filters
          </button>

          <button
            type="button"
            className="flex justify-center bg-gray-500 px-5 rounded-3xl text-white py-2 font-semibold"
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>
      </form>

      <div className="flex flex-col justify-end items-end w-1/2">
        <div className="flex mt-5">
          <label className="flex space-x-3">
            <input
              type="checkbox"
              checked={formData.filterLast45Days}
              onChange={handleLast45DaysFilter}
            />
            <p>Filter Listings from Last 45 Days</p>
          </label>
        </div>

        <div className="py-5 w-1/2">
          <label>
            Sort By:
            <Select
              name="sortBy"
              options={sortOptions}
              value={sortOptions.find(
                (option) => option.value === formData.sortBy
              )}
              onChange={handleSortChange}
            />
          </label>
        </div>

        <ExportCSVButton />
      </div>
    </div>
  );
};

export default FilterForm;
