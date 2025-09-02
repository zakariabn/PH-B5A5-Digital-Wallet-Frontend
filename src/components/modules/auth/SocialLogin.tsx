import GithubIcon from "@/assets/icons/GithubIcon";
import GoogleIcon from "@/assets/icons/GoogleIcon";

export default function SocialLogin() {
  return (
    <div className='grid grid-cols-2 gap-4'>
      <button className='flex items-center justify-center px-4 py-3 border border-slate-200 bg-white/50 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition-all duration-200 hover:shadow-sm transform hover:scale-[1.02]'>
        <GoogleIcon />
        <span className='text-sm font-medium text-slate-900'>Google</span>
      </button>
      <button className='flex items-center justify-center px-4 py-3 border border-slate-200 bg-white/50 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition-all duration-200 hover:shadow-sm transform hover:scale-[1.02]'>
        <GithubIcon />
        <span className='text-sm font-medium text-slate-900'>GitHub</span>
      </button>
    </div>
  );
}
