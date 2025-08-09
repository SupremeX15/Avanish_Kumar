import { useState, useEffect } from "react";

interface UseTypewriterOptions {
  texts: string[];
  speed?: number;
  delayBetweenTexts?: number;
  deleteSpeed?: number;
  loop?: boolean;
}

export function useTypewriter({
  texts,
  speed = 100,
  delayBetweenTexts = 2000,
  deleteSpeed = 50,
  loop = true,
}: UseTypewriterOptions) {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!texts.length) return;

    const timeout = setTimeout(() => {
      const fullText = texts[currentIndex];

      if (isDeleting) {
        // Deleting characters
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentIndex((prevIndex) => 
            loop ? (prevIndex + 1) % texts.length : Math.min(prevIndex + 1, texts.length - 1)
          );
        }
      } else {
        // Typing characters
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          if (loop || currentIndex < texts.length - 1) {
            setTimeout(() => setIsDeleting(true), delayBetweenTexts);
          }
        }
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, texts, speed, delayBetweenTexts, deleteSpeed, loop]);

  return currentText;
}