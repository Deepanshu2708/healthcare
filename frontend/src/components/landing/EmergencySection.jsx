import { useEffect, useState } from "react";
import {
  FiBell,
  FiPhoneCall,
  FiShield,
  FiArrowRight,
  FiClock,
  FiMapPin,
  FiNavigation,
} from "react-icons/fi";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";
import L from "leaflet";

const quickFeatures = [
  { title: "Live ETA", icon: FiClock },
  { title: "Profile Sharing", icon: FiShield },
  { title: "ER Alert", icon: FiBell },
];

const hospitalIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149060.png",
  iconSize: [34, 34],
  iconAnchor: [17, 34],
});

const ChangeMapView = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 14);
  }, [center, map]);

  return null;
};

const EmergencySection = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNearbyHospitals = async (lat, lng) => {
    try {
      const radius = 5000;

      const query = `
        [out:json];
        (
          node["amenity"="hospital"](around:${radius},${lat},${lng});
          way["amenity"="hospital"](around:${radius},${lat},${lng});
          relation["amenity"="hospital"](around:${radius},${lat},${lng});
          node["healthcare"="hospital"](around:${radius},${lat},${lng});
          way["healthcare"="hospital"](around:${radius},${lat},${lng});
        );
        out center;
      `;

      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query,
      });

      const data = await response.json();

      const hospitalData = data.elements
        .map((item) => ({
          id: item.id,
          name: item.tags?.name || "Nearby Hospital",
          lat: item.lat || item.center?.lat,
          lng: item.lon || item.center?.lon,
        }))
        .filter((item) => item.lat && item.lng)
        .slice(0, 20);

      setHospitals(hospitalData);
    } catch (error) {
      console.log("Hospital fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setUserLocation([23.2599, 77.4126]);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const liveLocation = [
          position.coords.latitude,
          position.coords.longitude,
        ];

        setUserLocation(liveLocation);
        fetchNearbyHospitals(liveLocation[0], liveLocation[1]);
      },
      () => {
        const fallbackLocation = [23.2599, 77.4126];
        setUserLocation(fallbackLocation);
        fetchNearbyHospitals(fallbackLocation[0], fallbackLocation[1]);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  return (
    <section id="emergency" className="bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-500 via-rose-600 to-pink-700 px-6 py-10 shadow-2xl shadow-red-200 sm:px-10 lg:px-14 lg:py-14">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-black/20 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                Live Emergency Network
              </div>

              <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Every second matters. We're built for them.
              </h2>

              <p className="mt-5 max-w-lg text-sm font-medium leading-7 text-white/90 sm:text-base">
                One tap alerts emergency care and shows nearby hospitals live
                on the map based on your current location.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {quickFeatures.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md ring-1 ring-white/15"
                    >
                      <Icon />
                      {item.title}
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-red-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <FiBell />
                  Activate SOS
                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/15 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/25">
                  <FiPhoneCall />
                  Call 108
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/20 p-3 shadow-2xl backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between px-2">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-white/90">
                    Nearest Hospitals
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    {loading
                      ? "Finding hospitals near you..."
                      : `${hospitals.length} hospitals found nearby`}
                  </p>
                </div>

                <span className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase text-white">
                  <FiNavigation />
                  Live Map
                </span>
              </div>

              <div className="h-[390px] overflow-hidden rounded-[1.5rem] bg-white">
                {userLocation && (
                  <MapContainer
                    center={userLocation}
                    zoom={14}
                    scrollWheelZoom={true}
                    className="h-full w-full"
                  >
                    <ChangeMapView center={userLocation} />

                    <TileLayer
                      attribution="OpenStreetMap"
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <Marker position={userLocation} icon={userIcon}>
                      <Popup>Your current location</Popup>
                    </Marker>

                    <Circle
                      center={userLocation}
                      radius={5000}
                      pathOptions={{
                        color: "red",
                        fillColor: "red",
                        fillOpacity: 0.08,
                      }}
                    />

                    {hospitals.map((hospital) => (
                      <Marker
                        key={hospital.id}
                        position={[hospital.lat, hospital.lng]}
                        icon={hospitalIcon}
                      >
                        <Popup>
                          <strong>{hospital.name}</strong>
                          <br />
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${hospital.lat},${hospital.lng}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Get Directions
                          </a>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10">
                <FiMapPin />
                Showing real nearby hospitals from live location
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;