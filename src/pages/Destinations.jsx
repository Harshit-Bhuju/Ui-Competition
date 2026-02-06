import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Navigation as NavIcon,
  Map as MapIcon,
  Zap,
  Award,
  ShoppingBag,
  CheckCircle2,
  Clock,
  Compass,
  ArrowRight,
  LocateFixed,
  ExternalLink,
  Search,
  Filter,
  Star,
  Info,
} from "lucide-react";
import toast from "react-hot-toast";
import PageTransition from "../components/layout/PageTransition";
import Button from "../components/ui/Button";
import ScrollReveal from "../components/animations/ScrollReveal";

// Leaflet Components
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
  Circle,
  Polyline,
} from "react-leaflet";
import L from "leaflet";

// Fix for default Leaflet icon issues
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Custom Icons
const createCustomIcon = (emoji, color = "#8B5CF6") =>
  L.divIcon({
    html: `<div style="font-size: 24px; background: white; border-radius: 50%; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border: 3px solid ${color}; box-shadow: 0 4px 15px rgba(0,0,0,0.2); transition: transform 0.2s" class="hover:scale-110">${emoji}</div>`,
    className: "",
    iconSize: [44, 44],
    iconAnchor: [22, 44],
  });

const collectibleIcon = L.divIcon({
  html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-10 h-10 bg-primary/40 rounded-full animate-ping"></div>
          <div class="w-6 h-6 bg-gradient-to-br from-primary to-purple-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[10px] text-white font-bold">✨</div>
         </div>`,
  className: "",
});

const userIcon = L.divIcon({
  html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-pulse"></div>
          <div class="absolute w-8 h-8 bg-blue-500/40 rounded-full animate-ping"></div>
          <div class="w-4 h-4 bg-white rounded-full border-[3px] border-blue-600 shadow-xl z-10"></div>
         </div>`,
  className: "",
});

// Large dataset of mock wellness spots
const baseDestinations = [
  {
    id: 1,
    name: "Serenity Park",
    type: "Nature",
    description: "Old oaks and winding paths.",
    petals: 100,
    icon: "🌳",
    offset: [0.005, 0.005],
  },
  {
    id: 2,
    name: "The Zen Library",
    type: "Study",
    description: "Whisper-quiet zones.",
    petals: 80,
    icon: "📚",
    offset: [-0.004, 0.008],
  },
  {
    id: 3,
    name: "Skyline Garden",
    type: "Nature",
    description: "Rooftop floral escape.",
    petals: 120,
    icon: "🌅",
    offset: [0.007, -0.002],
  },
  {
    id: 4,
    name: "Golden Matcha Bar",
    type: "Refuel",
    description: "Premium organic teas.",
    petals: 50,
    icon: "🍵",
    offset: [-0.002, -0.005],
  },
  {
    id: 5,
    name: "Quiet Corner Bookstore",
    type: "Culture",
    description: "Hidden reading nooks.",
    petals: 90,
    icon: "📖",
    offset: [0.003, -0.008],
  },
  {
    id: 6,
    name: "River Walk",
    type: "Nature",
    description: "Soothing water sounds.",
    petals: 150,
    icon: "🌊",
    offset: [-0.008, 0.003],
  },
  {
    id: 7,
    name: "Lotus Yoga Studio",
    type: "Wellness",
    description: "Guided meditation sessions.",
    petals: 200,
    icon: "🧘",
    offset: [0.009, 0.009],
  },
  {
    id: 8,
    name: "Artisanal Pottery",
    type: "Activity",
    description: "Hands-on creative therapy.",
    petals: 180,
    icon: "🏺",
    offset: [-0.006, -0.006],
  },
  {
    id: 9,
    name: "Community Garden",
    type: "Social",
    description: "Plant with neighbors.",
    petals: 110,
    icon: "🌱",
    offset: [0.001, 0.012],
  },
  {
    id: 10,
    name: "Urban Gazebo",
    type: "Quiet Zone",
    description: "A patch of calm in the city.",
    petals: 70,
    icon: "🏛️",
    offset: [-0.01, 0.005],
  },
];

const coupons = [
  {
    id: 1,
    name: "Free Matcha Latte",
    shop: "Golden Matcha",
    cost: 300,
    icon: "🍵",
  },
  {
    id: 2,
    name: "20% Off SoulFlow",
    shop: "SoulFlow Studio",
    cost: 500,
    icon: "🧘",
  },
  {
    id: 3,
    name: "Free Zen Notebook",
    shop: "Corner Books",
    cost: 400,
    icon: "📓",
  },
  {
    id: 4,
    name: "Organic Fruit Basket",
    shop: "Health Nut",
    cost: 600,
    icon: "🧺",
  },
  {
    id: 5,
    name: "1-Hour Studio Rent",
    shop: "MindStudio",
    cost: 1200,
    icon: "🎨",
  },
];

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const MapFollower = ({ coords, follow, setFollow }) => {
  const map = useMap();

  useMapEvents({
    dragstart: () => {
      setFollow(false);
    },
    zoomstart: () => {
      setFollow(false);
    },
  });

  useEffect(() => {
    if (coords && follow) {
      map.setView(coords, map.getZoom(), { animate: true });
    }
  }, [coords, follow, map]);
  return null;
};

const Destinations = () => {
  const [stressLevel, setStressLevel] = useState(80);
  const [petals, setPetals] = useState(
    () => parseInt(localStorage.getItem("mindbloom_petals")) || 500,
  );
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState([27.7172, 85.324]);
  const [destinations, setDestinations] = useState([]);
  const [collectibles, setCollectibles] = useState([]);
  const [activeQuest, setActiveQuest] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showStore, setShowStore] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [followUser, setFollowUser] = useState(true);
  const watchId = useRef(null);

  useEffect(() => {
    localStorage.setItem("mindbloom_petals", petals.toString());
  }, [petals]);

  // Geolocation & Real-time Tracking
  useEffect(() => {
    if ("geolocation" in navigator) {
      watchId.current = navigator.geolocation.watchPosition(
        (pos) => {
          const uLat = pos.coords.latitude;
          const uLng = pos.coords.longitude;
          const newCoords = [uLat, uLng];

          setUserLocation(newCoords);

          setDestinations((prev) => {
            if (prev.length === 0) {
              return baseDestinations.map((d) => ({
                ...d,
                coords: [uLat + d.offset[0], uLng + d.offset[1]],
              }));
            }
            return prev;
          });

          setCollectibles((prev) => {
            if (prev.length === 0) {
              return Array.from({ length: 5 }).map((_, i) => ({
                id: `c-${i}-${Date.now()}`,
                coords: [
                  uLat + (Math.random() - 0.5) * 0.01,
                  uLng + (Math.random() - 0.5) * 0.01,
                ],
                value: 20,
              }));
            }
            return prev;
          });
        },
        (err) => {
          console.error("Location error:", err);
          toast.error("GPS error. Grant permission for real-time tracking.");
          // Fallback if needed
          if (!userLocation) {
            setDestinations(
              baseDestinations.map((d) => ({
                ...d,
                coords: [
                  mapCenter[0] + d.offset[0],
                  mapCenter[1] + d.offset[1],
                ],
              })),
            );
          }
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 },
      );
    }
    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
    };
  }, []);

  // Periodic Collectible Spawning
  useEffect(() => {
    const interval = setInterval(() => {
      if (userLocation && collectibles.length < 8) {
        setCollectibles((prev) => [
          ...prev,
          {
            id: `c-${Date.now()}`,
            coords: [
              userLocation[0] + (Math.random() - 0.5) * 0.015,
              userLocation[1] + (Math.random() - 0.5) * 0.015,
            ],
            value: 25,
          },
        ]);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [userLocation, collectibles]);

  useEffect(() => {
    if (userLocation && activeQuest) {
      const d = calculateDistance(
        userLocation[0],
        userLocation[1],
        activeQuest.coords[0],
        activeQuest.coords[1],
      );
      setIsNear(d < 150);
    }
  }, [userLocation, activeQuest]);

  const handleCollect = (id, value) => {
    setCollectibles((prev) => prev.filter((c) => c.id !== id));
    setPetals((prev) => prev + value);
    toast.success(`+${value} Petals found!`, { icon: "✨", duration: 2000 });
  };

  const startQuest = (dest) => {
    setActiveQuest(dest);
    toast.success(`Heading to ${dest.name}`, { icon: "🗺️" });
  };

  const completeQuest = () => {
    setIsSimulating(true);
    toast.loading("Verifying location...", { duration: 1000 });
    setTimeout(() => {
      setPetals((p) => p + activeQuest.petals);
      setStressLevel((s) => Math.max(10, s - 30));
      setIsSimulating(false);
      toast.success(`Quest Completed! Earned ${activeQuest.petals} Petals.`);
      setActiveQuest(null);
    }, 1000);
  };

  const filteredDestinations = destinations.filter(
    (d) =>
      (selectedCategory === "All" || d.type === selectedCategory) &&
      d.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <PageTransition>
      <div className="min-h-screen pt-28 pb-20 px-4 md:px-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          {/* Dashboard Header */}
          <header className="flex flex-col lg:flex-row justify-between mb-8 sm:mb-10 gap-6 sm:gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                <div className="bg-primary/10 p-1.5 sm:p-2 rounded-xl">
                  <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h1 className="text-xl sm:text-2xl md:text-5xl font-bold font-display tracking-tight text-slate-900 line-clamp-1">
                  Mindful Explorer
                </h1>
              </div>
              <p className="text-xs sm:text-base text-slate-500 font-medium">
                A real-world playground for your peace of mind.
              </p>
            </div>

            <div className="flex flex-row items-center gap-3 sm:gap-4 lg:gap-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white px-3 py-2.5 sm:px-6 sm:py-4 rounded-xl sm:rounded-[1.5rem] border border-slate-200 shadow-sm flex items-center gap-2 sm:gap-4 flex-1 sm:flex-none">
                <div className="w-7 h-7 sm:w-10 sm:h-10 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
                  <Award className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-amber-500" />
                </div>
                <div className="min-w-0">
                  <div className="text-[7px] sm:text-[10px] uppercase font-bold text-slate-400 truncate">
                    Total Petals
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-slate-900 leading-none">
                    {petals}
                  </div>
                </div>
              </motion.div>

              <Button
                onClick={() => setShowStore(true)}
                className="bg-slate-900 text-white hover:bg-black h-12 sm:h-16 px-4 sm:px-8 rounded-xl sm:rounded-[1.5rem] text-sm sm:text-lg font-bold gap-2 sm:gap-3 shadow-lg group flex-1 sm:flex-none">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />{" "}
                Store
              </Button>
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Map Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="relative aspect-square sm:aspect-[4/3] md:aspect-[16/9] min-h-[350px] sm:min-h-[500px] rounded-[1.5rem] sm:rounded-[2.5rem] bg-white border-4 border-white shadow-xl overflow-hidden z-0 ring-1 ring-slate-200">
                <MapContainer
                  center={mapCenter}
                  zoom={16}
                  style={{
                    height: "100%",
                    width: "100%",
                    borderRadius: "1.2rem",
                  }}>
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution="&copy; OpenStreetMap"
                  />
                  <MapFollower
                    coords={userLocation}
                    follow={followUser}
                    setFollow={setFollowUser}
                  />

                  {userLocation && (
                    <Marker position={userLocation} icon={userIcon} />
                  )}

                  {destinations.map((d) => (
                    <Marker
                      key={d.id}
                      position={d.coords}
                      icon={createCustomIcon(d.icon)}
                      eventHandlers={{ click: () => startQuest(d) }}>
                      <Popup className="custom-popup">
                        <div className="p-1 max-w-[180px]">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="text-xl">{d.icon}</div>
                            <h3 className="font-bold text-slate-900 leading-tight">
                              {d.name}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-500 mb-3">
                            {d.description}
                          </p>
                          <Button
                            onClick={() => startQuest(d)}
                            className="w-full text-xs h-8 py-0 rounded-lg">
                            Start Journey
                          </Button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  {collectibles.map((c) => (
                    <Marker
                      key={c.id}
                      position={c.coords}
                      icon={collectibleIcon}
                      eventHandlers={{
                        click: () => handleCollect(c.id, c.value),
                      }}
                    />
                  ))}

                  {activeQuest && (
                    <>
                      <Circle
                        center={activeQuest.coords}
                        radius={150}
                        fillColor={isNear ? "#10B981" : "#8B5CF6"}
                        fillOpacity={0.15}
                        color={isNear ? "#059669" : "#7C3AED"}
                        weight={2}
                        dashArray="5, 10"
                      />
                      {userLocation && (
                        <Polyline
                          positions={[userLocation, activeQuest.coords]}
                          color="#8B5CF6"
                          weight={1}
                          opacity={0.4}
                          dashArray="10, 10"
                        />
                      )}
                    </>
                  )}
                </MapContainer>

                <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-[1000] space-y-3">
                  <button
                    onClick={() => {
                      setFollowUser(true);
                      if (userLocation) setMapCenter(userLocation);
                    }}
                    className={`p-3 sm:p-4 rounded-xl sm:rounded-[1.2rem] shadow-xl border transition-all active:scale-95 group ${followUser ? "bg-primary text-white border-primary" : "bg-white/95 backdrop-blur text-primary border-slate-200 hover:bg-slate-50"}`}>
                    <LocateFixed
                      className={`w-5 h-5 sm:w-6 sm:h-6 ${followUser ? "animate-pulse" : "group-hover:rotate-45 transition-transform"}`}
                    />
                  </button>
                </div>

                {/* Tracking HUD Overlay */}
                <AnimatePresence>
                  {activeQuest && (
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 50, opacity: 0 }}
                      className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-[1000]">
                      <div className="bg-white/95 backdrop-blur-2xl p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-slate-200 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 overflow-hidden">
                        <div className="absolute top-0 left-0 w-1.5 sm:w-2 h-full bg-primary" />
                        <div className="flex gap-3 sm:gap-4 items-center flex-1 w-full sm:w-auto">
                          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-slate-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-inner border border-slate-200 shrink-0">
                            {activeQuest.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                              <span className="text-[8px] sm:text-[10px] uppercase font-black text-primary tracking-widest bg-primary/10 px-2 py-0.5 rounded-md">
                                Live Quest
                              </span>
                              {isNear && (
                                <span className="text-[8px] sm:text-[10px] uppercase font-black text-emerald-600 tracking-widest bg-emerald-100 px-2 py-0.5 rounded-md">
                                  Reached
                                </span>
                              )}
                            </div>
                            <h3 className="text-base sm:text-xl font-bold text-slate-900 truncate">
                              {activeQuest.name}
                            </h3>
                          </div>
                        </div>

                        <div className="flex gap-2 sm:gap-3 w-full md:w-auto mt-2 sm:mt-0">
                          <button
                            onClick={() =>
                              window.open(
                                `https://www.google.com/maps/dir/?api=1&destination=${activeQuest.coords[0]},${activeQuest.coords[1]}`,
                                "_blank",
                              )
                            }
                            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 sm:gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-bold transition-all text-xs sm:text-sm">
                            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />{" "}
                            Waypoint
                          </button>
                          <Button
                            onClick={completeQuest}
                            disabled={!isNear || isSimulating}
                            className={`flex-1 md:flex-none px-6 sm:px-10 h-11 sm:h-14 rounded-lg sm:rounded-xl font-black text-white shadow-xl transition-all text-xs sm:text-base ${isNear ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200" : "bg-slate-200 text-slate-400 cursor-not-allowed border-none"}`}>
                            {isSimulating ? "Syncing..." : "Collect Points"}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Stress Visualizer (Simulation Only) */}
              <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`p-4 rounded-2xl ${stressLevel > 60 ? "bg-red-50 text-red-500 animate-pulse" : "bg-emerald-50 text-emerald-500"}`}>
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">
                      Hormone Balance Simulation
                    </h4>
                    <p className="text-sm text-slate-500 font-medium">
                      Stress level:{" "}
                      <span className="font-bold">{stressLevel}%</span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  {[85, 30].map((val) => (
                    <button
                      key={val}
                      onClick={() => setStressLevel(val)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs border transition-all ${val > 60 ? "border-red-100 text-red-600 hover:bg-red-50" : "border-emerald-100 text-emerald-600 hover:bg-emerald-50"}`}>
                      Simulate {val > 60 ? "Peak Stress" : "Perfect Calm"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <aside className="lg:col-span-4 space-y-6">
              <ScrollReveal>
                <div className="bg-white p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-slate-200 shadow-sm min-h-auto lg:min-h-[500px] flex flex-col">
                  <div className="relative mb-5 sm:mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Find sanctuary..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 border-none rounded-xl sm:rounded-2xl h-11 sm:h-14 pl-11 sm:pl-12 pr-4 text-slate-900 font-medium placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 transition-all shadow-inner text-sm sm:text-base"
                    />
                  </div>

                  <div className="flex gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 scrollbar-hide">
                    {[
                      "All",
                      "Nature",
                      "Quiet Zone",
                      "Study",
                      "Wellness",
                      "Refuel",
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold transition-all border shrink-0 ${selectedCategory === cat ? "bg-primary text-white border-primary shadow-lg shadow-primary/30" : "bg-white text-slate-500 border-slate-100 hover:border-slate-200"}`}>
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto max-h-[300px] sm:max-h-[400px] pr-2 scrollbar-thin">
                    {filteredDestinations.length > 0 ? (
                      filteredDestinations.map((d) => (
                        <motion.div
                          layout
                          key={d.id}
                          onClick={() => startQuest(d)}
                          className="group cursor-pointer p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-transparent hover:border-slate-100 hover:bg-slate-50/50 transition-all active:scale-[0.98]">
                          <div className="flex gap-3 sm:gap-4">
                            <div className="text-xl sm:text-2xl w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg sm:rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                              {d.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start mb-0.5 sm:mb-1 gap-2">
                                <h3 className="font-bold text-slate-900 text-sm sm:text-base transition-colors group-hover:text-primary truncate">
                                  {d.name}
                                </h3>
                                <span className="text-[8px] sm:text-[10px] font-black text-primary bg-primary/5 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md shrink-0">
                                  +{d.petals} P
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] sm:text-xs">
                                <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                <span className="truncate">{d.type}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 opacity-40">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                          <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <p className="text-xs sm:text-sm font-bold">
                          No trails found
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-100">
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-900 rounded-xl sm:rounded-2xl text-white">
                      <Info className="w-4 h-4 sm:w-5 sm:h-5 text-primary-300 shrink-0 mt-0.5" />
                      <p className="text-[10px] sm:text-xs text-slate-300 leading-relaxed">
                        <strong>Live Rewards:</strong> Collect "Petal Blooms"
                        while walking to boost your score without visiting a
                        quest target.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>

        {/* Improved Redemtion Modal */}
        <AnimatePresence>
          {showStore && (
            <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowStore(false)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative bg-[#F8FAFC] w-full max-w-2xl rounded-[1.5rem] sm:rounded-[3rem] shadow-2xl overflow-hidden border border-white/20">
                <div className="p-6 md:p-12">
                  <header className="flex justify-between items-start mb-8 sm:mb-12">
                    <div className="pr-12 sm:pr-0">
                      <h2 className="text-xl sm:text-3xl font-black font-display text-slate-900 flex items-center gap-2 sm:gap-3">
                        Petal Exchange
                      </h2>
                      <p className="text-xs sm:text-base text-slate-500 mt-1 sm:mt-2 font-medium">
                        Real-world tranquilizer for your digital points.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowStore(false)}
                      className="p-2 sm:p-4 bg-white rounded-full hover:bg-slate-100 transition-colors border border-slate-100 text-slate-400 hover:text-slate-900 shadow-sm absolute right-6 top-6 sm:relative sm:right-0 sm:top-0">
                      <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6" />
                    </button>
                  </header>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-h-[60vh] sm:max-h-[450px] overflow-y-auto pr-1 sm:pr-2 scrollbar-thin">
                    {coupons.map((coupon) => (
                      <div
                        key={coupon.id}
                        className="p-4 sm:p-6 rounded-xl sm:rounded-[2rem] border border-slate-100 bg-white hover:border-primary/30 hover:shadow-xl transition-all flex flex-col justify-between group">
                        <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-8">
                          <div className="text-2xl sm:text-4xl w-12 h-12 sm:w-16 sm:h-16 bg-slate-50 rounded-lg sm:rounded-2xl flex items-center justify-center group-hover:bg-primary/5 transition-colors shrink-0">
                            {coupon.icon}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-black text-slate-900 leading-tight text-sm sm:text-base truncate">
                              {coupon.name}
                            </h3>
                            <p className="text-[10px] sm:text-sm font-bold text-primary mt-0.5 sm:mt-1 truncate">
                              {coupon.shop}
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="text-lg sm:text-xl font-black text-slate-900">
                            {coupon.cost}
                            <span className="text-[10px] sm:text-xs text-slate-400 font-bold ml-1">
                              P
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              if (petals >= coupon.cost) {
                                setPetals((p) => p - coupon.cost);
                                toast.success("Redeemed! Check email.");
                              } else toast.error("Need more petals");
                            }}
                            disabled={petals < coupon.cost}
                            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-black text-[10px] sm:text-xs transition-all ${petals >= coupon.cost ? "bg-slate-900 text-white hover:bg-black shadow-lg shadow-slate-200" : "bg-slate-100 text-slate-300 cursor-not-allowed"}`}>
                            Redeem
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default Destinations;
