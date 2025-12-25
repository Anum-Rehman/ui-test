// Pixel-perfect Banner component for Figma hero section
// Uses SVGs from public folder and Tailwind CSS

export default function Banner() {
  return (
    <div className="w-full flex justify-center items-center">
    <section className="bg-[#232328] flex flex-col items-center w-[60%] justify-center relative overflow-hidden py-16 px-5">
      {/* Centered Logo */}
      <div className="mb-8">
        <img src="/logo.svg.png" alt="Logo" width={120} height={120} className="mx-auto" />
      </div>
      {/* Main Heading */}
      <h1 className="text-white text-[44px] md:text-[56px] font-extrabold text-center leading-tight mb-6 tracking-tight" style={{fontFamily: 'Inter, Arial, sans-serif'}}>
        Dozens of apps.<br />One subscription.<br />
        <span>$9.99</span>
      </h1>
      {/* Subheading and Buttons */}
      <div className="flex flex-col items-center gap-6 mb-8">
        <div className="flex gap-3">
          <button className="bg-white text-black px-6 py-2 rounded-lg font-400 text-base shadow hover:bg-gray-200 transition">Try free for 7 days</button>
          <button className="bg-white text-white px-3 py-2 rounded-lg flex items-center gap-2 border border-white/20 shadow hover:bg-[#333] transition">
            <img src="/apple.svg.png" alt="Apple" width={24} height={24} />
          </button>
          <button className="bg-white text-black px-3 py-2 rounded-lg flex items-center gap-2 border border-white/20 shadow hover:bg-gray-200 transition">
            <img src="/google.svg.png" alt="Google" width={24} height={24} />
          </button>
        </div>
        <p className="text-gray-300 text-center w-[19rem] text-base font-medium">Power up your workflow with Setapp, a smart way to get apps.</p>
      </div>
      {/* Decorative Sticky Notes - Images - Positioned exactly like demo image */}
      {/* Left side images container */}
      <div className="absolute left-2 md:left-4 xl:left-6 top-0 bottom-0 w-auto hidden md:block z-10">
        <div className="relative h-full w-40">
          <div className="absolute top-[5%] left-0" style={{ transform: 'rotate(-8deg)' }}>
            <img src="/pics.png" alt="Work with Pics" className="w-28 md:w-32 xl:w-36 h-28 md:h-32 xl:h-36 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute top-[22%] left-4" style={{ transform: 'rotate(5deg)' }}>
            <img src="/pdf.png" alt="VPN · PDF · AD BLOCKER" className="w-20 md:w-24 xl:w-28 h-20 md:h-24 xl:h-28 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute top-[38%] left-2" style={{ transform: 'rotate(-12deg)' }}>
            <img src="/teamwork.png" alt="Boost Teamwork" className="w-28 md:w-32 xl:w-36 h-28 md:h-32 xl:h-36 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute bottom-[28%] left-6" style={{ transform: 'rotate(-5deg)' }}>
            <img src="/secure.png" alt="Stay Secure" className="w-24 md:w-28 xl:w-32 h-24 md:h-28 xl:h-32 object-contain drop-shadow-lg" />
          </div>
        </div>
      </div>
      
      {/* Right side images container */}
      <div className="absolute right-5 md:right-4 xl:right-6 top-0 bottom-0 w-auto hidden md:block z-10">
        <div className="relative h-full w-40">
          <div className="absolute top-[6%] right-0" style={{ transform: 'rotate(10deg)' }}>
            <img src="/wifi.svg.png" alt="Fix Wifi" className="w-28 md:w-32 xl:w-36 h-28 md:h-32 xl:h-36 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute top-[16%] left-[-45px]" style={{ transform: 'rotate(-6deg)' }}>
            <img src="/plan.png" alt="Plan Your Day" className="w-24 md:w-28 xl:w-32 h-24 md:h-28 xl:h-32 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute bottom-[41%] left-[-30px]" style={{ transform: 'rotate(10deg)' }}>
            <img src="/manage.png" alt="Manage Your Mac" className="w-24 md:w-28 xl:w-32 h-24 md:h-28 xl:h-32 object-contain drop-shadow-lg" />
          </div>
          <div className="absolute top-[32%] right-2" style={{ transform: 'rotate(12deg)' }}>
            <img src="/converter.png" alt="Convert HEIC/JPG" className="w-20 md:w-24 xl:w-28 h-20 md:h-24 xl:h-28 object-contain drop-shadow-lg" />
          </div>
        
          <div className="absolute bottom-[25%] right-2" style={{ transform: 'rotate(-4deg)' }}>
            <img src="/code.png" alt="Code Easier" className="w-28 md:w-32 xl:w-36 h-28 md:h-32 xl:h-36 object-contain drop-shadow-lg" />
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
