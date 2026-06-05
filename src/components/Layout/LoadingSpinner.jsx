import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading intelligence data...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      <p className="text-sm text-gray-400">{message}</p>
    </div>
  );
}
