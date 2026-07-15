import { FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import { stocks } from '../../data/Stocks';
import StockRow from "../StockRow";

export default function Leftside() {
    const [stockName, setstockName] = useState("");
    const [hideTable, sethideTable] = useState(false);
    const [ShowWatchListSmallMenu, setShowWatchListSmallMenu] = useState(false);
    const [hovered, setHovered] = useState(false);
    const ondelete = () => 0;
    const stockNameChange = () => {
        if (stockName != "") {
            alert(stockName)
        }
    }
    return (
        <>
            <div className="lg:pt-2 bg-white relative">
                <input
                    type="text"
                    placeholder="Search stocks..."
                    className="px-12 w-full py-3 border rounded-md outline-none focus:border-blue-500" />
                <div className="bg-gray-100 text-gray-400 absolute px-2 py-[3px] top-2 md:top-4 right-12 border-r-[2px] border-gray-200">
                    Ctrl + K
                </div>
                <FontAwesome5 name="search" size={15} color="#b0b0b0" className="absolute left-3 top-3 md:top-5" />
                <FontAwesome6 name="sliders" size={15} color="#b0b0b0" className="absolute right-3 top-3 md:top-5 -rotate-90" />
            </div>
            <div className="flex-1 bg-white">
                <div className="flex justify-between items-center py-3">
                    <span className="text-color">
                        Watchlist 1 <span>(4 / 20)</span>
                    </span>
                    <button className="text-blue-600 text-[11px]">
                        <FontAwesome6 name="plus" solid={false} size={9} className="text-blue-600"/> New Group
                    </button>
                </div>
                <div className="border-[2px] border-gray-200 relative">
                    <div className='bg-gray-50 font-semibold border-1 border-gray-100 p-2 w-full flex relative'
                        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
                        <div className="mr-auto flex gap-4 w-1/5">Default (6) </div>
                        {hovered && <>
                            <div className="ml-auto flex gap-4 w-4/5 justify-end " onClick={() => { sethideTable(!hideTable) }}>
                                <span className="text-[1.2rem] hover:text-red-600 pr-10">{hideTable ? (<>&uarr;</>) : (<>&darr;</>)}</span>
                                <span onClick={() => {
                                    sethideTable(hideTable); setShowWatchListSmallMenu(!ShowWatchListSmallMenu)
                                }}
                                    // onMouseEnter={() => sethideTable(!hideTable)}
                                    // onMouseLeave={() =>{ 
                                    //     sethideTable(!hideTable)
                                    // }}
                                    className="text-[1.2rem] hover:text-red-600 absolute px-2 z-50"> ⋮
                                </span>
                            </div>
                        </>}
                    </div>
                    {ShowWatchListSmallMenu && <>
                        <div className="absolute bg-red-600 w-32 right-0 top-8 bg-white flex flex-col border-[1px] border-gray-200"
                            onMouseLeave={() => setShowWatchListSmallMenu(!ShowWatchListSmallMenu)}>
                            <div className="text-[12px] hover:bg-gray-300 px-4 py-1 w-full">Move</div>
                            <div className="text-[12px] hover:bg-gray-300 px-4 py-1 w-full">Sort</div>
                            <div className="text-[12px] hover:bg-gray-300 px-4 py-1 w-full">Delete</div>
                        </div>
                    </>}
                    {/* <div className="flex justify-between items-center px-2 py-1 border-1 border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                        <div>
                            <p className="font-medium text-sm text-green-600">HDFCBANK</p>
                            <p className="text-xs text-gray-400">NSE</p></div><div className="text-right">
                            <p className="text-sm text-green-600">₹742.65</p><p className="text-xs text-green-600">+1.24%</p>
                        </div>
                    </div> */}
                    {!hideTable && stocks.map((stock) => (<StockRow key={stock.stockName} {...stock} onDelete={ondelete} />))}
                    {/* <Watchlist/> */}
                </div>
            </div>

            <div className="absolute bottom-12 border-t-2 border-gray-100 w-full">
                <div className="flex gap-2">
                    <div className="border-t-2 border-transparent py-2 px-4 text-xs font-medium border-orange-600 text-orange-500">1</div>
                    { [2, 3, 4, 5, 6].map((num) => {
                            return (
                                <div className="border-t-2 border-transparent py-2 px-4 text-xs font-medium text-gray-500 hover:border-orange-600 hover:text-orange-500">{num} </div>
                            )
                        })
                    }
                </div>
            </div>

        </>
    )
}