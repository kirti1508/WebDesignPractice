
import { useState } from "react";
import { stocks } from '../../data/Stocks';
import StockRow from "../StockRow";


export default function Leftside() {
    const [hideTable, sethideTable] = useState(false);
    const [ShowWatchListSmallMenu, setShowWatchListSmallMenu] = useState(false);
    const [hovered, setHovered] = useState(false);
    const ondelete = () => 0;
    return (
        <>

            <div className="lg:pt-2 bg-white">

                <input
                    type="text"
                    placeholder="Search stocks..."
                    className="px-2 w-full py-2 border rounded-md outline-none focus:border-blue-500" />

            </div>

            <div className="flex-1 bg-white">

                <div className="flex justify-between items-center py-3">

                    <span className="text-gray">
                        Watchlist 1 <span>(4 / 20)</span>
                    </span>

                    <button className="text-blue-600 text-[11px]">
                        + New Group
                    </button>

                </div>

                <div className="border-[2px] border-gray-200 relative">
                    <div className='bg-gray-50 font-semibold border-1 border-gray-100 p-2 w-full flex relative'
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
>
                        <div className="mr-auto flex gap-4 w-1/5">Default (6) </div>
                        { hovered && <>
                        <div className="ml-auto flex gap-4 w-4/5 justify-end " onClick={() => { sethideTable(!hideTable) }}>
                            <span className="text-[1.2rem] hover:text-red-600 pr-10">{hideTable ? (<>&uarr;</>) : (<>&darr;</>)}</span>
                            <span onClick={() => {
                                sethideTable(hideTable)
                                setShowWatchListSmallMenu(!ShowWatchListSmallMenu)
                            }} 
                            // onMouseEnter={() => sethideTable(!hideTable)}
                            // onMouseLeave={() =>{ 
                            //     sethideTable(!hideTable)
                            // }}
                            className="text-[1.2rem] hover:text-red-600 absolute px-2 z-50"> ⋮
                            </span>
                        </div>
                            </>
                        }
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
                    {hideTable && stocks.map((stock) => (<StockRow key={stock.stockName} {...stock} onDelete={ondelete} />))}
                    {/* <Watchlist/> */}
                </div>

            </div>

        </>
    )
}