import {
  Award,
  Clock,
  Heart,
  Lightbulb,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  const values = [
    {
      icon: <Shield className='w-8 h-8' />,
      title: "Security First",
      description:
        "We prioritize the safety and security of your financial data above everything else.",
    },
    {
      icon: <Users className='w-8 h-8' />,
      title: "Customer Centric",
      description:
        "Every decision we make is driven by what's best for our users and their experience.",
    },
    {
      icon: <Lightbulb className='w-8 h-8' />,
      title: "Innovation",
      description:
        "We constantly evolve and innovate to provide cutting-edge financial solutions.",
    },
    {
      icon: <Heart className='w-8 h-8' />,
      title: "Trust & Transparency",
      description:
        "Building lasting relationships through honest communication and reliable service.",
    },
  ];

  const stats = [
    { number: "2019", label: "Founded" },
    { number: "10M+", label: "Active Users" },
    { number: "150+", label: "Team Members" },
    { number: "25+", label: "Countries" },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);
  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <section className='relative bg-white py-20 overflow-hidden'>
        {/* Subtle background decoration */}
        <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-sky-50 to-transparent rounded-full transform translate-x-48 -translate-y-24'></div>
        <div className='absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-sky-50 to-transparent rounded-full transform -translate-x-32 translate-y-24'></div>

        <div
          className={`max-w-6xl mx-auto px-4 text-center relative z-10 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Logo */}
          <h1 className='text-3xl md:text-4xl font-semibold mb-6 text-gray-900'>
            About Digital Wallet
          </h1>

          <div className='max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed'>
            We're revolutionizing the way people manage their money by providing
            a comprehensive digital wallet solution that combines convenience,
            security, and innovation in one powerful platform.
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className='py-20 bg-gradient-to-br from-sky-50 to-blue-50'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='grid lg:grid-cols-2 gap-16 items-center'>
            <div>
              <div className='flex items-center mb-6'>
                <Target className='w-8 h-8 text-sky-600 mr-3' />
                <h2 className='text-4xl font-bold text-gray-900'>
                  Our Mission
                </h2>
              </div>
              <p className='text-lg text-gray-700 leading-relaxed mb-8'>
                To democratize financial services and make digital payments
                accessible, secure, and effortless for everyone. We believe that
                financial freedom should not be limited by traditional banking
                constraints or geographical boundaries.
              </p>
              <div className='space-y-4'>
                <div className='flex items-start'>
                  <div className='w-2 h-2 bg-sky-600 rounded-full mt-3 mr-4'></div>
                  <p className='text-gray-700'>
                    Simplify everyday financial transactions
                  </p>
                </div>
                <div className='flex items-start'>
                  <div className='w-2 h-2 bg-sky-600 rounded-full mt-3 mr-4'></div>
                  <p className='text-gray-700'>
                    Provide bank-level security for all users
                  </p>
                </div>
                <div className='flex items-start'>
                  <div className='w-2 h-2 bg-sky-600 rounded-full mt-3 mr-4'></div>
                  <p className='text-gray-700'>
                    Bridge the gap between traditional and digital finance
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className='flex items-center mb-6'>
                <Lightbulb className='w-8 h-8 text-sky-600 mr-3' />
                <h2 className='text-4xl font-bold text-gray-900'>Our Vision</h2>
              </div>
              <p className='text-lg text-gray-700 leading-relaxed mb-8'>
                To become the world's most trusted and widely-used digital
                wallet platform, enabling seamless financial interactions across
                all demographics and empowering individuals to take control of
                their financial future.
              </p>
              <div className='bg-white p-6 rounded-2xl shadow-sm'>
                <h3 className='font-semibold text-gray-900 mb-3'>
                  Looking Ahead
                </h3>
                <p className='text-gray-600'>
                  We're constantly innovating to introduce new features like
                  cryptocurrency integration, international remittances, and
                  AI-powered financial insights to help our users make smarter
                  financial decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className='py-20 bg-white'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <div className='flex items-center justify-center mb-8'>
            <Clock className='w-8 h-8 text-sky-600 mr-3' />
            <h2 className='text-4xl font-bold text-gray-900'>Our Story</h2>
          </div>

          <div className='prose prose-lg max-w-none text-gray-700'>
            <p className='mb-6'>
              Digital Wallet was born out of frustration with traditional
              banking limitations and the complexity of existing digital payment
              solutions. Founded in 2019 by a team of fintech enthusiasts and
              security experts, we set out to create a platform that would make
              digital transactions as simple as using cash.
            </p>
            <p className='mb-6'>
              Starting with a small team of 5 passionate individuals, we've
              grown into a company of over 150 dedicated professionals serving
              millions of users across 25+ countries. Our journey has been
              marked by continuous innovation, user-focused development, and an
              unwavering commitment to security and reliability.
            </p>
            <p>
              Today, Digital Wallet processes thousands of transactions daily,
              from simple peer-to-peer transfers to complex business payments.
              But our story is just beginning – we're committed to expanding our
              services and reaching even more people who need accessible
              financial solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className='py-20 bg-gray-50'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-6 text-gray-900'>
              Our Values
            </h2>
            <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
              The principles that guide everything we do and every decision we
              make
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {values.map((value, index) => (
              <div
                key={index}
                className='group p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1'
              >
                <div className='w-16 h-16 bg-sky-100 rounded-xl mb-6 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300'>
                  {value.icon}
                </div>
                <h3 className='text-xl font-semibold mb-4 text-gray-900'>
                  {value.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='py-20 bg-sky-600'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-6 text-white'>
              Digital Wallet by Numbers
            </h2>
            <p className='text-xl text-sky-100'>
              A snapshot of our journey and the trust our users place in us
            </p>
          </div>

          <div className='grid md:grid-cols-4 gap-8 text-center'>
            {stats.map((stat, index) => (
              <div key={index} className='group'>
                <div className='text-5xl font-bold mb-2 text-white group-hover:scale-110 transition-transform duration-300'>
                  {stat.number}
                </div>
                <div className='text-sky-100 text-lg'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className='py-20 bg-white'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <div className='flex items-center justify-center mb-8'>
            <Users className='w-8 h-8 text-sky-600 mr-3' />
            <h2 className='text-4xl font-bold text-gray-900'>Our Team</h2>
          </div>

          <p className='text-lg text-gray-700 mb-8 leading-relaxed'>
            Behind Digital Wallet is a diverse team of engineers, designers,
            security experts, and customer service professionals who are
            passionate about creating the best possible experience for our
            users.
          </p>

          <div className='grid md:grid-cols-3 gap-6 mb-12'>
            <div className='bg-gray-50 p-6 rounded-2xl'>
              <h3 className='font-semibold text-gray-900 mb-2'>Engineering</h3>
              <p className='text-gray-600'>
                Building robust, scalable, and secure infrastructure
              </p>
            </div>
            <div className='bg-gray-50 p-6 rounded-2xl'>
              <h3 className='font-semibold text-gray-900 mb-2'>Design</h3>
              <p className='text-gray-600'>
                Crafting intuitive and accessible user experiences
              </p>
            </div>
            <div className='bg-gray-50 p-6 rounded-2xl'>
              <h3 className='font-semibold text-gray-900 mb-2'>Support</h3>
              <p className='text-gray-600'>
                Providing 24/7 assistance and customer care
              </p>
            </div>
          </div>

          <div className='bg-sky-50 p-8 rounded-2xl'>
            <Award className='w-12 h-12 text-sky-600 mx-auto mb-4' />
            <h3 className='text-2xl font-bold text-gray-900 mb-4'>
              Join Our Team
            </h3>
            <p className='text-gray-700 mb-6'>
              We're always looking for talented individuals who share our vision
              of democratizing financial services. Join us in building the
              future of digital payments.
            </p>
            <button className='bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sky-700 transition-colors duration-300'>
              View Open Positions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
