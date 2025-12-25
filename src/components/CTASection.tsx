// Call-to-action section above footer (Figma style)
// Uses Tailwind CSS and public images

export default function CTASection() {
    return (
        <>
            <section className="w-full flex justify-start items-start px-6">
                <div className="max-w-[90rem] mx-auto py-20 w-full bg-[#F5F5F5] p-6 rounded-2xl shadow flex flex-col items-start relative">
                    {/* Logo */}
                    <img src="/setapp-logo.svg.png" alt="Logo" className="w-[56px] h-[100px] mb-6" />
                    {/* Main CTA box */}
                    <div className="w-full rounded-md mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#232328] leading-tight">
                            Superpowers starting $9.99/month.<br />
                            Free for 7 days.
                        </h2>
                    </div>
                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button className="bg-[#232328] text-white px-6 py-2 rounded font-semibold text-base shadow hover:bg-[#FFD700] hover:text-[#232328] transition">Get started now</button>
                        <button className="bg-transparent border border-[#232328] text-[#232328] px-6 py-2 rounded font-400 text-base shadow hover:bg-[#F5F6F7] transition">More about Setapp</button>
                    </div>
                </div>
            </section>
        </>
    );
}
