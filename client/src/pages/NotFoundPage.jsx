import { Link } from 'react-router-dom';
import { LottieSvg } from 'lottie-react';
import { ArrowLeft } from 'lucide-react';
import emptyOrbitData from '../assets/lottie/emptyOrbit.json';

export const NotFoundPage = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="h-32 w-32">
        <LottieSvg src={emptyOrbitData} autoplay loop={2} className="h-32 w-32" aria-hidden="true" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-[#5145CD] dark:text-[#8B5CF6]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#111827] dark:text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
};
