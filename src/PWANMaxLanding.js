import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  MapPin, 
  Eye, 
  Building, 
  Shield, 
  Lightbulb, 
  Route, 
  Droplets, 
  Plane, 
  School, 
  Phone, 
  Mail, 
  CheckCircle,
  AlertTriangle,
  Star,
  ArrowRight,
  Gift,
  User,
  Heart,
  Download,
  Facebook,
  Instagram,
  Youtube
} from 'lucide-react';

const PWANMaxLanding = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interested: false
  });

  const [showForm, setShowForm] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      headline: "OWN A PLOT IN IBUSA'S MOST PRESTIGIOUS NEIGHBORHOOD FOR JUST ₦6M – BEFORE THE PRICE HITS ₦10M!",
      bgColor: "from-blue-700 to-blue-900",
      textColor: "text-white"
    },
    {
      headline: "IMAGINE BRAGGING TO YOUR FRIENDS: \"I BOUGHT LAND NEXT TO ADMIRALTY UNIVERSITY FOR ₦6M!\" – NOW IS YOUR TIME!",
      bgColor: "from-red-700 to-red-900",
      textColor: "text-white"
    },
    {
      headline: "THIS ISN'T A DREAM – BECOME A LANDOWNER IN PROSPERITY HEIGHTS, IBUSA FOR JUST ₦6M – LIMITED TIME OFFER!",
      bgColor: "from-blue-800 to-blue-900",
      textColor: "text-yellow-400"
    },
    {
      headline: "NOBODY ELSE IS GIVING YOU 464SQM IN IBUSA FOR ₦6M – BUT WE ARE, AND ONLY TILL AUGUST 31ST!",
      bgColor: "from-red-800 to-red-900",
      textColor: "text-white"
    },
    {
      headline: "READY TO OWN LAND WHERE OTHERS PAY ₦15M – FOR JUST ₦6M? ACT BEFORE SEPTEMBER 1ST!",
      bgColor: "from-blue-900 to-red-900",
      textColor: "text-yellow-400"
    }
  ];

  useEffect(() => {
    // Slideshow timer
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const targetDate = new Date('2025-08-31T23:59:59').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(slideTimer);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you shortly for your FREE site inspection.');
    setFormData({ name: '', email: '', phone: '', interested: false });
    setShowForm(false);
  };

  const handleBookSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your FREE Real Estate Investment Guide will be sent to your email shortly.');
    setFormData({ name: '', email: '', phone: '', interested: false });
    setShowBookForm(false);
  };

  const testimonials = [
    {
      name: "Mrs. Chiamaka Obi",
      location: "Port Harcourt",
      text: "I never thought I could own land this easily! PWAN MAX made the process so seamless. From payment to allocation, everything was clear and professional. The day I stood on my own plot, I knew I had made the right decision.",
      initials: "CO"
    },
    {
      name: "Mr. Kenneth Udo",
      location: "Lagos",
      text: "When I bought my land, I was a bit skeptical. But to my surprise, I was allocated within a short time! I visited the site, and to see my beacon with my name on it gave me so much joy. I am now confidently referring my friends.",
      initials: "KU"
    },
    {
      name: "Mrs. Loveth Amadi",
      location: "Abuja",
      text: "I attended the inspection thinking it was just another marketing gimmick. But I was blown away. The estate is in a fast-developing area, and I was allocated without stress. I'm already paying for my second plot!",
      initials: "LA"
    },
    {
      name: "Mr. Emeka Nwachukwu",
      location: "Delta State",
      text: "I'm a testimony that legit land deals still exist in Nigeria. I paid for my land, completed my documentation, and in less than 30 days, I was officially allocated. The team was transparent and responsive.",
      initials: "EN"
    },
    {
      name: "Mrs. Halimat Suleiman",
      location: "Kano",
      text: "My husband and I were looking for a safe investment for our kids' future. We bought land from this estate, and to our joy, we were allocated quickly. We even attended the physical allocation event.",
      initials: "HS"
    },
    {
      name: "Mr. Collins Onyekachi",
      location: "Anambra",
      text: "I have been scammed in land deals before, so I was very careful. But this one was different. They showed me documents, took me to the site, and allowed me to inspect the exact plot I was paying for.",
      initials: "CO"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <div className="bg-white py-3 sm:py-6 px-2 sm:px-4 text-center border-b-2 sm:border-b-4 border-red-600">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="text-xl sm:text-2xl lg:text-3xl font-black text-blue-900">
            PWAN <span className="text-red-600">MAX</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-6">
            <Facebook className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-blue-600" />
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-pink-600" />
            <Youtube className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-red-600" />
            <span className="hidden sm:block text-xs sm:text-sm lg:text-base text-blue-900 font-bold">www.pwanmax.com</span>
          </div>
        </div>
      </div>

      {/* Hero Slider */}
      <div className={`bg-gradient-to-r ${heroSlides[currentSlide].bgColor} text-white py-8 sm:py-16 lg:py-24 px-2 sm:px-4 relative overflow-hidden transition-all duration-1000`}>
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="bg-yellow-400 text-black px-3 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 inline-block mb-4 sm:mb-6 lg:mb-8 font-black text-sm sm:text-lg lg:text-2xl transform -rotate-2">
            🔥 A PWAN MAX BUY AND BUILD OFFER, GUARANTEED!!!
          </div>
          
          <h1 className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-black mb-4 sm:mb-6 lg:mb-8 leading-tight tracking-tight ${heroSlides[currentSlide].textColor} px-2`}>
            {heroSlides[currentSlide].headline}
          </h1>
          
          <div className="bg-yellow-400 text-black px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 inline-block font-black text-lg sm:text-2xl lg:text-3xl xl:text-4xl border-4 sm:border-6 lg:border-8 border-white">
            EXPRESSION OF INTEREST OFFER<br/>
            <span className="text-red-600 text-xl sm:text-3xl lg:text-4xl xl:text-5xl">₦6M ONLY</span><br/>
            FOR 464SQM PLOT!
          </div>
        </div>
      </div>

      {/* Countdown Alert */}
      <div className="bg-red-600 text-white py-4 sm:py-6 lg:py-8 px-2 sm:px-4 text-center sticky top-0 z-50">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6">
          <Clock className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 animate-spin" />
          <span className="font-black text-sm sm:text-lg lg:text-2xl">🚨 AUGUST OFFER ENDS IN:</span>
          <div className="flex gap-2 sm:gap-3 lg:gap-4">
            <span className="bg-white text-red-600 px-2 sm:px-4 lg:px-6 py-2 sm:py-3 lg:py-4 font-black text-sm sm:text-lg lg:text-2xl">{timeLeft.days}d</span>
            <span className="bg-white text-red-600 px-2 sm:px-4 lg:px-6 py-2 sm:py-3 lg:py-4 font-black text-sm sm:text-lg lg:text-2xl">{timeLeft.hours}h</span>
            <span className="bg-white text-red-600 px-2 sm:px-4 lg:px-6 py-2 sm:py-3 lg:py-4 font-black text-sm sm:text-lg lg:text-2xl">{timeLeft.minutes}m</span>
            <span className="bg-white text-red-600 px-2 sm:px-4 lg:px-6 py-2 sm:py-3 lg:py-4 font-black text-sm sm:text-lg lg:text-2xl">{timeLeft.seconds}s</span>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-2 sm:px-4 py-8 sm:py-12 lg:py-20">
        {/* ATTENTION - Problem Recognition */}
        <div className="bg-yellow-400 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-4 sm:border-6 lg:border-8 border-red-600">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-center text-red-600 mb-4 sm:mb-6 lg:mb-8">
            DID YOU KNOW?
          </h2>
          <div className="text-center text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-4 sm:mb-6 lg:mb-8">
            YOU CAN NOW BECOME A LAND OWNER IN THE HIGH BROW AREA OF 
            <span className="text-red-600 block mt-2 sm:mt-3 lg:mt-4">IBUSA (ADMIRALTY UNIVERSITY AREA)</span>
            <span className="text-red-600 block mt-2 sm:mt-3 lg:mt-4">WITH JUST ₦6M FOR 464SQM?</span>
          </div>
          <div className="bg-red-600 text-white text-center py-6 sm:py-8 lg:py-10">
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-yellow-400">₦6M ONLY</div>
            <div className="text-xl sm:text-2xl lg:text-4xl font-black">For 464sqm Plot!</div>
            <div className="text-base sm:text-lg lg:text-2xl mt-2 sm:mt-3 lg:mt-4 font-bold">
              <span className="line-through opacity-75">Others Charge ₦15M</span>
              <span className="block sm:ml-6 sm:inline text-yellow-400 font-black text-lg sm:text-2xl lg:text-3xl">YOU SAVE ₦9M!</span>
            </div>
          </div>
        </div>

        {/* Pricing Options */}
        <div className="bg-gray-100 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-blue-600 mb-6 sm:mb-8 lg:mb-12">PLOT SIZES & PRICES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            <div className="bg-white p-6 sm:p-8 lg:p-10 border-4 border-blue-600 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-blue-600 mb-4 sm:mb-5 lg:mb-6">STANDARD PLOT</div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-red-600 mb-2 sm:mb-3 lg:mb-4">₦6M</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">464sqm Plot</div>
              <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-600 mt-2 sm:mt-3 lg:mt-4">Perfect for residential development</div>
            </div>
            <div className="bg-white p-6 sm:p-8 lg:p-10 border-4 border-green-600 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-green-600 mb-4 sm:mb-5 lg:mb-6">PREMIUM PLOT</div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-red-600 mb-2 sm:mb-3 lg:mb-4">₦12M</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">928sqm (100ft x 100ft)</div>
              <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-600 mt-2 sm:mt-3 lg:mt-4">Ideal for commercial development</div>
            </div>
          </div>
          <div className="text-center mt-4 sm:mt-6 lg:mt-8">
            <div className="bg-red-600 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 inline-block font-black text-lg sm:text-xl lg:text-2xl">
              OUTRIGHT PAYMENT ONLY - NO INSTALLMENTS
            </div>
          </div>
        </div>

        {/* Expert Introduction */}
        <div className="bg-white p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-l-4 sm:border-l-6 lg:border-l-8 border-blue-600">
          <div className="flex flex-col lg:flex-row items-start gap-6 sm:gap-8 lg:gap-12">
            <div className="flex-1">
              <div className="bg-red-600 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 inline-block mb-4 sm:mb-6 lg:mb-8 font-black text-base sm:text-lg lg:text-xl">
                <User className="inline w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 sm:mr-3" />
                13 YEARS REAL ESTATE EXPERT
              </div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-blue-600 mb-4 sm:mb-6 lg:mb-8">Dear Future Bragging Landlord,</h3>
              <div className="text-lg sm:text-xl lg:text-2xl leading-relaxed mb-4 sm:mb-6 lg:mb-8">
                <p className="font-black text-xl sm:text-2xl lg:text-3xl text-red-600 mb-4 sm:mb-5 lg:mb-6">
                  "My Name is Dr Augustine Onwumere and I am proud to name this offer to you because I have been in the Real Estate Business for 13 years and I know my onions when I tell you I do..."
                </p>
                <p className="text-gray-700 text-base sm:text-lg lg:text-xl">
                  I am giving you these plots of land for just ₦6M (No one is doing that, in fact it's a steal) 
                  while others are selling the same size plots in the same area for ₦12M - ₦15M!
                </p>
              </div>
            </div>
            <div className="flex lg:flex-col gap-1 sm:gap-2 lg:gap-3 justify-center lg:justify-start w-full lg:w-auto">
              {[1,2,3,4,5].map((star) => (
                <Star key={star} className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-yellow-400 fill-current" />
              ))}
              <div className="text-center font-black text-blue-600 mt-2 sm:mt-3 lg:mt-4 text-lg sm:text-xl">5-Star Expert</div>
            </div>
          </div>
        </div>

        {/* What You Get */}
        <div className="bg-gradient-to-br from-green-100 to-blue-100 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-4 border-green-600">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-green-600 mb-6 sm:mb-8 lg:mb-12">
            🎁 WHAT YOU GET WHEN YOU INVEST TODAY:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {[
              { icon: Heart, title: 'Instant Documentation', desc: 'Get your papers within 24 hours', color: 'text-red-500' },
              { icon: MapPin, title: 'Physical Allocation August 2025', desc: 'Choose your exact plot location', color: 'text-blue-500' },
              { icon: Eye, title: 'FREE Site Inspection', desc: 'See what you\'re buying before you commit', color: 'text-green-500' },
              { icon: Building, title: 'FREE Building Plans', desc: 'Start planning your dream home immediately', color: 'text-purple-500' }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-4 sm:p-6 lg:p-8 shadow-2xl hover:shadow-3xl transition-all border-l-4 sm:border-l-6 lg:border-l-8 border-green-600">
                <benefit.icon className={`w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 ${benefit.color} mx-auto mb-3 sm:mb-4 lg:mb-6`} />
                <h4 className="text-lg sm:text-xl lg:text-2xl font-black mb-2 sm:mb-3 lg:mb-4 text-center">{benefit.title}</h4>
                <p className="text-gray-600 text-center text-sm sm:text-base lg:text-lg">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Price Comparison */}
        <div className="bg-red-100 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-4 border-red-600">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-red-600 mb-6 sm:mb-8 lg:mb-12">
            😱 LEAVE THE GOSSIP, FACE FACTS!
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            <div className="bg-white p-6 sm:p-8 lg:p-10 border-4 border-red-400 text-center relative">
              <div className="absolute -top-3 sm:-top-4 lg:-top-6 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 sm:px-4 lg:px-6 py-2 sm:py-3 font-black text-sm sm:text-base lg:text-xl">
                OTHER COMPANIES
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-red-600 mb-3 sm:mb-4 lg:mb-6 mt-4 sm:mt-6 lg:mt-8">₦12M - ₦15M</div>
              <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-700">Same area, same 464sqm size</p>
              <p className="text-red-600 font-black mt-2 sm:mt-3 lg:mt-4 text-lg sm:text-xl lg:text-2xl">Why pay more? 🤷‍♂️</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-6 sm:p-8 lg:p-10 text-center relative transform hover:scale-105 transition-transform">
              <div className="absolute -top-3 sm:-top-4 lg:-top-6 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 sm:px-6 lg:px-8 py-2 sm:py-3 font-black animate-pulse text-sm sm:text-base lg:text-xl">
                🔥 YOUR PRICE TODAY
              </div>
              <div className="text-5xl sm:text-6xl lg:text-7xl font-black mb-3 sm:mb-4 lg:mb-6 mt-4 sm:mt-6 lg:mt-8">₦6M</div>
              <p className="text-lg sm:text-xl lg:text-2xl font-bold">464sqm Premium Plot</p>
              <p className="text-yellow-300 font-black text-xl sm:text-2xl lg:text-3xl mt-2 sm:mt-3 lg:mt-4">SAVE ₦9M! 💰</p>
            </div>
          </div>
        </div>

        {/* Estate Features & Neighborhood */}
        <div className="bg-blue-100 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-4 border-blue-600">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-blue-600 mb-6 sm:mb-8 lg:mb-12">
            🏆 ESTATE FEATURES & NEIGHBORHOOD
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {[
              { icon: School, title: 'Admiralty University Nearby', color: 'text-blue-600' },
              { icon: Plane, title: 'Asaba International Airport', color: 'text-green-600' },
              { icon: Shield, title: 'Secured Environment', color: 'text-red-600' },
              { icon: Lightbulb, title: 'Street Lights Installation', color: 'text-yellow-600' },
              { icon: Route, title: 'Good Road Network', color: 'text-purple-600' },
              { icon: Droplets, title: 'Completely Dry Land', color: 'text-cyan-600' }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-4 sm:p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all flex items-center gap-3 sm:gap-4 lg:gap-6 border-l-4 sm:border-l-6 lg:border-l-8 border-blue-600">
                <feature.icon className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 ${feature.color} flex-shrink-0`} />
                <span className="font-black text-blue-600 text-sm sm:text-base lg:text-lg">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-gray-900 text-white p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-yellow-400 mb-6 sm:mb-8 lg:mb-12">
            🌟 TESTIMONIALS FROM OUR CUSTOMERS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-700 p-4 sm:p-6 lg:p-8 border-4 border-yellow-400">
                <div className="flex items-center gap-1 mb-3 sm:mb-4 lg:mb-6">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base lg:text-lg mb-4 sm:mb-5 lg:mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-400 text-black font-black text-sm sm:text-base lg:text-lg flex items-center justify-center">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-black text-yellow-400 text-sm sm:text-base">{testimonial.name}</div>
                    <div className="text-gray-300 text-xs sm:text-sm">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Site Inspection Schedule */}
        <div className="bg-yellow-400 p-4 sm:p-8 lg:p-12 mb-8 sm:mb-12 lg:mb-16 border-4 sm:border-6 lg:border-8 border-red-600">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center text-red-600 mb-4 sm:mb-6 lg:mb-8">
            📅 SITE VISITATION SCHEDULE
          </h3>
          <div className="text-center text-lg sm:text-xl lg:text-2xl font-black text-gray-900 mb-4 sm:mb-6 lg:mb-8">
            SITE VISITATION TAKES PLACE EVERY:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            <div className="bg-white p-4 sm:p-6 lg:p-8 text-center border-4 border-blue-600">
              <h4 className="text-lg sm:text-xl lg:text-2xl font-black text-blue-600 mb-2 sm:mb-3 lg:mb-4">WORK DAYS & SATURDAY</h4>
              <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">10AM, 12 NOON & 2PM Daily</p>
            </div>
            <div className="bg-white p-4 sm:p-6 lg:p-8 text-center border-4 border-green-600">
              <h4 className="text-lg sm:text-xl lg:text-2xl font-black text-green-600 mb-2 sm:mb-3 lg:mb-4">SUNDAYS</h4>
              <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-800">By Special Arrangement</p>
            </div>
          </div>
          <div className="bg-red-600 text-white p-4 sm:p-6 lg:p-8 mt-4 sm:mt-6 lg:mt-8 text-center">
            <h4 className="text-xl sm:text-2xl lg:text-3xl font-black mb-2 sm:mb-3 lg:mb-4">📍 PWAN MAX ANWAI OFFICE</h4>
            <p className="text-sm sm:text-base lg:text-xl font-bold">88 Anwai Road Opposite Squash Club Junction</p>
            <p className="text-sm sm:text-base lg:text-xl font-bold">Government House, Asaba, Delta State</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-4 sm:p-8 lg:p-12 text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 lg:mb-8">
            🚀 READY TO SECURE YOUR FUTURE?
          </h2>
          <p className="text-xl sm:text-2xl lg:text-3xl mb-6 sm:mb-8 lg:mb-12 font-bold">
            Join Smart Investors Building Wealth TODAY!
          </p>
          
          <div className="bg-yellow-400 text-black p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 lg:mb-12 border-4 sm:border-6 lg:border-8 border-white">
            <h4 className="text-xl sm:text-2xl lg:text-3xl font-black mb-4 sm:mb-6 lg:mb-8">⚡ PAYMENT ACCOUNT DETAILS:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 text-center">
              <div className="bg-white p-3 sm:p-4 lg:p-6">
                <p className="font-black text-xs sm:text-sm mb-1 sm:mb-2">ACCOUNT NAME:</p>
                <p className="font-bold text-sm sm:text-base lg:text-lg">Pwan Lands Acquisition Title Procurement Ltd.</p>
              </div>
              <div className="bg-white p-3 sm:p-4 lg:p-6">
                <p className="font-black text-xs sm:text-sm mb-1 sm:mb-2">ACCOUNT NUMBER:</p>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-red-600">0123953050</p>
              </div>
              <div className="bg-white p-3 sm:p-4 lg:p-6">
                <p className="font-black text-xs sm:text-sm mb-1 sm:mb-2">BANK:</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-black">WEMA BANK</p>
              </div>
            </div>
            <p className="text-center mt-3 sm:mt-4 lg:mt-6 font-black text-base sm:text-lg lg:text-xl">
              📧 Send payment receipt to: <span className="text-red-600">Pwantitles@gmail.com</span>
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 justify-center">
            <button 
              onClick={() => setShowForm(true)}
              className="bg-yellow-400 text-black hover:bg-yellow-300 px-6 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 font-black text-lg sm:text-xl lg:text-2xl flex items-center justify-center gap-2 sm:gap-3 lg:gap-4 transition-all transform hover:scale-105"
            >
              <Eye className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
              BOOK FREE SITE INSPECTION
            </button>
            <a 
              href="tel:+2348000000000" 
              className="bg-white text-red-600 hover:bg-gray-100 px-6 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 font-black text-lg sm:text-xl lg:text-2xl flex items-center justify-center gap-2 sm:gap-3 lg:gap-4 transition-all transform hover:scale-105"
            >
              <Phone className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
              CALL NOW FOR INSTANT RESPONSE
            </a>
          </div>
        </div>

        {/* Final Urgency Warning */}
        <div className="bg-yellow-400 p-4 sm:p-8 lg:p-12 border-4 sm:border-6 lg:border-8 border-red-600 text-center mb-8 sm:mb-12 lg:mb-16">
          <AlertTriangle className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-red-600 mx-auto mb-4 sm:mb-6 lg:mb-8 animate-bounce" />
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-red-600 mb-4 sm:mb-6 lg:mb-8">
            ⚠️ FINAL WARNING: PRICE INCREASE IMMINENT!
          </h3>
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 lg:mb-6">
            ₦6M Price ONLY Valid Until <span className="text-red-600 font-black">August 31st, 2025</span>
          </div>
          <div className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 lg:mb-6">
            From September 1st: <span className="text-red-600 font-black">₦10M per plot</span>
          </div>
          <p className="text-xl sm:text-2xl lg:text-3xl font-black text-red-600">
            DON'T SAY WE DIDN'T WARN YOU! 😤
          </p>
        </div>

        {/* Free Book Offer */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 sm:p-8 lg:p-12 text-center mb-8 sm:mb-12 lg:mb-16">
          <Gift className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto mb-4 sm:mb-6 lg:mb-8 text-yellow-400" />
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 lg:mb-8">
            🎁 BONUS: GET MY FREE REAL ESTATE INVESTMENT GUIDE
          </h3>
          <p className="text-lg sm:text-xl lg:text-2xl mb-6 sm:mb-8 lg:mb-10 font-bold">
            Learn Insider Secrets on Real Estate Investment in Nigeria
          </p>
          <button 
            onClick={() => setShowBookForm(true)}
            className="bg-yellow-400 text-black px-6 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 font-black text-lg sm:text-xl lg:text-2xl hover:bg-yellow-300 transition-all flex items-center gap-2 sm:gap-3 lg:gap-4 mx-auto transform hover:scale-105"
          >
            <Download className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
            📖 DOWNLOAD FREE GUIDE NOW
          </button>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white p-4 sm:p-6 lg:p-10 max-w-sm sm:max-w-md w-full border-4 sm:border-6 lg:border-8 border-red-600 max-h-screen overflow-y-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-red-600 mb-4 sm:mb-6 lg:mb-8 text-center">
              🎯 BOOK YOUR FREE SITE INSPECTION
            </h3>
            <div>
              <div className="mb-4 sm:mb-5 lg:mb-6">
                <label className="block text-gray-700 font-black mb-2 sm:mb-3 text-base sm:text-lg">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 border-2 sm:border-4 border-gray-300 focus:outline-none focus:border-red-500 text-base sm:text-lg"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-4 sm:mb-5 lg:mb-6">
                <label className="block text-gray-700 font-black mb-2 sm:mb-3 text-base sm:text-lg">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 border-2 sm:border-4 border-gray-300 focus:outline-none focus:border-red-500 text-base sm:text-lg"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-4 sm:mb-5 lg:mb-6">
                <label className="block text-gray-700 font-black mb-2 sm:mb-3 text-base sm:text-lg">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 border-2 sm:border-4 border-gray-300 focus:outline-none focus:border-red-500 text-base sm:text-lg"
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="mb-4 sm:mb-6 lg:mb-8">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    name="interested"
                    checked={formData.interested}
                    onChange={handleInputChange}
                    className="mr-3 sm:mr-4 w-5 h-5 sm:w-6 sm:h-6 mt-1"
                  />
                  <span className="text-sm sm:text-base text-gray-700 font-bold">
                    I'm interested in purchasing a plot and would like to receive updates
                  </span>
                </label>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-red-600 text-white py-3 sm:py-4 font-black text-base sm:text-lg hover:bg-red-700 transition-colors"
                >
                  SCHEDULE INSPECTION
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-400 text-white py-3 sm:py-4 font-black hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Book Form Modal */}
      {showBookForm && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white p-4 sm:p-6 lg:p-10 max-w-sm sm:max-w-md w-full border-4 sm:border-6 lg:border-8 border-purple-600 max-h-screen overflow-y-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-purple-600 mb-4 sm:mb-6 lg:mb-8 text-center">
              📖 GET YOUR FREE REAL ESTATE GUIDE
            </h3>
            <div>
              <div className="mb-4 sm:mb-5 lg:mb-6">
                <label className="block text-gray-700 font-black mb-2 sm:mb-3 text-base sm:text-lg">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 border-2 sm:border-4 border-gray-300 focus:outline-none focus:border-purple-500 text-base sm:text-lg"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-4 sm:mb-6 lg:mb-8">
                <label className="block text-gray-700 font-black mb-2 sm:mb-3 text-base sm:text-lg">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 border-2 sm:border-4 border-gray-300 focus:outline-none focus:border-purple-500 text-base sm:text-lg"
                  placeholder="Enter your email"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={handleBookSubmit}
                  className="flex-1 bg-purple-600 text-white py-3 sm:py-4 font-black text-base sm:text-lg hover:bg-purple-700 transition-colors"
                >
                  SEND MY GUIDE
                </button>
                <button
                  onClick={() => setShowBookForm(false)}
                  className="flex-1 bg-gray-400 text-white py-3 sm:py-4 font-black hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 sm:py-12 lg:py-16 px-2 sm:px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3 sm:mb-4 lg:mb-6 text-yellow-400">
            Welcome to PROSPERITY HEIGHTS ESTATE PHASE ONE
          </h3>
          <p className="text-xl sm:text-2xl lg:text-3xl mb-4 sm:mb-6 lg:mb-8 font-bold">By Admiralty University, Ibusa, Delta State</p>
          <div className="border-t-2 sm:border-t-4 border-gray-600 pt-6 sm:pt-8 lg:pt-12">
            <p className="text-2xl sm:text-3xl font-black text-red-400 mb-1 sm:mb-2">Dr. Augustine Onwumere</p>
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-400 font-bold mb-4 sm:mb-6 lg:mb-8">Founder, PWAN Real Estate</p>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12 mb-6 sm:mb-8 lg:mb-12">
              <a href="mailto:Pwantitles@gmail.com" className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-blue-400 hover:text-blue-300 text-base sm:text-lg lg:text-xl font-bold">
                <Mail className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                Pwantitles@gmail.com
              </a>
              <a href="tel:+2348000000000" className="flex items-center gap-2 sm:gap-3 lg:gap-4 text-blue-400 hover:text-blue-300 text-base sm:text-lg lg:text-xl font-bold">
                <Phone className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                Call for Immediate Site Inspection
              </a>
            </div>
            <div className="bg-red-600 text-white p-4 sm:p-6 lg:p-8">
              <p className="text-lg sm:text-xl lg:text-2xl font-black leading-relaxed">
                "Your investment is safe today and in the future. We are on ground monitoring things for you. 
                This is what we have been doing for 13 years and we are not stopping anytime soon."
              </p>
            </div>
            <div className="mt-4 sm:mt-6 lg:mt-8 flex items-center justify-center gap-4 sm:gap-6 lg:gap-8">
              <Facebook className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-blue-400 hover:text-blue-300 cursor-pointer" />
              <Instagram className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-pink-400 hover:text-pink-300 cursor-pointer" />
              <Youtube className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-red-400 hover:text-red-300 cursor-pointer" />
            </div>
            <p className="text-base sm:text-lg lg:text-xl font-bold text-gray-400 mt-3 sm:mt-4 lg:mt-6">www.pwanmax.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWANMaxLanding;