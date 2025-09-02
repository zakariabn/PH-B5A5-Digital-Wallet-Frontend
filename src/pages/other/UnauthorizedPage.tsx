import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export default function UnauthorizedPage() {
  const navigate = useNavigate();
  return (
    <div className='overflow-y-auto pb-25 flex flex-col justify-center items-center flex-1 gap-1 min-h-screen'>
      <div className=' mb-4 text-center space-y-2'>
        <h2 className='text-5xl text-center font-bold text-red-500'>
          Unauthorized!
        </h2>
        <p className='text-md font-semibold'>
          Your are not allow to access this route
        </p>
      </div>
      <Button
        variant='outline'
        className='px-8'
        onClick={() => navigate("/home")}>
        Go back Home
      </Button>
    </div>
  );
}
