import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 35);

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 400);
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#080a0f] flex flex-col items-center justify-center transition-all duration-300 ${
        fadeOut ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
    >
      <h1 className="font-heading text-[#e8c898] text-5xl font-bold mb-6 animate-fade-in">
        KAFOOT
      </h1>
      <div className="w-[200px] h-[2px] bg-white/10 rounded overflow-hidden">
        <div
          className="h-full bg-[#c45c48] rounded transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
