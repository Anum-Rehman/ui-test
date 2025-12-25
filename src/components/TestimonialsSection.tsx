// Testimonials carousel section (Figma style)
// Uses Tailwind CSS and public images

const testimonials = [
    {
        text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.",
        author: "Arash Pourhabibi",
        handle: "@ArashPourhabibi",
        social: "/SVG (1).png",
        bg: "bg-[#7B7BAA] text-white",
        border: "border-transparent"
    },
    {
        text: "My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.",
        author: "Mauricio Sanchez",
        handle: "@m741s",
        social: "/SVG.png",
        bg: "bg-[#E2C1A1] text-[#232328]",
        border: "border-transparent"
    },
    {
        text: "For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!",
        author: "Meredith Sweet",
        handle: "@meredith.sweet.silberstein",
        social: "/fb.png",
        bg: "bg-[#7B5C8B] text-white",
        border: "border-[#FFD700] border-2"
    }
];

export default function TestimonialsSection() {
    return (
        <>
            <section className="w-full px-4 relative top-[-80px]">
                <div className="max-w-7xl mx-auto w-full justify-center items-center">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-6">
                        <h2 className="text-[#232328] text-2xl md:text-3xl font-bold text-center md:text-left">Setapp in your words.</h2>
                        <div className="flex items-center justify-center md:justify-end gap-3 w-full md:w-auto">
                            <span className="text-[#232328] text-base font-normal">What you say about how Setapp powers you up.</span>
                            <img src="/fb1.png" alt="Facebook" />
                            <img src="/twit.png" alt="Twitter" />
                            <img src="/insta.png" alt="Instagram" />
                            <img src="/yt.png" alt="YouTube" />
                        </div>
                    </div>
                    {/* Cards */}
                    <div className="flex flex-col md:flex-row gap-7 justify-center items-stretch w-full mb-8">
                        {testimonials.map((t, i) => (
                            <div key={i} className={`rounded-xl p-0 flex flex-col justify-between min-w-[280px] max-w-[344px] w-full shadow ${t.bg} border border-[#E5E7EB]`}>
                                <div className="p-8 pb-6">
                                    <p className="text-lg font-medium mb-6">{t.text}</p>
                                </div>
                                {/* Author/footer area with gray bg */}
                                <div className="bg-[#F5F6F7] rounded-b-xl px-8 py-4 flex items-end justify-between">
                                    <div>
                                        <div className="font-semibold text-[12px] text-[#232328] dark:text-white mb-0.5">{t.author}</div>
                                        <div className="text-[11px] opacity-70 text-[#232328] dark:text-white">{t.handle}</div>
                                    </div>
                                    <img src={t.social} alt="social" />
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Carousel dots and arrows */}
                    <div className="flex items-center justify-center gap-4">
                        <div className="flex gap-4">
                            <span className="w-2.5 h-2.5 bg-[#232328] rounded-full inline-block"></span>
                            <span className="w-2.5 h-2.5 bg-gray-300 rounded-full inline-block"></span>
                            <span className="w-2.5 h-2.5 bg-gray-300 rounded-full inline-block"></span>
                            <span className="w-2.5 h-2.5 bg-gray-300 rounded-full inline-block"></span>
                            <span className="w-2.5 h-2.5 bg-gray-300 rounded-full inline-block"></span>
                            <span className="w-2.5 h-2.5 bg-gray-300 rounded-full inline-block"></span>
                        </div>
                    </div>
                    
                </div>
                <div className="border-b border-black w-full pt-20"></div>

            </section>
        </> 
    );
}
