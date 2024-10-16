"use client";

import React from "react";

import ListingsPageComponent from "@components/listings/ListingsPageComponent";

const PropertiesPage = () => {
  return (
    <div className="flex flex-col h-auto items-center justify-between mt-[89px]">
      <div className="w-full items-center justify-between text-sm lg:flex">
        <ListingsPageComponent />
      </div>
    </div>
  );
};

export default PropertiesPage;
