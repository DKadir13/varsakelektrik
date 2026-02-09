import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-blue-900 via-cyan-700 to-blue-900 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto animate-pulse">
            <Zap size={64} className="text-cyan-600 animate-bounce" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 border-4 border-cyan-300 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-white mb-2 animate-fadeIn">
          Varsak Elektrik Teknik
        </h1>
        <p className="text-cyan-200 text-lg mb-8 animate-fadeIn">
          Güvenilir Teknik Servis
        </p>

        <div className="w-64 mx-auto bg-white/20 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-white transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-white mt-4 text-sm">{progress}%</p>
      </div>
    </div>
  );
}
