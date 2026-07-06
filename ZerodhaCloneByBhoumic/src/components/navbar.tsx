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
            <header className='header'>
                <div className="flex h-12 items-center mx-auto w-full max-w-[1440px] relative z-50">
                    <div className="header-left">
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

                            <div className="text-xs py-1 hidden lg:flex items-center justify-between border rounded-md text-sm overflow-hidden w-44">
                                <span className="px-4 py-1 text-gray-600">
                                    Default
                                </span>
                                <span className="bg-red-100 text-red-500 px-2 ml-auto text-xs font-semibold">New</span>
                                <span className="mx-1">&darr;</span>
                                <span className='bg-gray-100 px-3 py-1 ml-auto'>BB</span>
                            </div>

                        </div>

                        <div className="flex items-center gap-12 block lg:relative">
                            <div className="navbar">
                                <Link href="/" className="text-orange-500 font-medium text-[13px]">
                                    Dashboard
                                </Link>

                                <Link href="/orders" className=' text-gray-2'>
                                    Orders
                                </Link>

                                <Link href="/holdings" className=' text-gray-2'>
                                    Holdings
                                </Link>

                                <Link href="/positions" className=' text-gray-2'>
                                    Positions
                                </Link>

                                <Link href="/funds" className=' text-gray-2'>
                                    Funds
                                </Link>

                            </div>
                            <div className="notification-btn">
                                <button className='icon icon-shopping-cart'>
                                    B
                                </button>
                                <button>
                                    B
                                </button>
                                <div className='inline-block text-[10px] md:text-sm flex items-center gap-2'>
                                    <div
                                        onClick={menuOpenFunc}
                                        className="h-6 w-6 text-[10px] md:w-6 md:h-6 md:text-sm rounded-full bg-purple-200 flex items-center justify-center ">
                                        BG
                                    </div>
                                    <div className="text-gray-700">SEIS</div>
                                </div>

                            </div>

                        </div>


                    </div>

                    {menuOpen && (
                        <div className="menuopen">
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
                                            className="nav-links lg:hidden"
                                        >
                                            Marketwatch
                                        </Link>
                                        <Link
                                            href="/"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/orders"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Orders
                                        </Link>
                                        <Link
                                            href="/holdings"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Holdings
                                        </Link>
                                        <Link
                                            href="/positions"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Positions
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Bids
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Funds
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
                                        >
                                            Support
                                        </Link>
                                        <Link
                                            href="/funds"
                                            onPress={() => setMenuOpen(false)}
                                            className="nav-links"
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

// import { Link } from 'expo-router';
// import { useState } from 'react';
// import '../../global.css';

// export default function Navbar() {
//     const [isChecked, setIsChecked] = useState(false);
//     const [menuOpen, setMenuOpen] = useState(false);
//     const menuOpenFunc = () => {
//         setMenuOpen(!menuOpen);
//     };

//     return (
//         <header className="border-b bg-white relative">
//             <div className="h-16 px-4 md:px-8 flex items-center justify-between">
//                 <div className="flex items-center gap-4 md:gap-8">

//                     <h1 className="text-lg font-medium text-orange-500">
//                         TradeX
//                     </h1>

//                     <div className="hidden lg:flex items-center border rounded-md text-sm overflow-hidden">
//                         <span className="px-4 py-2 text-gray-600">
//                             Default
//                         </span>

//                         <span className="px-3 py-2 bg-gray-100">
//                             BB
//                         </span>
//                     </div>

//                 </div>

//                 <div className="flex items-center gap-8 lg:relative">
//                     <div className="hidden lg:flex items-center gap-8 text-sm lg:relative">
//                         <Link href="/" className="text-orange-500 font-medium">
//                             Dashboard
//                         </Link>

//                         <Link href="/orders">
//                             Orders
//                         </Link>

//                         <Link href="/holdings">
//                             Holdings
//                         </Link>

//                         <Link href="/positions">
//                             Positions
//                         </Link>

//                         <Link href="/funds">
//                             Funds
//                         </Link>

//                         <button>
//                             🔔
//                         </button>
//                     </div>
//                     <div
//                         onClick={menuOpenFunc}
//                         className="relative mb-1 h-6 w-6 text-[10px] md:w-8 md:h-8 md:text-sm rounded-full bg-purple-200 flex items-center justify-center ">
//                         BG
//                     </div>

//                 </div>

//                 {/* <button
//                     className="lg:hidden text-2xl"
//                     onClick={() => setMenuOpen(!menuOpen)}
//                 >
//                     {menuOpen ? '✕' : '☰'}
//                 </button> */}

//             </div>

//             {menuOpen && (
//                 <div className="absolute top-12 w-full h-[99vh] bg-white shadow-xl border-t z-50 
//                 sm:right-2 sm:w-60 sm:h-auto bg-white shadow-md border-2 border-gray-200 overflow-y-scroll
//                 ">
//                     <div className="flex flex-col h-full">
//                         <div className="flex items-start py-3 px-5 border-b flex-col">
//                             <div>
//                                 <p className="text-lg">Bhoumic Garg</p>
//                                 <p className="text-sm">user@gmail.com</p>
//                             </div>
//                         </div>
//                         <nav className="flex-1">
//                             <div className="flex flex-col">
//                                 <div
//                                     className="flex justify-between px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Privacy Mode
//                                     <div className="relative inline-block w-11 h-5">
//                                         <input
//                                             id="switch-component"
//                                             type="checkbox"
//                                             checked={isChecked}
//                                             onChange={() => setIsChecked(!isChecked)}
//                                             className="peer appearance-none w-11 h-5 bg-slate-100 rounded-full checked:bg-slate-800 cursor-pointer transition-colors duration-300"
//                                         />

//                                         <label
//                                             htmlFor="switch-component"
//                                             className="absolute top-0 left-0 w-5 h-5 bg-white rounded-full border border-slate-300 shadow-sm transition-transform duration-300 peer-checked:translate-x-6 peer-checked:border-slate-800 cursor-pointer"
//                                         />
//                                     </div>
//                                 </div>
//                                 <Link
//                                     href="/marketwatch"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Marketwatch
//                                 </Link>
//                                 <Link
//                                     href="/"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Dashboard
//                                 </Link>
//                                 <Link
//                                     href="/orders"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Orders
//                                 </Link>
//                                 <Link
//                                     href="/holdings"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Holdings
//                                 </Link>
//                                 <Link
//                                     href="/positions"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Positions
//                                 </Link>
//                                 <Link
//                                     href="/funds"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Bids
//                                 </Link>
//                                 <Link
//                                     href="/funds"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Funds
//                                 </Link>
//                                 <Link
//                                     href="/funds"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Support
//                                 </Link>
//                                 <Link
//                                     href="/funds"
//                                     onPress={() => setMenuOpen(false)}
//                                     className="px-6 py-4 text-xs border-b-2 border-gray-200  text-sm hover:bg-gray-100 outline-none"
//                                 >
//                                     Logout
//                                 </Link>
//                             </div>
//                         </nav>
//                     </div>
//                 </div>
//             )}

//         </header>
//     );
// }