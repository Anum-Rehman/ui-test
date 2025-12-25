export default function Footer() {
    const footerTab1 = [
        {title: 'Home', link: '/', sublinks: []},
        {title: 'How it Works', link: '#', sublinks: []},
        {title: 'All Apps', link: '#', sublinks: []},
        {title: 'Pricing', link: '#', sublinks: []},
        {title: 'Setapp for Teams', link: '#', sublinks: []},
        {title: 'Blog', link: '#', sublinks: []},
        {title: 'Podcast', link: '#', sublinks: []},
        {title: 'Download', link: '#', sublinks: []},
    ];

    const footerTab2 = [
        {title: 'About', link: '#', sublinks: []},
        {title: 'Support', link: '#', sublinks: []},
        {title: 'Education Discount', link: '#', sublinks: []},
        {title: 'Family Plan', link: '#', sublinks: []},
        {title: 'For Developers', link: '#', sublinks: []},
        {title: 'Gift Cards', link: '#', sublinks: []},
        {title: 'Redeem Card or Code', link: '#', sublinks: []},
        {title: 'Setapp Reviews', link: '#', sublinks: []},
        {title: 'Affiliate Program', link: '#', sublinks: []},
        {title: 'Mac Developer Survey 2023', link: '#', sublinks: []},
    ];

    const footerTab3 = [
        {title: 'Getting started with Setapp', link: '#', sublinks: []},
        {title: 'Remote access to other Mac', link: '#', sublinks: []},
        {title: 'Fix macOS Ventura problems', link: '#', sublinks: []},
        {title: 'Best productivity apps', link: '#', sublinks: []},
        {title: 'Fix macOS Ventura problems', link: '#', sublinks: []},
        {title: 'Best YouTube downloaders', link: '#', sublinks: []},
        {title: 'Uninstall apps', link: '#', sublinks: []},
    ];

    return (
        <footer className="w-full bg-[#232328] text-white pt-16 pb-8 px-12">
            <div className="max-w-8xl w-full flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-center pt-[250px]">
                {/* Left: Logo and newsletter */}
                <div className="flex flex-col gap-6 w-full md:w-180">
                    <div className="flex items-center gap-2 mb-6">
                        <img src="/setapp-logo.svg.png" alt="Setapp Logo" className="w-8 h-10" />
                        <span className="font-bold text-lg tracking-wide">SETAPP</span>
                    </div>
                    <div>
                        <div className="text-sm mb-2">Updates from our team, written with love <span className="text-[#FFD700]">❤️</span></div>
                        <form className="flex items-center bg-[#404547] mt-6 w-90 border border-[#6B7280] rounded overflow-hidden">
                            <input type="email" placeholder="Enter your email" className="bg-transparent px-4 py-2 text-white outline-none w-full placeholder:text-[#A1A1AA]" />
                            <button type="submit" className="bg-white px-4 py-2 hover:bg-[#FFD700] transition">
                                <span className="text-2xl text-black">&rarr;</span>
                            </button>
                        </form>
                    </div>
                </div>
                {/* Center: Links */}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
                    <div className="flex flex-col gap-2">
                        {footerTab1.map((item, index) => (
                            <a href={item.link} className="hover:underline" key={`${item.title}-${index}`}>{item.title}</a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2">
                        {footerTab2.map((item, index) => (
                            <a href={item.link} className="hover:underline" key={`${item.title}-${index}`}>{item.title}</a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2">
                        {footerTab3.map((item, index) => (
                            <a href={item.link} className="hover:underline" key={`${item.title}-${index}`}>{item.title}</a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center mb-2 md:mb-0">
                    <p className='bg-[#969799] px-2 py-1 text-[11px]'>DMCA</p>
                    <p className='bg-[#404547] px-2 py-1 text-[11px]'>PROTECTED</p>
                </div>
                <div className="flex items-center gap-2">
                    <img src="/en.svg.png" alt="English" className="h-4" />
                    <span>English</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
            {/* Bottom bar */}
            <div className="max-w-8xl mx-auto w-full mt-10 border-t border-[#E5E5E5] pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-[#A1A1AA] gap-4">
                <div className="flex-1 text-start">©2023 Setapp Limited. 7 Pallow Street, Youghal, Co. Cork, P36YE14, Ireland. Reg. 594165. VAT ID: IE3450016H</div>
                <div className="flex items-center justify-center md:justify-end gap-3 w-full md:w-auto">
                    <span className="text-[#232328] text-base font-normal">What you say about how Setapp powers you up.</span>
                    <img src="/f-fb.png" alt="Facebook" />
                    <img src="/f-twit.png" alt="Twitter" />
                    <img src="/f-insta.png" alt="Instagram" />
                    <img src="/f-yt.png" alt="YouTube" />
                </div>                
            </div>
            <div className="flex items-center gap-4 my-6">
          <a href="#" className="hover:underline text-[#969799] text-[12px]">Terms of Use</a>
          <a href="#" className="hover:underline text-[#969799] text-[12px]">Privacy Policy</a>
        </div>
        </footer>
    );
}
