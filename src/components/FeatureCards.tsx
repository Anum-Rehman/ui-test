export default function FeatureCards() {
    return (
        <section className="w-full bg-[#232328] flex flex-col items-center justify-center px-4 pb-96">
                <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Card 1: Write code */}
                    <div className="bg-[#F8F6F1] rounded-2xl shadow-xl p-1 flex flex-col items-start min-h-[420px]">
                        <img src="/code.png.png" alt="Write code screenshot" className="rounded-lg w-full" />
                        <div className="mx-14">
                            <img src="/icon-coderunner.png.png" alt="Write code icon" className=" mb-6" />
                            <h3 className="text-[#232328] text-xl font-semibold mb-2">Write code</h3>
                            <p className="text-[#232328] text-base font-normal">Create applications in more than 25 languages</p>
                        </div>
                    </div>
                    {/* Card 2: Join meetings */}
                    <div className="bg-[#3B4A6B] rounded-2xl shadow-xl flex flex-col items-start">
                        <div className="flex flex-col mx-14 mt-14">
                            <img src="/icon-meeter.png.png" alt="Meeter icon" className="w-10 h-10 mb-6" />
                            <h3 className="text-white text-xl font-semibold mb-2">Join meetings in a click</h3>
                            <p className="text-white text-base font-normal">Quickly access links to your meetings from menu bar</p>
                        </div>
                        <img src="/meeter@2x.png.png" alt="Meeter screenshot" className="rounded-lg w-full mt-12" />
                    </div>
                </div>
                {/* View all superpowers link */}
                <div className="w-full flex justify-center mt-18">
                    <button className="flex items-center gap-2 text-white text-lg font-medium hover:underline transition">
                        <span>&rarr;</span> View all superpowers
                    </button>
                </div>
                <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 mb-20">
                    <h2 className="text-white text-3xl md:text-4xl font-bold text-center md:text-left">Your Setapp Journey</h2>
                    <p className="text-gray-300 text-md text-center md:text-left max-w-xl md:max-w-md">
                        Type in your task into setapp search and get instant app recomendations
                    </p>
                </div>
                <div className="border-b-[#E5E5E5] flex items-center mx-auto justify-center border-[1px] mb-1.5 w-full max-w-7xl"></div>

        </section>
    );
}
