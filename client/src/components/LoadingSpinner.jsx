import { LottieSvg } from 'lottie-react';
import { Loader2 } from 'lucide-react';
import loadingPulseData from '../assets/lottie/loadingPulse.json';

export const LoadingSpinner = ({ label = 'Loading...', fullScreen = false }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 ${
        fullScreen ? 'min-h-screen' : 'py-16'
      }`}
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <LottieSvg
          src={loadingPulseData}
          autoplay
          loop
          className="h-16 w-16"
          aria-hidden="true"
        />
        <Loader2 className="absolute h-5 w-5 animate-spin text-[#5145CD] dark:text-[#8B5CF6]" />
      </div>
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
};
