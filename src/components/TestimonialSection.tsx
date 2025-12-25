export default function TestimonialSection() {
  return (
    <>
      <section className="w-full flex flex-col items-center justify-center px-4 relative  top-[-252px]">
        {/* <div className="max-w-7.5xl w-full mx-auto"> */}
          <div className="max-w-[90rem] w-full mx-auto">
          <div className="flex flex-col md:flex-row bg-[#765070] rounded-2xl overflow-hidden shadow-xl relative">
            {/* Left: Testimonial text */}
            <div className="flex-1 flex flex-col justify-center px-10 w-100px text-white min-h-[340px] relative">
              <p className="text-lg md:text-xl font-medium mb-6">
                Musicians like Jason use Setapp to push the limits of their creativity, dancing through tasks for more time to play.
              </p>
              <span className="text-base font-light opacity-80">Jason Staczek</span>
              {/* Play button */}
              <button className="mt-8 w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-lg hover:scale-105 transition absolute left-10 bottom-10 md:static md:mt-8">
                <img src="/Vector.png" alt="Play" />
              </button>
            </div>
            {/* Right: Image */}
            <div className="flex-1 flex items-center justify-center bg-[#765070] pt-10">
              <img src="/image 67.png" alt="Jason Staczek" className="rounded-2xl object-cover w-[340px] h-[340px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px] xl:w-[420px] xl:h-[420px]" />
            </div>
          </div>
        </div>
        
      </section>
    </>
  );
}
