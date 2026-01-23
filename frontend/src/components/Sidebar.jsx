import React from "react";

const Sidebar = ({
  activeItem,
  setActiveItem,
  isCollapsed,
  language = "en",
}) => {
  const [location, setLocation] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const fetchLocation = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
          setIsLoading(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocation({ error: "Unable to fetch location" });
          setIsLoading(false);
        }
      );
    } else {
      setLocation({ error: "Geolocation not supported" });
      setIsLoading(false);
    }
  };

  const menuItems = [
    { id: "dashboard", name: { en: "Dashboard", hi: "डैशबोर्ड", ml: "ഡാഷ്ബോർഡ്" }, icon: "dashboard" },
    { id: "crops", name: { en: "Crop Prediction", hi: "फसल भविष्यवाणी", ml: "വിള പ്രവചനം" }, icon: "agriculture" },
    { id: "weather", name: { en: "Weather Forecast", hi: "मौसम पूर्वानुमान", ml: "കാലാവസ്ഥ പ്രവചനം" }, icon: "thermostat" },
    { id: "analytics", name: { en: "Market Prices", hi: "बाजार भाव", ml: "വിപണി വിലകൾ" }, icon: "trending_up" },
    { id: "disease-detector", name: { en: "Disease Detector", hi: "रोग डिटेक्टर", ml: "രോഗ നിർണയം" }, icon: "biotech" },
    // { id: "inventory", name: { en: "Inventory", hi: "इन्वेंट्री", ml: "ഇൻവെന്ററി" }, icon: "inventory_2" },
    { id: "reports", name: { en: "Schemes", hi: "योजनाएं", ml: "പദ്ധതികൾ" }, icon: "verified" },
    { id: "settings", name: { en: "Settings", hi: "सेटिंग्स", ml: "ക്രമീകരണങ്ങൾ" }, icon: "settings" },
  ];

  const getLabel = (item) => item.name[language] || item.name.en;

  return (
    <div
      data-theme="lemonade"
      /* Changed to a much deeper green for a professional dark look */
      className={`${isCollapsed ? "w-20" : "w-64"
        } bg-[#064e3b] text-white min-h-screen transition-all duration-300 flex flex-col shadow-2xl`}
    >
      {/* Brand Header */}
      <div className={`p-6 border-b border-white/10 ${isCollapsed ? "text-center" : ""}`}>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#bef264] text-3xl font-bold">
            potted_plant
          </span>
          {!isCollapsed && (
            <div>
              <h2 className="text-lg font-black text-white leading-tight tracking-tight">
                {language === "ml" ? "അഗ്രിഡാഷ്" : language === "hi" ? "एग्रीडैश" : "AgriDash"}
              </h2>
              <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#bef264]/80">
                {language === "ml" ? "കർഷകർ" : language === "hi" ? "किसान" : "Farmer Portal"}
              </p>
            </div>
          )}
        </div>

        {/* Location Section */}
        {!isCollapsed && (
          <div className="mt-6 bg-black/20 p-3 rounded-xl border border-white/10">
            <button
              onClick={fetchLocation}
              disabled={isLoading}
              /* Button stays light to contrast with the dark background */
              className="btn btn-sm btn-block gap-2 bg-[#bef264] hover:bg-[#a3e635] text-[#064e3b] border-none normal-case font-bold shadow-lg"
            >
              {isLoading ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : (
                <span className="material-symbols-outlined text-sm">my_location</span>
              )}
              <span className="text-xs">
                {language === "ml" ? "ലൊക്കേഷൻ" : language === "hi" ? "स्थान" : "Location"}
              </span>
            </button>

            {location && (
              <div className="mt-2 text-[10px] font-mono text-white/60 flex justify-between px-1">
                {location.error ? (
                  <span className="text-error/80">{location.error}</span>
                ) : (
                  <>
                    <span>{location.latitude?.toFixed(2)}°N</span>
                    <span>{location.longitude?.toFixed(2)}°E</span>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-6">
        <ul className="menu menu-md px-3 gap-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveItem(item.id)}
                /* Active state: Clean White background with Dark Green text */
                className={`flex items-center gap-4 py-3 rounded-xl transition-all duration-200 ${activeItem === item.id
                    ? "bg-white text-[#064e3b] font-bold shadow-lg scale-[1.02]"
                    : "hover:bg-white/10 text-white/70 hover:text-white"
                  } ${isCollapsed ? "justify-center px-0" : "px-4"}`}
                title={isCollapsed ? getLabel(item) : ""}
              >
                <span className={`material-symbols-outlined ${activeItem === item.id ? "text-[#064e3b]" : "text-inherit"}`}>
                  {item.icon}
                </span>
                {!isCollapsed && <span className="text-sm tracking-wide">{getLabel(item)}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Info */}
      {!isCollapsed && (
        <div className="p-4 border-t border-white/5 text-center">
          <p className="text-[9px] font-black uppercase text-white/20 tracking-[0.3em]">
            Krishi Saathi Platform
          </p>
        </div>
      )}
    </div>
  );
};

export default Sidebar;