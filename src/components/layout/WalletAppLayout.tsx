import { useUserInfoQuery } from "@/redux/features/user/user.api";
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import LoadingSpinner from "../Loading";
import WalletAppNavigation from "./walletAppNavigation/WalletAppNavigation";

export default function WalletAppLayout() {
  const { data: userData, isLoading } = useUserInfoQuery(undefined);
  const navigate = useNavigate();

  // Redirecting if userData not present|
  // also redirecting adminUser to Dashboard
  useEffect(() => {
    if (!userData) {
      navigate("/login");
    }

    if (userData.role === "ADMIN") {
      navigate("/dashboard");
    }
  }, [userData, navigate]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className='max-w-lg mx-auto flex justify-center items-center bg-accent min-h-screen'>
      {/* Phone Frame */}
      <div className='bg-black w-full rounded-3xl shadow-2xl relative'>
        <div className='bg-white md:rounded-3xl overflow-hidden min-h-screen max-h-screen md:max-h-[95vh] relative flex flex-col'>
          {/* Status Bar */}
          <div className='bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pt-3 pb-2'>
            <div className='flex justify-between items-center text-white text-sm font-medium'>
              <div className='flex space-x-1'>
                <div className='w-6 h-2 bg-white rounded-sm'></div>{" "}
                <div className='w-4 h-2 bg-white rounded-sm'></div>
                <div className='w-4 h-2 bg-white bg-opacity-60 rounded-sm'></div>
              </div>
              <span>Digital Wallet</span>
              <div className='flex space-x-1'>
                <div className='w-4 h-2 bg-white bg-opacity-60 rounded-sm'></div>{" "}
                <div className='w-4 h-2 bg-white rounded-sm'></div>
                <div className='w-6 h-2 bg-white rounded-sm'></div>
              </div>
            </div>
          </div>

          {/* all children will render here */}
          <Outlet />

          {/* Bottom Navigation */}
          <WalletAppNavigation />
        </div>
      </div>
    </div>
  );
}
