import { useState } from 'react';
import '../../global.css';
// import { stocks } from '../data/Stocks';

import { FontAwesome6 } from '@expo/vector-icons';
import StockRow from "./StockRow";
export default function sidebar() {
    const [stocks, setStocks] = useState([
        {
            id: 1,
            stockName: "TCS",
            exchange: "NSE",
            price: 3500,
            change: 1.25,
        },
        {
            id: 2,
            stockName: "Infosys",
            exchange: "NSE",
            price: 1450,
            change: -0.75,
        },
        {
            id: 3,
            stockName: "Reliance",
            exchange: "NSE",
            price: 2900,
            change: 0.5,
        },
    ]);

    // const deleteStock = (id) => {
    //     setStocks((oldStocks) =>
    //         oldStocks.filter((stock) => stock.id !== id)
    //     );
    // };
    // console.log(deleteStock)
    return (
        <>
            <aside className="hidden w-[25%] border-r lg:flex flex-col">

                <div className="h-14 border-b flex items-center justify-evenly text-sm bg-white">

                    <div>
                        <p className="font-medium text-gray-700">
                            NIFTY 50
                            <span className="text-red-500">
                                23382.60 (-0.70%)
                            </span>
                        </p>

                    </div>

                    <div>
                        <p className="font-medium text-gray-700">
                            SENSEX
                            <span className="text-red-500">
                                74267.34 (-0.68%)
                            </span>
                        </p>

                    </div>

                </div>

                <div className="p-4 border-b bg-white ml-8 pl-2 relative">

                    <input
                        type="text"
                        placeholder="Search stocks..."
                        className="w-full px-4 py-2 border rounded-md outline-none focus:border-blue-500" />
                    <FontAwesome6 name="sliders" size={15} className="text-gray-600 absolute z-50" />
                </div>

                <div className="flex-1 overflow-y-auto bg-white ml-8 pl-2">

                    <div className="flex justify-between items-center px-4 py-3">

                        <span className="text-sm text-gray-500">
                            Watchlist (8)
                        </span>

                        <button className="text-sm text-blue-600">
                            + New Group
                        </button>

                    </div>


                    <div className="border-t">
                        {stocks.length > 0 ? (
                            stocks.map((stock) => (
                                <StockRow
                                    key={stock.id}
                                    {...stock}
                                    onDelete={() => {}}
                                    // onDelete={() => deleteStock(stock.id)}
                                />
                            ))
                        ) : (
                            <p className="p-4 text-center text-gray-500">
                                No stocks in watchlist
                            </p>
                        )}
                        {/* {stocks.map((stock) => (<StockRow key={stock.stockName} {...stock}/>))} */}
                        {/* <Watchlist/> */}
                    </div>

                </div>

            </aside>
        </>
    )
}