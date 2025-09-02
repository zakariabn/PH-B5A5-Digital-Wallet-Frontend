import {
  Facebook,
  Github,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Wallet,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className='bg-white pt-4 border-t border-gray-100'>
      <div className='mx-auto px-4 pb-4 sm:px-6 lg:px-8'>
        {/* Top section */}
        <div className='max-w-7xl mx-auto grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12 my-4'>
          {/* Brand section */}
          <div className='lg:col-span-2'>
            <div className='flex items-center mb-6'>
              <div className='w-10 h-10 bg-sky-600 rounded-lg flex items-center justify-center mr-3'>
                <Wallet className='w-6 h-6 text-white' />
              </div>
              <span className='text-2xl font-bold text-gray-900'>
                Digital Wallet
              </span>
            </div>

            <p className='text-gray-600 leading-relaxed max-w-lg mb-8'>
              <strong>The Digital Solution to Your Physical Wallet.</strong>
              <br />
              Send money, receive payments, recharge mobile, pay bills, and
              manage your finances securely with our comprehensive digital
              wallet platform.
            </p>

            {/* Social links */}
            <div className='flex gap-4'>
              <a
                className='w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-sky-600 hover:text-white transition-all duration-300'
                href='#'
                target='_blank'
                rel='noreferrer'
                aria-label='Facebook'
              >
                <Facebook className='w-5 h-5' />
              </a>
              <a
                className='w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-sky-600 hover:text-white transition-all duration-300'
                href='#'
                target='_blank'
                rel='noreferrer'
                aria-label='Instagram'
              >
                <Instagram className='w-5 h-5' />
              </a>
              <a
                className='w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-sky-600 hover:text-white transition-all duration-300'
                href='#'
                target='_blank'
                rel='noreferrer'
                aria-label='Twitter'
              >
                <Twitter className='w-5 h-5' />
              </a>
              <a
                className='w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-sky-600 hover:text-white transition-all duration-300'
                href='#'
                target='_blank'
                rel='noreferrer'
                aria-label='GitHub'
              >
                <Github className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Contact info */}
          <div className='lg:col-span-1'>
            <h3 className='text-lg font-semibold text-gray-900 mb-6'>
              Get in Touch
            </h3>
            <div className='space-y-4'>
              <div className='flex items-center text-gray-600'>
                <Mail className='w-5 h-5 mr-3 text-sky-600 flex-shrink-0' />
                <span className='text-sm'>support@digitalwallet.com</span>
              </div>
              <div className='flex items-center text-gray-600'>
                <Phone className='w-5 h-5 mr-3 text-sky-600 flex-shrink-0' />
                <span className='text-sm'>+1-800-WALLET (925-538)</span>
              </div>
              <div className='flex items-center text-gray-600'>
                <MapPin className='w-5 h-5 mr-3 text-sky-600 flex-shrink-0' />
                <span className='text-sm'>Available in 25+ countries</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom credits */}
        <div className='max-w-7xl mx-auto border-t border-gray-100 py-6 flex flex-col items-center justify-center '>
          <p className='text-sm text-gray-500'>
            © 2024 Digital Wallet. All rights reserved.
          </p>
          <p className='text-sm text-gray-500'>
            Built with ❤️ using{" "}
            <span className='text-sky-600 font-medium'>React</span> {" , "}
            <span className='text-sky-600 font-medium'>Redux</span> {" , "}
            <span className='text-sky-600 font-medium'>
              TypeScript
            </span> and <span className='text-sky-600 font-medium'>More</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
