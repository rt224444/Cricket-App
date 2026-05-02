import React, { useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { Search, MapPin, Navigation, Info } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const defaultCenter = {
  lat: 28.6139,
  lng: 77.2090 // New Delhi as default
};

const mockPlaygrounds = [
  { id: 1, name: "Shivaji Park Gally", lat: 28.6150, lng: 77.2100, matches: 2, status: "Active" },
  { id: 2, name: "Block C Parking Ground", lat: 28.6100, lng: 77.2050, matches: 0, status: "Available" },
  { id: 3, name: "Sector 4 Railway Ground", lat: 28.6200, lng: 77.2150, matches: 1, status: "Booking Required" },
];

const mapStyles = [
  {
    "elementType": "geometry",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [{ "color": "#000000" }]
  }
];

const GallyMap = () => {
  const [selected, setSelected] = useState(null);
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "" // User needs to provide this
  });

  if (loadError || !isLoaded) {
    return (
      <div className="relative w-full h-full bg-[#1a1a1c] flex flex-col items-center justify-center p-6 text-center">
        <div className="absolute inset-0 bg-[url('https://maps.gstatic.com/tactile/pane/default_geocode-2x.png')] opacity-10 grayscale invert"></div>
        <div className="glass p-8 max-w-md z-10 border-neon-green/30">
          <MapPin size={48} className="text-neon-green mb-4 mx-auto animate-bounce" />
          <h3 className="street-font text-2xl mb-4 text-white uppercase tracking-wider">Radar Interference</h3>
          <p className="text-text-muted mb-6">
            To unlock the live Gally Radar, please add your Google Maps API Key in <code className="text-neon-green">GallyMap.jsx</code>.
          </p>
          <div className="flex flex-col space-y-3">
             {mockPlaygrounds.map(pg => (
               <div key={pg.id} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/10 hover:border-neon-green transition-colors cursor-pointer">
                 <div className="text-left">
                   <div className="font-bold text-sm">{pg.name}</div>
                   <div className="text-[10px] text-neon-green uppercase font-bold">{pg.status}</div>
                 </div>
                 <Navigation size={16} className="text-text-muted" />
               </div>
             ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-6 left-6 right-6 z-10 flex space-x-4">
        <div className="flex-1 glass flex items-center px-4 py-2 border-white/10">
          <Search size={20} className="text-text-muted mr-3" />
          <input 
            type="text" 
            placeholder="Search nearby gully grounds..." 
            className="bg-transparent border-none outline-none text-white w-full text-sm"
          />
        </div>
        <button className="bg-neon-green text-black px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-neon-green-glow">
          LOCATE ME
        </button>
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={defaultCenter}
        zoom={14}
        options={{ styles: mapStyles, disableDefaultUI: true }}
      >
        {mockPlaygrounds.map(marker => (
          <Marker
            key={marker.id}
            position={{ lat: marker.lat, lng: marker.lng }}
            onClick={() => setSelected(marker)}
            icon={{
              path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
              fillColor: "#39ff14",
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: "#000",
              scale: 1.5
            }}
          />
        ))}

        {selected && (
          <InfoWindow
            position={{ lat: selected.lat, lng: selected.lng }}
            onCloseClick={() => setSelected(null)}
          >
            <div className="p-2 text-black min-w-[150px]">
              <h4 className="font-bold text-lg">{selected.name}</h4>
              <p className="text-sm">Matches today: {selected.matches}</p>
              <button className="mt-2 w-full bg-black text-white py-1 px-3 rounded text-xs font-bold uppercase tracking-widest">
                Join Match
              </button>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export default GallyMap;
