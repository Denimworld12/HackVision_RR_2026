import React, { useState, useEffect } from "react";

const AppBar = ({
  activeItem,
  toggleSidebar,
  language,
  toggleLanguage,
  farmerData,
  onLogout,
}) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => setShowLogoutConfirm(true);
  const confirmLogout = () => {
    if (onLogout) onLogout();
    setShowLogoutConfirm(false);
  };
  const cancelLogout = () => setShowLogoutConfirm(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && showLogoutConfirm) cancelLogout();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [showLogoutConfirm]);

  const getFarmerInitials = () => {
    if (!farmerData?.name) return "F";
    const names = farmerData.name.split(" ");
    return names.length >= 2 
      ? (names[0][0] + names[1][0]).toUpperCase() 
      : names[0].slice(0, 2).toUpperCase();
  };

  const getPageTitle = (item) => {
    const titles = {
      en: { dashboard: "Agriti", crops: "Crop Prediction", weather: "Weather Forecast", analytics: "Market Prices", "disease-detector": "Disease Detector", chatbot: "AgriBot Assistant", irrigation: "Irrigation", livestock: "Livestock Management", inventory: "Inventory Management", reports: "Schemes", settings: "Settings" },
      hi: { dashboard: "डैशबोर्ड", crops: "फसल भविष्यवाणी", weather: "मौसम पूर्वानुमान", analytics: "बाजार भाव", "disease-detector": "रोग डिटेक्टर", chatbot: "कृषि सहायक", irrigation: "सिंचाई", livestock: "पशुधन प्रबंधन", inventory: "इन्वेंट्री प्रबंधन", reports: "योजनाएं", settings: "सेटिंग्स" },
      ml: { dashboard: "ഡാഷ്ബോർഡ്", crops: "വിള പ്രവചനം", weather: "കാലാവസ്ഥ പ്രവചനം", analytics: "വിപണി വിലകൾ", "disease-detector": "രോഗ നിർണയം", chatbot: "കൃഷി സഹായി", irrigation: "ജലസേചനം", livestock: "കന്നുകാലി പരിപാലനം", inventory: "ഇൻവെന്ററി മാനേജ്മെന്റ്", reports: "പദ്ധതികൾ", settings: "ക്രമീകരണങ്ങൾ" },
    };
    return titles[language]?.[item] || "AgriDash";
  };

  const getPageIcon = (item) => {
    const icons = {
      dashboard: "dashboard",
      crops: "agriculture",
      weather: "wb_sunny",
      analytics: "trending_up",
      "disease-detector": "biotech",
      chatbot: "smart_toy",
      irrigation: "water_drop",
      livestock: "pets",
      inventory: "inventory_2",
      reports: "verified",
      settings: "settings",
    };
    return icons[item] || "potted_plant";
  };

  return (
    <div data-theme="lemonade" className="bg-base-100 border-b border-base-300 px-6 py-3 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center justify-between">
        
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="btn btn-ghost btn-circle"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-xl text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">{getPageIcon(activeItem)}</span>
            </div>
            <div>
              <h1 className="text-xl font-black text-base-content leading-tight">
                {getPageTitle(activeItem)}
              </h1>
              <p className="text-[10px] uppercase font-bold tracking-wider opacity-50">
                {language === "ml" ? "കൈകാര്യം ചെയ്യുക" : language === "hi" ? "प्रबंधन करें" : "Management Portal"}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          
          {/* Language Toggle */}
          <button 
            onClick={toggleLanguage}
            className="btn btn-sm btn-outline border-base-300 gap-2 normal-case"
          >
            <span className="material-symbols-outlined text-sm text-primary">translate</span>
            <span className="text-xs font-bold">
              {language === "en" ? "हिंदी" : language === "hi" ? "മലയാളം" : "English"}
            </span>
          </button>

          {/* Notifications */}
          <div className="indicator">
            <span className="indicator-item badge badge-primary badge-xs"></span> 
            <button className="btn btn-ghost btn-circle btn-sm">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>

          {/* Profile Section */}
          <div className="flex items-center gap-3 pl-4 border-l border-base-300">
            <div className="hidden md:block text-right">
              <p className="text-sm font-black text-base-content leading-none">
                {farmerData?.name || "Farmer"}
              </p>
              <p className="text-[10px] font-bold opacity-50 flex items-center justify-end gap-1">
                <span className="material-symbols-outlined text-[12px]">location_on</span>
                {farmerData?.district || "India"}
              </p>
            </div>
            
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content rounded-full w-10">
                <span className="font-bold">{getFarmerInitials()}</span>
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="btn btn-error btn-sm btn-square btn-outline border-none"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="modal modal-open">
          <div className="modal-box max-w-sm text-center">
            <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl">logout</span>
            </div>
            <h3 className="font-black text-xl">
              {language === "ml" ? "പുറത്തുകടക്കുക?" : language === "hi" ? "लॉग आउट करें?" : "Confirm Logout"}
            </h3>
            <p className="py-4 text-sm opacity-70">
              {language === "ml" 
                ? "നിങ്ങൾ ലോഗ് ഔട്ട് ചെയ്യാൻ ആഗ്രഹിക്കുന്നുണ്ടോ?" 
                : language === "hi" 
                ? "क्या आप लॉग आउट करना चाहते हैं?" 
                : "Are you sure you want to end your session?"}
            </p>
            <div className="modal-action grid grid-cols-2 gap-3">
              <button className="btn btn-ghost border-base-300" onClick={cancelLogout}>
                {language === "ml" ? "റദ്ദാക്കുക" : language === "hi" ? "रद्द करें" : "Cancel"}
              </button>
              <button className="btn btn-error font-bold" onClick={confirmLogout}>
                {language === "ml" ? "ലോഗ് ഔട്ട്" : language === "hi" ? "लॉग आउट" : "Logout"}
              </button>
            </div>
          </div>
          <div className="modal-backdrop bg-black/50" onClick={cancelLogout}></div>
        </div>
      )}
    </div>
  );
};

export default AppBar;