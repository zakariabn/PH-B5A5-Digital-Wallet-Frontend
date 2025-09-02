import Logo from "@/assets/icons/Logo";
import LoginForm from "@/components/modules/auth/LoginForm";
import { Link } from "react-router";

const LoginPage = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4 relative overflow-hidden'>
      {/* Main login container */}
      <div className='w-full max-w-md relative z-10 animate-fade-in'>
        {/* Glassmorphism card */}
        <div className='bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-3xl shadow-2xl p-8 relative overflow-hidden'>
          <div className='absolute inset-0 bg-gradient-to-r from-slate-800/5 via-transparent to-blue-500/5 rounded-3xl'></div>

          {/* Header */}
          <div className='text-center mb-8 relative z-10 flex flex-col items-center'>
            <Link to='/'>
              <Logo className='w-16 h-16 mb-5'></Logo>
            </Link>
            <h1 className='text-3xl font-bold bg-gradient-to-r from-primary via-blue-600 to-primary bg-clip-text text-transparent mb-2'>
              Welcome Back
            </h1>
            <p className='text-slate-600'>Login to your account to continue</p>
          </div>

          {/* login form */}
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
