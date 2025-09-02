import { LoaderCircleIcon } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <div className='absolute inset-0 flex items-center justify-center w-full h-full'>
      <LoaderCircleIcon className='animate-spin' size={16} aria-hidden='true' />
    </div>
  );
}
