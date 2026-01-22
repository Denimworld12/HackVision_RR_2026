import { ChatProvider } from "../hooks/useChat";
import MainChatbot from "./chatbot/main";
const Dashboard = ({ language = "en" }) => {

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="px-6 pt-6 pb-4 bg-white border-b border-emerald-100 shadow-sm">
        <h1 className="text-4xl font-bold text-emerald-900 mb-2">
          {language === "ml"
            ? "Agriti - നിങ്ങളോടൊപ്പം കാർഷിക"
            : language === "hi"
            ? "Agriti - आपके साथ कृषि"
            : "Agriti - Your Agricultural Assistant"}
        </h1>
        <p className="text-lg text-emerald-700">
          {language === "ml"
            ? "Agriti ഉമ്മയുമായി സംസാരിക്കുക"
            : language === "hi"
            ? "Agriti के साथ चैट करें"
            : "Chat with Agriti"}
        </p>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatProvider>
          <MainChatbot />
        </ChatProvider>
      </div>
    </div>

  );
};

export default Dashboard;
