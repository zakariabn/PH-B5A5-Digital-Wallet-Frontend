import {
  ChevronDown,
  ChevronUp,
  CreditCard,
  HelpCircle,
  Search,
  Shield,
  Smartphone,
  Users,
} from "lucide-react";
import { useState } from "react";

export default function FaqPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const categories = [
    {
      id: "all",
      name: "All Questions",
      icon: <HelpCircle className='w-5 h-5' />,
    },
    {
      id: "account",
      name: "Account & Security",
      icon: <Shield className='w-5 h-5' />,
    },
    {
      id: "payments",
      name: "Payments & Transfers",
      icon: <CreditCard className='w-5 h-5' />,
    },
    {
      id: "mobile",
      name: "Mobile & Recharge",
      icon: <Smartphone className='w-5 h-5' />,
    },
    { id: "support", name: "Support", icon: <Users className='w-5 h-5' /> },
  ];

  const faqs = [
    {
      category: "account",
      question: "How do I create a Digital Wallet account?",
      answer:
        'Creating an account is simple! Download the Digital Wallet app, tap "Sign Up", enter your mobile number and email, verify with OTP, set up your PIN, and you\'re ready to go. The entire process takes less than 3 minutes.',
    },
    {
      category: "account",
      question: "Is my money safe in Digital Wallet?",
      answer:
        "Absolutely! We use bank-level 256-bit encryption, multi-factor authentication, and store your funds in regulated partner banks. Your account is protected by advanced fraud detection systems and we're fully licensed and regulated by financial authorities.",
    },
    {
      category: "account",
      question: "What documents do I need for KYC verification?",
      answer:
        "For KYC verification, you'll need a government-issued photo ID (passport, driver's license, or national ID) and proof of address (utility bill, bank statement, or rental agreement) dated within the last 3 months.",
    },
    {
      category: "payments",
      question: "How do I send money to someone?",
      answer:
        'Open the app, tap "Send Money", enter the recipient\'s mobile number or scan their QR code, enter the amount, add a note (optional), review the details, and confirm with your PIN or biometric authentication.',
    },
    {
      category: "payments",
      question: "Are there any fees for sending money?",
      answer:
        "Sending money to other Digital Wallet users is completely free! For bank transfers, we charge a small fee of $0.50 for domestic transfers and 1% for international transfers (minimum $2, maximum $10).",
    },
    {
      category: "payments",
      question: "How long do transfers take?",
      answer:
        "Digital Wallet to Digital Wallet transfers are instant. Bank transfers typically take 1-3 business days for domestic transfers and 3-5 business days for international transfers.",
    },
    {
      category: "payments",
      question: "What are the daily transaction limits?",
      answer:
        "For verified accounts: $5,000 daily sending limit, $10,000 monthly limit. For unverified accounts: $500 daily, $1,000 monthly. You can increase limits by completing additional verification steps.",
    },
    {
      category: "mobile",
      question: "How do I recharge my mobile phone?",
      answer:
        'Go to "Mobile Recharge" in the app, select your carrier, enter your phone number, choose the recharge amount, review and confirm. Your phone will be recharged instantly in most cases.',
    },
    {
      category: "mobile",
      question: "Can I recharge someone else's phone?",
      answer:
        "Yes! You can recharge any phone number from any supported carrier. Just enter the recipient's number instead of your own during the recharge process.",
    },
    {
      category: "payments",
      question: "How do I add money to my wallet?",
      answer:
        "You can add money through: linked bank account (free), debit/credit card (2% fee), cash deposit at partner locations, or receiving money from other users. All methods are secure and most are instant.",
    },
    {
      category: "payments",
      question: "How do I withdraw cash from my wallet?",
      answer:
        "You can withdraw cash at any partner ATM using your Digital Wallet card, transfer to your linked bank account, or visit authorized cash-out locations. ATM withdrawals have a $2 fee, bank transfers are free.",
    },
    {
      category: "account",
      question: "Can I use Digital Wallet internationally?",
      answer:
        "Yes! Digital Wallet works in 25+ countries. You can send and receive money internationally, make payments, and use most features. Some services like cash withdrawal may be limited depending on the country.",
    },
    {
      category: "support",
      question: "What if I forget my PIN?",
      answer:
        'If you forget your PIN, go to login screen, tap "Forgot PIN", verify your identity with OTP sent to your registered mobile number, and set a new PIN. For security, this process requires additional verification.',
    },
    {
      category: "support",
      question: "How do I contact customer support?",
      answer:
        "We offer 24/7 support through: in-app chat, email (support@digitalwallet.com), phone (+1-800-WALLET), or visit our help center. Most issues are resolved within 2 hours.",
    },
    {
      category: "account",
      question: "Can I have multiple Digital Wallet accounts?",
      answer:
        "Each person can only have one personal Digital Wallet account per mobile number. However, you can create separate business accounts for your companies with proper business documentation.",
    },
    {
      category: "payments",
      question: "What happens if I send money to the wrong person?",
      answer:
        "If you send money to the wrong Digital Wallet user, contact our support immediately. We can help reverse transactions if the recipient hasn't claimed the money yet. For bank transfers, contact us within 24 hours.",
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <section className='bg-white py-16 overflow-hidden'>
        <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-sky-50 to-transparent rounded-full transform translate-x-48 -translate-y-24'></div>
        <div className='absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-sky-50 to-transparent rounded-full transform -translate-x-32 translate-y-24'></div>

        <div className='max-w-4xl mx-auto px-4 text-center relative z-10'>
          <div className='flex items-center justify-center mb-6'>
            <HelpCircle className='w-10 h-10 text-sky-600 mr-3' />
            <h1 className='text-4xl md:text-5xl font-bold text-gray-900'>
              Frequently Asked Questions
            </h1>
          </div>

          <p className='text-xl text-gray-600 mb-8 max-w-2xl mx-auto'>
            Find answers to common questions about Digital Wallet. Can't find
            what you're looking for? Contact our support team.
          </p>

          {/* Search Bar */}
          <div className='relative max-w-md mx-auto'>
            <Search className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
            <input
              type='text'
              placeholder='Search FAQs...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all duration-200'
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className='py-12'>
        <div className='max-w-6xl mx-auto px-4'>
          <div className='flex flex-col lg:flex-row gap-8'>
            {/* Categories Sidebar */}
            <div className='lg:w-1/4'>
              <div className='bg-white rounded-2xl shadow-sm p-6 sticky top-6'>
                <h3 className='text-lg font-semibold text-gray-900 mb-4'>
                  Categories
                </h3>
                <div className='space-y-2'>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeCategory === category.id
                          ? "bg-sky-100 text-sky-700 font-medium"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {category.icon}
                      <span className='ml-3'>{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ Items */}
            <div className='lg:w-3/4'>
              {filteredFAQs.length === 0 ? (
                <div className='bg-white rounded-2xl shadow-sm p-8 text-center'>
                  <HelpCircle className='w-16 h-16 text-gray-300 mx-auto mb-4' />
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                    No results found
                  </h3>
                  <p className='text-gray-600'>
                    Try adjusting your search or browse different categories.
                  </p>
                </div>
              ) : (
                <div className='space-y-4'>
                  {filteredFAQs.map((faq, index) => (
                    <div
                      key={index}
                      className='bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md'
                    >
                      <button
                        onClick={() => toggleItem(index)}
                        className='w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200'
                      >
                        <h3 className='text-lg font-medium text-gray-900 pr-4'>
                          {faq.question}
                        </h3>
                        <div className='flex-shrink-0'>
                          {openItems.includes(index) ? (
                            <ChevronUp className='w-5 h-5 text-sky-600' />
                          ) : (
                            <ChevronDown className='w-5 h-5 text-gray-400' />
                          )}
                        </div>
                      </button>

                      {openItems.includes(index) && (
                        <div className='px-6 pb-6'>
                          <div className='border-t border-gray-100 pt-4'>
                            <p className='text-gray-700 leading-relaxed'>
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className='py-16 bg-sky-600'>
        <div className='max-w-4xl mx-auto px-4 text-center'>
          <h2 className='text-3xl font-bold text-white mb-6'>
            Still have questions?
          </h2>
          <p className='text-xl text-sky-100 mb-8'>
            Our customer support team is available 24/7 to help you with any
            questions or concerns.
          </p>

          <div className='grid md:grid-cols-3 gap-6 mb-8'>
            <div className='bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white'>
              <div className='w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4'>
                💬
              </div>
              <h3 className='font-semibold mb-2'>Live Chat</h3>
              <p className='text-sky-100 text-sm'>Available 24/7 in the app</p>
            </div>
            <div className='bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white'>
              <div className='w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4'>
                📧
              </div>
              <h3 className='font-semibold mb-2'>Email Support</h3>
              <p className='text-sky-100 text-sm'>support@digitalwallet.com</p>
            </div>
            <div className='bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white'>
              <div className='w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4'>
                📞
              </div>
              <h3 className='font-semibold mb-2'>Phone Support</h3>
              <p className='text-sky-100 text-sm'>+1-800-WALLET</p>
            </div>
          </div>

          <button className='bg-white text-sky-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors duration-300 shadow-lg'>
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
}
