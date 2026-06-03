import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 400);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#080a0f] flex flex-col items-center justify-center transition-all duration-400 ${
        fadeOut ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
    >
      <h1
        className="font-heading text-[#e8c898] text-5xl font-bold mb-6 animate-[fadeIn_0.4s_ease-out]"
        style={{ animation: 'fadeInUp 0.4s ease-out' }}
      >
        KAFOOT
      </h1>
      <div className="w-[200px] h-[2px] bg-white/10 rounded overflow-hidden">
        <div
          className="h-full bg-[#c45c48] rounded"
          style={{
            animation: 'progressFill 1.8s ease-out 0.2s forwards',
            width: '0%',
          }}
        />
      </div>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressFill {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
