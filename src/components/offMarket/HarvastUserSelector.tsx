/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useCallback } from "react";
import Select from "react-select";
import debounce from "lodash.debounce";

interface OptionType {
  value: string;
  label: string;
}

interface HarvastUserSelectorProps {
  onUserSelect: (user: OptionType | null) => void;
}

const HarvastUserSelector: React.FC<HarvastUserSelectorProps> = ({
  onUserSelect,
}) => {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<OptionType[]>([]);
  const [selectedUser, setSelectedUser] = useState<OptionType | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchUsers = useCallback(
    debounce(async (name: string) => {
      if (!name) return;

      setLoading(true);
      try {
        const response = await fetch(`/api/agents?name=${name}`);
        const data = await response.json();

        const userOptions = data.map(
          (user: {
            firstName: string;
            lastName: string;
            uuid: string;
            email: string;
            phone: string;
          }) => ({
            value: user.uuid,
            label: `${user.firstName} ${user.lastName} (${
              user.email || user.phone
            })`,
            email: user.email,
          })
        );

        setUsers(userOptions);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    }, 500),
    []
  );

  const handleInputChange = (newValue: string) => {
    setQuery(newValue);
    fetchUsers(newValue);
  };

  const handleSelectChange = (selectedOption: OptionType | null) => {
    setSelectedUser(selectedOption);
    onUserSelect(selectedOption);
  };

  return (
    <div className="w-1/2 py-3">
      <label>
        Select User:
        <Select
          inputValue={query}
          onInputChange={handleInputChange}
          value={selectedUser}
          options={users}
          onChange={handleSelectChange}
          placeholder="Enter user name"
          isClearable
          isSearchable
          isLoading={loading}
        />
      </label>
    </div>
  );
};

export default HarvastUserSelector;
