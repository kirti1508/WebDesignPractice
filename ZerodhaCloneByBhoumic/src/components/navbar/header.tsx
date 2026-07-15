import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import { Href, Link, usePathname } from 'expo-router';
import { useState } from 'react';
import NavLink from '../ui/NavLink';
type LinkDetail = { href: any, text: any, active?: boolean, handlerFunc?: () => void }

function nav_link(LinkDetail: LinkDetail) {
    const pathname = usePathname();
    const active = LinkDetail.href == pathname;
    const baseclass = "px-4 py-4 text-xs border-b-2 outline-none text-[13px]";
    const activeClass = "border-red-200 hover:bg-red-100 font-bold text-orange-500";
    const inactiveClass = "border-gray-200 hover:bg-gray-100 text-color-default";
    return (
        <>
            <Link 
            key={LinkDetail.text}
            href={LinkDetail.href}
            onPress={() => LinkDetail.handlerFunc?.()}
                className={`${baseclass} 
                ${active ? activeClass : inactiveClass}
                ${LinkDetail.href == "/marketwatch" && "lg:hidden"}
                `}>
                {LinkDetail.text}
            </Link>

        </>
    )
}

export default function Header() {
    type NavLinkItem = { href: Href; title: string; };
    const navlinks: NavLinkItem[] = [
        { href: "/marketwatch", title: "Marketwatch", },
        { href: "/", title: "Dashboard", },
        { href: "/orders", title: "Orders", },
        { href: "/holdings", title: "Holdings", },
        { href: "/positions", title: "Positions", },
        { href: "/bids", title: "Bids", },
        { href: "/funds", title: "Funds", },
    ]
    const [isChecked, setIsChecked] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuOpenFunc = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <>
            <header className='bg-white text-xs shadow-md border-b-[2px] border-gray-200'>
                <div className="flex h-12 items-center mx-auto w-full max-w-[1440px] relative z-50">
                    <div className="hidden lg:flex lg:grid lg:grid-cols-2 text-xs lg:w-[30%] items-center justify-center px-2 h-full lg:border-r-[1px] lg:border-gray-200">
                        <div className=''>
                            <p className="font-semibold text-gray-700">
                                NIFTY 50&nbsp;
                                <span className="text-red-500 inline-block">23382.60</span>
                                <span className="text-gray-400 inline-block">-109.75 (-0.46%)</span>
                            </p>
                        </div>
                        <div className=''>
                            <p className="font-semibold text-gray-700">
                                SENSEX&nbsp;
                                <span className="text-red-500 inline-block">74267.34</span>
                                <span className="text-gray-400 inline-block">-109.75 (-0.46%)</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full lg:w-[70%] px-6">
                        <div className="gap-4 flex items-center justify-between">

                            <img className='h-5 w-5' src="https://kite.zerodha.com/static/images/kite-logo.svg" alt="svg" />
                            {/* <h1 className="text-lg font-medium text-orange-500 text-xs">
                            </h1> */}

                            {/* <div className="text-xs py-1 hidden lg:flex items-center justify-between border rounded-md text-sm overflow-hidden w-44">
                                <span className="px-4 py-1 text-gray-600">
                                    Default
                                </span>
                                <span className="bg-red-100 text-red-500 px-2 ml-auto text-xs font-semibold">New</span>
                                <span className="mx-1">&darr;</span> 
                                <span className='bg-gray-100 px-3 py-1 ml-auto'>BB</span>
                            </div> */}

                        </div>

                        <div className="flex items-center block lg:relative">
                            <div className="hidden lg:flex items-center text-sm lg:relative">
                                {navlinks.map((link) => {
                                    return (
                                        <NavLink href={link.href} text={link.title} />
                                    )
                                })}

                            </div>
                            <div className="flex items-center justify-between gap-8 xl:gap-4 text-sm relative lg:border-l-[2px] lg:border-gray-200 pl-1 lg:pl-4">
                                <FontAwesome5 name="shopping-cart" size={15} className="text-gray-600" />
                                <FontAwesome name="bell" size={15} className="text-gray-600" />
                                <div className='inline-block flex items-center gap-2'>
                                    <div
                                        onClick={menuOpenFunc}
                                        className="h-4 w-4 text-[7px] text-purple-300 rounded-full bg-purple-100 flex items-center justify-center font-bold">
                                        BG
                                    </div>
                                    <div onClick={menuOpenFunc} className="hidden lg:flex text-gray-700 hover:text-orange-600">SEI892</div>
                                </div>

                            </div>

                        </div>


                    </div>

                    {menuOpen && (
                        <div className="absolute top-12 w-full h-[99vh] bg-white shadow-xl border-t z-50 sm:right-2 sm:w-60 sm:h-auto bg-white shadow-md border-2 border-gray-200 overflow-y-scroll">
                            <div className="flex flex-col h-full">
                                <div className="flex items-start py-3 px-5 border-b flex-col">
                                    <div>
                                        <p className="text-lg -mb-2">Bhoumic Garg</p>
                                        <p className="text-sm">user@gmail.com</p>
                                    </div>
                                </div>
                                <nav className="flex-1">
                                    <div className="flex flex-col">
                                        <div
                                            className="flex justify-between px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Privacy Mode
                                            <div className="relative inline-block w-11 h-5">
                                                <input
                                                    id="switch-component"
                                                    type="checkbox"
                                                    checked={isChecked}
                                                    onChange={() => setIsChecked(!isChecked)}
                                                    className="peer appearance-none w-11 h-5 bg-slate-100 rounded-full checked:bg-slate-800 cursor-pointer transition-colors duration-300"
                                                />

                                                <label
                                                    htmlFor="switch-component"
                                                    className="absolute top-0 left-0 w-5 h-5 bg-white rounded-full border border-slate-300 shadow-sm transition-transform duration-300 peer-checked:translate-x-6 peer-checked:border-slate-800 cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                        {[...navlinks,
                                        { href: "/logout", title: "Logout" }
                                        ].map((link) => (
                                            <NavLink href={link.href} text={link.title} handlerFunc={() => setMenuOpen(false)} />
                                        ))}
                                    </div>
                                </nav>
                            </div>
                        </div>
                    )}

                </div>
            </header>
        </>
    )
}