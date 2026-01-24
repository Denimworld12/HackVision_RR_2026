import { useRef, useState, useEffect } from "react";
import { useChat } from "../../hooks/useChat";

export const UI = ({ hidden, ...props }) => {
  const input = useRef();
  const { chat, loading, cameraZoomed, setCameraZoomed, message } = useChat();
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");
  const recognitionRef = useRef(null);

  const languages = [
    { code: "en-US", name: "English (US)" },
    { code: "en-GB", name: "English (UK)" },
    { code: "hi-IN", name: "Hindi" },
  ];

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = selectedLanguage;

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        if (input.current) {
          if (finalTranscript) {
            input.current.value += finalTranscript;
            setInterimText("");
          }
        }
        
        if (interimTranscript) {
          setInterimText(interimTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech' || event.error === 'aborted') {
          return;
        }
        setIsListening(false);
        setInterimText("");
      };

      recognitionRef.current.onend = () => {
        if (isListening && recognitionRef.current) {
          try {
            recognitionRef.current.start();
          } catch (e) {
            console.error('Error restarting recognition:', e);
          }
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening, selectedLanguage]);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimText("");
    } else {
      try {
        recognitionRef.current.lang = selectedLanguage;
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const sendMessage = () => {
    const text = input.current.value;
    if (!loading && text.trim()) {
      chat(text);
      input.current.value = "";
      setInterimText("");
    }
  };

  if (hidden) {
    return null;
  }

  return (
    <div data-theme="lemonade">
      <div className="fixed top-0 left-0 right-0 bottom-0 z-10 flex justify-between p-4 flex-col pointer-events-none">
        
        {/* Top Control Buttons */}
        <div className="w-full flex flex-col items-end justify-center gap-4 mt-20">
          <button
            onClick={() => setCameraZoomed(!cameraZoomed)}
            className="pointer-events-auto btn btn-circle bg-[#064e3b] hover:bg-[#053d2e] text-[#bef264] border-none shadow-lg"
            title={cameraZoomed ? "Zoom Out" : "Zoom In"}
          >
            <span className="material-symbols-outlined">
              {cameraZoomed ? 'zoom_out' : 'zoom_in'}
            </span>
          </button>
          <button
            onClick={() => {
              const body = document.querySelector("body");
              if (body.classList.contains("greenScreen")) {
                body.classList.remove("greenScreen");
              } else {
                body.classList.add("greenScreen");
              }
            }}
            className="pointer-events-auto btn btn-circle bg-[#064e3b] hover:bg-[#053d2e] text-[#bef264] border-none shadow-lg"
            title="Toggle Background"
          >
            <span className="material-symbols-outlined">video_camera_back</span>
          </button>
        </div>

        {/* Bottom Interaction Area */}
        <div className="flex flex-col gap-4 pointer-events-auto max-w-screen-sm w-full mx-auto mb-23">
          
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <label className="text-[#bef264] bg-[#064e3b] bg-opacity-90 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md">
              Language
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="select select-bordered flex-1 rounded-xl bg-white bg-opacity-60 backdrop-blur-md border-2 border-[#064e3b]/20 focus:border-[#064e3b] focus:outline-none font-bold text-[#064e3b]"
              disabled={isListening}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Input Area */}
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <input
                className="input input-ghost w-full p-4 h-14 rounded-xl bg-white bg-opacity-60 backdrop-blur-xl shadow-2xl border border-white/20 focus:bg-white/80 transition-all text-[#064e3b] placeholder:text-[#064e3b]/40 font-medium"
                placeholder="Type a message..."
                ref={input}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
              />
              
              {/* Interim Speech Text Overlay */}
              {interimText && (
                <div className="absolute bottom-full left-0 right-0 mb-3 p-3 bg-[#bef264] bg-opacity-95 backdrop-blur-md rounded-xl text-xs text-[#064e3b] font-bold shadow-xl animate-in slide-in-from-bottom-2 flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#064e3b] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#064e3b]"></span>
                  </span>
                  <span className="italic">Listening: {interimText}</span>
                </div>
              )}
            </div>

            {/* Voice Button */}
            <button
              onClick={toggleSpeechRecognition}
              className={`btn btn-circle h-14 w-14 border-none shadow-xl transition-all duration-300 ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse text-white'
                  : 'bg-[#064e3b] hover:bg-[#053d2e] text-[#bef264]'
              }`}
              title={isListening ? "Stop listening" : "Start voice input"}
            >
              <span className="material-symbols-outlined text-2xl">
                {isListening ? 'mic' : 'mic_off'}
              </span>
            </button>

            {/* Send Button */}
            <button
              disabled={loading}
              onClick={sendMessage}
              className={`btn bg-[#064e3b] hover:bg-[#053d2e] text-white h-14 px-8 font-black uppercase tracking-[0.2em] rounded-xl border-none shadow-xl transition-all ${
                loading ? "cursor-not-allowed opacity-30" : "hover:scale-105"
              }`}
            >
              {loading ? <span className="loading loading-spinner"></span> : "Send"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};