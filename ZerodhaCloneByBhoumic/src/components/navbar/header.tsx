import { Link } from 'expo-router';
import { useState } from 'react';
export default function Header() {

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
                            <p className="font-medium text-gray-700">
                                NIFTY 50&nbsp;&nbsp;
                                <span className="text-red-500">
                                    23382.60 <span className="text-gray-400 inline-block">-109.75 (-0.46%)&nbsp;</span>
                                </span>
                            </p>
                        </div>
                        <div className=''>
                            <p className="font-medium text-gray-700">
                                SENSEX&nbsp;&nbsp;
                                <span className="text-red-500">
                                    74267.34 <span className="text-gray-400 inline-block">-109.75 (-0.46%)</span>
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full lg:w-[70%] px-5 lg:px-2">
                        <div className="gap-4 md:gap-5 flex items-center justify-between">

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

                        <div className="flex items-center gap-12 block lg:relative">
                            <div className="hidden lg:flex items-center text-sm lg:relative">
                                <Link href="/" className="px-6 py-4 text-xs border-b-2 border-red-200 hover:bg-red-100 outline-none text-orange-500 font-medium text-[13px]">
                                    Dashboard
                                </Link>

                                <Link href="/orders" className='px-6 py-4 text-xs border-b-2 border-gray-200 hover:bg-gray-100 outline-none text-[13px] text-gray-500'>
                                    Orders
                                </Link>

                                <Link href="/holdings" className='px-6 py-4 text-xs border-b-2 border-gray-200 hover:bg-gray-100 outline-none text-[13px] text-gray-500'>
                                    Holdings
                                </Link>

                                <Link href="/positions" className='px-6 py-4 text-xs border-b-2 border-gray-200 hover:bg-gray-100 outline-none text-[13px] text-gray-500'>
                                    Positions
                                </Link>

                                <Link href="/funds" className='px-6 py-4 text-xs border-b-2 border-gray-200 hover:bg-gray-100 outline-none text-[13px] text-gray-500'>
                                    Funds
                                </Link>

                            </div>
                            <div className="flex items-center justify-between gap-4 xl:gap-8 text-sm relative lg:border-l-[2px] lg:border-gray-200 pl-1 lg:pl-4">
                                {/* <button className='icon icon-shopping-cart'>
                                    B
                                </button>
                                <button>
                                    B
                                </button> */}
                                <div className='inline-block text-[10px] md:text-sm flex items-center gap-2'>
                                    <div
                                        onClick={menuOpenFunc}
                                        className="h-6 w-6 text-[9px] md:w-6 md:h-6 md:text-[9px] rounded-full bg-purple-200 flex items-center justify-center ">
                                        BG
                                    </div>
                                    <div className="text-gray-700">SEIS</div>
                                </div>

                            </div>

                        </div>


                    </div>

                    {menuOpen && (
                        <div className="absolute top-12 w-full h-[99vh] bg-white shadow-xl border-t z-50 sm:right-2 sm:w-60 sm:h-auto bg-white shadow-md border-2 border-gray-200 overflow-y-scroll">
                            <div className="flex flex-col h-full">
                                <div className="flex items-start py-3 px-5 border-b flex-col">
                                    <div>
                                        <p className="text-lg">Bhoumic Garg</p>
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
                                        <Link
                                            href="/marketwatch"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none lg:hidden"
                                        >
                                            Marketwatch
                                        </Link>
                                        <Link
                                            href="/"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/orders"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Orders
                                        </Link>
                                        <Link
                                            href="/holdings"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Holdings
                                        </Link>
                                        <Link
                                            href="/positions"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Positions
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Bids
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Funds
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Support
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
                                        >
                                            Logout
                                        </Link>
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