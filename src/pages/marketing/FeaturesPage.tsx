import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  HandHeart,
  Receipt,
  Send,
  Shield,
  Smartphone,
  User,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState("personal");

  const personalFeatures = [
    {
      icon: <ArrowUpRight className='w-8 h-8' />,
      title: "Cash Out",
      description:
        "Withdraw your money instantly at any partner location or ATM nationwide",
      benefits: [
        "Instant withdrawal",
        "Nationwide ATM access",
        "Secure PIN protection",
        "24/7 availability",
      ],
    },
    {
      icon: <Send className='w-8 h-8' />,
      title: "Send Money",
      description:
        "Transfer money instantly to any Digital Wallet user with just a phone number",
      benefits: [
        "Instant transfers",
        "No fees to other users",
        "QR code payments",
        "Transaction history",
      ],
    },
    {
      icon: <Smartphone className='w-8 h-8' />,
      title: "Mobile Top-up",
      description:
        "Recharge your mobile phone or others' phones instantly with competitive rates",
      benefits: [
        "All major carriers",
        "Instant recharge",
        "Save favorites",
        "Bulk recharge options",
      ],
    },
    {
      icon: <Receipt className='w-8 h-8' />,
      title: "Pay Bills",
      description:
        "Pay your utility bills, internet, insurance, and more directly from your wallet",
      benefits: [
        "Multiple billers",
        "Auto-pay setup",
        "Payment reminders",
        "Digital receipts",
      ],
    },
    {
      icon: <HandHeart className='w-8 h-8' />,
      title: "Request Money",
      description:
        "Send payment requests to other users with custom messages and due dates",
      benefits: [
        "Custom messages",
        "Set due dates",
        "Payment reminders",
        "Easy follow-up",
      ],
    },
  ];

  const agentFeatures = [
    {
      icon: <ArrowDownLeft className='w-8 h-8' />,
      title: "Cash In Service",
      description:
        "Help personal users add money to their Digital Wallet accounts and earn commissions",
      benefits: [
        "Earn commissions",
        "Real-time processing",
        "Secure transactions",
        "Daily settlements",
      ],
    },
    {
      icon: <Send className='w-8 h-8' />,
      title: "Agent to Agent Transfer",
      description:
        "Send money instantly to other agents for business operations and settlements",
      benefits: [
        "Instant transfers",
        "Business transactions",
        "Low fees",
        "Bulk operations",
      ],
    },
  ];

  const commonBenefits = [
    {
      icon: <Shield className='w-6 h-6' />,
      title: "Bank-Level Security",
      description: "256-bit encryption and multi-factor authentication",
    },
    {
      icon: <Zap className='w-6 h-6' />,
      title: "Lightning Fast",
      description: "Most transactions complete in under 5 seconds",
    },
    {
      icon: <CheckCircle className='w-6 h-6' />,
      title: "24/7 Support",
      description: "Round-the-clock customer service and assistance",
    },
  ];

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <section className='bg-white py-16 overflow-hidden'>
        <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-sky-50 to-transparent rounded-full transform translate-x-48 -translate-y-24'></div>
        <div className='absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-sky-50 to-transparent rounded-full transform -translate-x-32 translate-y-24'></div>

        <div className='max-w-6xl mx-auto px-4 text-center relative z-10'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-6'>
            Powerful Features for Everyone
          </h1>

          <p className='text-xl text-gray-600 mb-12 max-w-3xl mx-auto'>
            Whether you're a personal user managing your daily finances or an
            agent serving your community, Digital Wallet has the tools you need
            to succeed.
          </p>

          {/* Tab Navigation */}
          <div className='flex justify-center mb-8'>
            <div className='bg-gray-100 p-2 rounded-2xl inline-flex'>
              <button
                onClick={() => setActiveTab("personal")}
                className={`flex items-center px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "personal"
                    ? "bg-sky-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <User className='w-5 h-5 mr-2' />
                Personal Users
              </button>
              <button
                onClick={() => setActiveTab("agent")}
                className={`flex items-center px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "agent"
                    ? "bg-sky-600 text-white shadow-lg"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Users className='w-5 h-5 mr-2' />
                Agent Network
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Content */}
      <section className='py-16'>
        <div className='max-w-6xl mx-auto px-4'>
          {/* Personal Features */}
          {activeTab === "personal" && (
            <div className='space-y-12'>
              <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold text-gray-900 mb-4'>
                  Personal User Features
                </h2>
                <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
                  Manage your money effortlessly with our comprehensive suite of
                  personal financial tools
                </p>
              </div>

              <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {personalFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className='group bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2'
                  >
                    <div className='w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 mb-6 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300'>
                      {feature.icon}
                    </div>

                    <h3 className='text-2xl font-bold text-gray-900 mb-4'>
                      {feature.title}
                    </h3>
                    <p className='text-gray-600 mb-6 leading-relaxed'>
                      {feature.description}
                    </p>

                    <div className='space-y-3'>
                      {feature.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className='flex items-center text-sm text-gray-600'
                        >
                          <CheckCircle className='w-4 h-4 text-sky-600 mr-2 flex-shrink-0' />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <button className='mt-6 text-sky-600 font-semibold flex items-center group-hover:text-sky-700 transition-colors duration-300'>
                      Learn More
                      <ArrowRight className='w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300' />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agent Features */}
          {activeTab === "agent" && (
            <div className='space-y-12'>
              <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold text-gray-900 mb-4'>
                  Agent Network Features
                </h2>
                <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
                  Grow your business and serve your community with powerful
                  agent tools and earn attractive commissions
                </p>
              </div>

              <div className='grid md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
                {agentFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className='group bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2'
                  >
                    <div className='w-20 h-20 bg-sky-100 rounded-3xl flex items-center justify-center text-sky-600 mb-8 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300'>
                      {feature.icon}
                    </div>

                    <h3 className='text-3xl font-bold text-gray-900 mb-6'>
                      {feature.title}
                    </h3>
                    <p className='text-gray-600 mb-8 leading-relaxed text-lg'>
                      {feature.description}
                    </p>

                    <div className='space-y-4'>
                      {feature.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className='flex items-center text-gray-600'
                        >
                          <CheckCircle className='w-5 h-5 text-sky-600 mr-3 flex-shrink-0' />
                          <span className='text-base'>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <button className='mt-8 bg-sky-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors duration-300 flex items-center'>
                      Get Started
                      <ArrowRight className='w-4 h-4 ml-2' />
                    </button>
                  </div>
                ))}
              </div>

              {/* Agent Benefits */}
              <div className='bg-gradient-to-br from-sky-50 to-blue-50 rounded-3xl p-8 mt-12'>
                <div className='text-center mb-8'>
                  <h3 className='text-2xl font-bold text-gray-900 mb-4'>
                    Why Become an Agent?
                  </h3>
                  <p className='text-gray-600'>
                    Join thousands of successful agents earning daily
                    commissions
                  </p>
                </div>

                <div className='grid md:grid-cols-3 gap-6'>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-sky-600 mb-2'>
                      ₹5,000+
                    </div>
                    <div className='text-gray-600'>
                      Average Monthly Earnings
                    </div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-sky-600 mb-2'>
                      24/7
                    </div>
                    <div className='text-gray-600'>Business Operations</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-sky-600 mb-2'>
                      99.9%
                    </div>
                    <div className='text-gray-600'>
                      Transaction Success Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Common Benefits */}
      <section className='py-16 bg-white'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-gray-900 mb-4'>
              Built for Security & Speed
            </h2>
            <p className='text-lg text-gray-600'>
              Every feature is designed with your safety and convenience in mind
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8'>
            {commonBenefits.map((benefit, index) => (
              <div key={index} className='text-center p-6'>
                <div className='w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 mx-auto mb-6'>
                  {benefit.icon}
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>
                  {benefit.title}
                </h3>
                <p className='text-gray-600'>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-16 bg-sky-600'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <h2 className='text-3xl font-bold text-white mb-6'>
            Ready to Get Started?
          </h2>
          <p className='text-xl text-sky-100 mb-8'>
            Join millions of users who trust Digital Wallet for their financial
            needs
          </p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='bg-white text-sky-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 shadow-lg'>
              Download App
            </button>
            <button className='border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors duration-300'>
              Become an Agent
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
