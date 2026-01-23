import { useRef, useState, useEffect } from "react";
import { useChat } from "../../hooks/useChat";

const LANGUAGE_CONFIG = {
  en: {
    langCode: 'en-US',
    placeholder: 'Type a message or speak...',
    helpText: '💡 Speak and pause to auto-send',
    listening: 'Listening...',
    thinking: 'Processing...',
    ready: 'Ready',
    error: 'Error',
    sendButton: 'Send',
    noSpeechSupport: 'Speech recognition not supported in this browser.'
  },
  hi: {
    langCode: 'hi-IN',
    placeholder: 'संदेश लिखें या बोलें...',
    helpText: '💡 बोलें और रुकें - यह अपने आप भेजता है!',
    listening: 'सुन रहा हूँ...',
    thinking: 'सोच रहा हूँ...',
    ready: 'तैयार',
    error: 'त्रुटि',
    sendButton: 'भेजें',
    noSpeechSupport: 'वॉइस रिकग्निशन समर्थित नहीं है।'
  },
  ml: {
    langCode: 'ml-IN',
    placeholder: 'സന്ദേശം ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സംസാരിക്കുക...',
    helpText: '💡 സംസാരിക്കുക, പിന്നെ നിർത്തുക - ഇത് സ്വയം അയയ്ക്കുന്നു!',
    listening: 'കേൾക്കുന്നു...',
    thinking: 'പ്രോസസ്സ് ചെയ്യുന്നു...',
    ready: 'തയ്യാർ',
    error: 'പിശക്',
    sendButton: 'അയയ്ക്കുക',
    noSpeechSupport: 'സ്പീച്ച് തിരിച്ചറിയൽ പിന്തുണയ്ക്കുന്നില്ല.'
  }
};

export const UI = ({ hidden, language = "en", ...props }) => {
  const input = useRef();
  const { chat, loading, cameraZoomed, setCameraZoomed } = useChat();
  const [isListening, setIsListening] = useState(false);
  const [statusText, setStatusText] = useState('');
  const recognitionRef = useRef(null);

  const langConfig = LANGUAGE_CONFIG[language] || LANGUAGE_CONFIG['en'];

  // Handle Logic: Auto Send
  const handleAutoSend = (text) => {
    if (text && !loading) {
      chat(text);
      if (input.current) input.current.value = "";
      setStatusText(langConfig.thinking);
      setTimeout(() => setStatusText(langConfig.ready), 1000);
      setTimeout(() => setStatusText(''), 3000);
    }
  };

  // Initialize Speech Recognition with Auto-Stop
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; // Auto-stop on pause
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = langConfig.langCode;

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setStatusText(langConfig.listening);
      };

      recognitionRef.current.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (input.current) input.current.value = transcript;
      };

      recognitionRef.current.onerror = (event) => {
        if (event.error !== 'no-speech') {
          console.error(event.error);
          setStatusText(langConfig.error);
        }
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        const text = input.current?.value.trim();
        if (text) {
          handleAutoSend(text);
        } else {
          setStatusText('');
        }
      };
    }
  }, [language, langConfig.langCode]);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) return alert(langConfig.noSpeechSupport);
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      if (input.current) input.current.value = "";
      recognitionRef.current.start();
    }
  };

  const sendMessage = () => {
    const text = input.current.value.trim();
    if (!loading && text) {
      if (isListening) recognitionRef.current.stop();
      chat(text);
      input.current.value = "";
      setStatusText('');
    }
  };

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 md:p-8">

      {/* Top Controls - Side aligned */}
      <div className="w-full flex flex-col items-end gap-3 mt-16">
        <button
          onClick={() => setCameraZoomed(!cameraZoomed)}
          className="btn btn-primary btn-circle pointer-events-auto shadow-lg border-none"
        >
          <span className="material-symbols-outlined">
            {cameraZoomed ? 'zoom_out' : 'zoom_in'}
          </span>
        </button>

        <button
          onClick={() => document.querySelector("body").classList.toggle("greenScreen")}
          className="btn btn-secondary btn-circle pointer-events-auto shadow-lg border-none"
        >
          <span className="material-symbols-outlined">video_camera_back</span>
        </button>
      </div>

      {/* Bottom Chat Bar Container */}
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-3">

        {/* Multilingual Status Badge */}
        {(statusText || isListening) && (
          <div className="flex justify-center pointer-events-none">
            <div className={`badge ${isListening ? 'badge-success animate-pulse' : 'badge-primary'} gap-2 py-3 px-4 shadow-md`}>
              {isListening && <span className="w-2 h-2 rounded-full bg-white"></span>}
              <span className="text-xs font-bold uppercase tracking-wider">{statusText}</span>
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="flex items-center gap-2 pointer-events-auto bg-base-100/70 backdrop-blur-xl p-2 rounded-2xl shadow-2xl border border-white/20">
          <input
            ref={input}
            className="input input-ghost grow focus:bg-transparent text-base-content placeholder:opacity-50"
            placeholder={langConfig.placeholder}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          {/* Voice Control */}
          <button
            onClick={toggleSpeechRecognition}
            disabled={loading}
            className={`btn btn-circle ${isListening ? 'btn-error animate-bounce' : 'btn-ghost opacity-60 hover:opacity-100'}`}
          >
            <span className="material-symbols-outlined">
              {isListening ? 'mic_off' : 'mic'}
            </span>
          </button>

          {/* Send Button */}
          <button
            disabled={loading}
            onClick={sendMessage}
            className="btn btn-primary px-6 md:px-8 font-black uppercase tracking-widest shadow-md"
          >
            {loading ? (
              <span className="loading loading-spinner"></span>
            ) : (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline">{langConfig.sendButton}</span>
                <span className="material-symbols-outlined">send</span>
              </div>
            )}
          </button>
        </div>

        {/* Floating Help Text */}
        {!isListening && !statusText && (
          <div className="text-center">
            <span className="text-[10px] bg-black/20 text-white px-3 py-1 rounded-full backdrop-blur-sm">
              {langConfig.helpText}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};