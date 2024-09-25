/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

/* global google */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import { Library } from "@googlemaps/js-api-loader";
import { useJsApiLoader } from "@react-google-maps/api";
import { Input } from "@components/ui/input";
import { toast } from "react-toastify";

type PlacesProps = {
  onAddressSelect: (addressComponents: {
    lat: number;
    lng: number;
    city: string;
    streetNumber: string;
    streetName: string;
    streetSuffix: string;
    zip: string;
    neighborhood: string;
  }) => void;
};

const libs: Library[] = ["places"];

const Places = ({ onAddressSelect }: PlacesProps) => {
  const [autoComplete, setAutoComplete] =
    useState<google.maps.places.Autocomplete | null>(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    libraries: libs,
  });

  const placeAutoCompleteRef = useRef<HTMLInputElement>(null);
  const listenerRef = useRef<google.maps.MapsEventListener | null>(null);

  useEffect(() => {
    if (isLoaded) {
      const gAutoComplete = new google.maps.places.Autocomplete(
        placeAutoCompleteRef.current as HTMLInputElement,
        {
          fields: [
            "formatted_address",
            "geometry",
            "name",
            "place_id",
            "address_components",
          ],
          componentRestrictions: {
            country: ["ca"],
          },
        }
      );

      setAutoComplete(gAutoComplete);
    }
  }, [isLoaded]);

  useEffect(() => {
    if (autoComplete) {
      if (listenerRef.current) {
        google.maps.event.removeListener(listenerRef.current);
      }

      listenerRef.current = autoComplete.addListener(
        "place_changed",
        async () => {
          const place = autoComplete.getPlace();

          if (!place.address_components) {
            toast.error("No address components available");
            return;
          }

          const position = place.geometry?.location;
          const addressComponents = place.address_components;
          const placeId = place.place_id;

          if (position && addressComponents && placeId) {
            const lat = position.lat();
            const lng = position.lng();

            const streetNumber =
              addressComponents.find((c) => c.types.includes("street_number"))
                ?.long_name || "";
            const routeComponent =
              addressComponents.find((c) => c.types.includes("route"))
                ?.long_name || "";
            const [streetName, streetSuffix] = routeComponent.split(" ");
            const postalCode =
              addressComponents.find((c) => c.types.includes("postal_code"))
                ?.long_name || "";
            const city =
              addressComponents.find((comp) => comp.types.includes("locality"))
                ?.long_name || "";

            try {
              const neighborhood = await getNeighborhoodFromPlaceId(placeId);

              if (neighborhood === "Neighborhood not found") {
                toast.warn("Neighborhood not found for the given address.", {
                  position: "bottom-left",
                });
              }

              onAddressSelect({
                lat,
                lng,
                city,
                streetNumber,
                streetName,
                streetSuffix,
                zip: postalCode,
                neighborhood,
              });
            } catch (error) {
              toast.error("Error fetching neighborhood details.", {
                position: "bottom-left",
              });
            }
          }
        }
      );

      return () => {
        if (listenerRef.current) {
          google.maps.event.removeListener(listenerRef.current);
        }
      };
    }
  }, [autoComplete, onAddressSelect]);

  const getNeighborhoodFromPlaceId = async (placeId: string) => {
    const response = await fetch(`/api/getPlaceDetails?placeId=${placeId}`);
    const data = await response.json();

    if (data.status === "OK") {
      const addressComponents = data.result.address_components;

      const neighborhoodComponent = addressComponents.find((component: any) =>
        component.types.includes("neighborhood")
      );
      return neighborhoodComponent
        ? neighborhoodComponent.long_name
        : "Neighborhood not found";
    } else {
      throw new Error("Error fetching place details");
    }
  };

  return (
    <div>
      <Input ref={placeAutoCompleteRef} />
    </div>
  );
};

export default Places;
