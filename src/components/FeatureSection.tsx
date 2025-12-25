// Pixel-perfect FeatureSection for "What you get on Setapp" (Figma)
// Uses Tailwind CSS and public images

export default function FeatureSection() {
  return (
    <>
      <div className="border-b-[#E5E5E5] flex items-center mx-auto justify-center border-[1px] mb-1.5 w-full max-w-7xl"></div>
    <section className="w-full flex flex-col items-center justify-center bg-[#232328] px-4 pt-20 pb-8">
      <div className="w-full max-w-7xl flex flex-col gap-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16 gap-6">
          <h2 className="text-white text-3xl md:text-4xl font-bold text-center md:text-left">What you get on Setapp.</h2>
          <p className="text-gray-300 text-lg text-center md:text-right max-w-xl md:max-w-md">
            With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
          </p>
        </div>
        {/* Feature Card */}
        <div className="w-full flex justify-center">
          <div className="bg-[#F7B6C9] rounded-2xl shadow-xl p-0 w-full flex flex-col md:flex-row items-center overflow-hidden">
            {/* Left: Icon and Title */}
            <div className="flex flex-col gap-4 px-8 pt-14 w-full">
              <div className="flex items-center gap-4">
                <img src="/f-icon.png.png" alt="Macpaw Icon" className="pl-3 w-20 h-16" />
                <div>
                  <h3 className="text-xl font-semibold text-[#232328] mb-1">Keep your Mac clean</h3>
                  <p className="text-[#232328] text-base font-normal">Remove junk, scan for malware, wipe email attachments</p>
                </div>
              </div>
              {/* Feature image below heading */}
              <img src="/featuree.png" alt="System Junk Screenshot" className="rounded-xl w-full mt-6" />
            </div>           
          </div>
          
        </div>
      </div>
    </section>
    </>
  );
}
