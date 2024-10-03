'use client';

import React, { useRef } from 'react';
// import { Loader } from '@googlemaps/js-api-loader';

const Map = () => {
  const mapRef = useRef(null);

  // useEffect(() => {
  //   const initMap = async () => {
  //     const loader = new Loader({
  //       apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
  //       version: 'weekly',
  //     });

  //     const { Map } = await loader.importLibrary('maps');

  //     const position = {
  //       lat: 43.642693,
  //       lng: -79.3871189,
  //     };

  //     const mapOptions: google.maps.MapOptions = {
  //       center: position,
  //       zoom: 17,
  //     };

  //     const map = new Map(mapRef.current, mapOptions);
  //   };

  // initMap();
  // }, []);

  return <div style={{ height: '400px' }} ref={mapRef} />;
};

export default Map;
