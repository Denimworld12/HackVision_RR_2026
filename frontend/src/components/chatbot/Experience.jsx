import {
  CameraControls,
  ContactShadows,
  Environment,
  Text,
} from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import { useChat } from "../../hooks/useChat";
import { Avatar } from "./Avatar";

const Dots = (props) => {
  const { loading } = useChat();
  const [loadingText, setLoadingText] = useState("");
  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setLoadingText((loadingText) => {
          if (loadingText.length > 2) {
            return ".";
          }
          return loadingText + ".";
        });
      }, 800);
      return () => clearInterval(interval);
    } else {
      setLoadingText("");
    }
  }, [loading]);
  if (!loading) return null;
  return (
    <group {...props}>
      <Text fontSize={0.14} anchorX={"left"} anchorY={"bottom"}>
        {loadingText}
        <meshBasicMaterial attach="material" color="black" />
      </Text>
    </group>
  );
};

const LyricsDisplay = (props) => {
  const { message } = useChat();
  const [currentText, setCurrentText] = useState("");
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    if (message && message.text) {
      const wordArray = message.text.split(" ");
      setWords(wordArray);
      setCurrentWordIndex(0);
      setCurrentText("");
    } else {
      setWords([]);
      setCurrentText("");
      setCurrentWordIndex(0);
    }
  }, [message]);

  useEffect(() => {
    if (words.length === 0) return;

    // Calculate timing based on audio duration or use default
    const totalDuration = message?.audioDuration || 5000; // Default 5 seconds
    const intervalTime = totalDuration / words.length;

    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => {
        if (prevIndex >= words.length - 1) {
          clearInterval(interval);
          return prevIndex;
        }
        return prevIndex + 1;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [words, message]);

  useEffect(() => {
    if (currentWordIndex < words.length) {
      setCurrentText(words.slice(0, currentWordIndex + 1).join(" "));
    }
  }, [currentWordIndex, words]);

  if (!message || !currentText) return null;

  // Split text into lines for better display
  const maxCharsPerLine = 25;
  const lines = [];
  let currentLine = "";
  
  currentText.split(" ").forEach((word) => {
    if ((currentLine + " " + word).length > maxCharsPerLine && currentLine.length > 0) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = currentLine ? currentLine + " " + word : word;
    }
  });
  if (currentLine) lines.push(currentLine);

  // Show only last 3 lines
  const displayLines = lines.slice(-3);

  return (
    <group {...props}>
      {displayLines.map((line, index) => (
        <Text
          key={index}
          fontSize={0.12}
          anchorX={"left"}
          anchorY={"top"}
          position-y={-index * 0.15}
          maxWidth={2}
          font="/fonts/Inter-Bold.woff"
        >
          {line}
          <meshBasicMaterial attach="material" color="black" />
        </Text>
      ))}
    </group>
  );
};

export const Experience = () => {
  const cameraControls = useRef();
  const { cameraZoomed } = useChat();

  useEffect(() => {
    cameraControls.current.setLookAt(0, 2, 5, 0, 1.5, 0);
  }, []);

  useEffect(() => {
    if (cameraZoomed) {
      cameraControls.current.setLookAt(0, 1.5, 1.5, 0, 1.5, 0, true);
    } else {
      cameraControls.current.setLookAt(0, 2.2, 5, 0, 1.0, 0, true);
    }
  }, [cameraZoomed]);

  return (
    <>
      <CameraControls ref={cameraControls} />
      <Environment preset="sunset" />
      
      {/* Wrapping Dots into Suspense to prevent Blink when Troika/Font is loaded */}
      <Suspense>
        <Dots position-y={1.75} position-x={-0.02} />
      </Suspense>

      {/* Lyrics Display on the left side of avatar */}
      <Suspense>
        <LyricsDisplay position={[-1.5, 1.5, 0]} />
      </Suspense>

      <Avatar />
      <ContactShadows opacity={0.7} />
    </>
  );
};