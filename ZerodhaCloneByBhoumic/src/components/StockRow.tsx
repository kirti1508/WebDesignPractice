import { stocks } from "@/data/Stocks";
import { FontAwesome, FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import StockShowModal from "./StockShowModal";

type props = {
    stockName: any,
    exchange: any,
    price: any,
    change: any,
    onDelete: () => void
}
function StockRow(props: props) {

    const [isChecked, setIsChecked] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [Buystock, setBuystock] = useState(false);
    // const buystock = () => {
    //     if (Buystock){
    //         aler
    //     }
    // }
    const isPositive = Number(props.change) >= 0;
    // console.log(onDelete)

    return (
        <>
            {Buystock && (<>
                <StockShowModal Buystock={Buystock} isChecked={isChecked} stocks={stocks} />
            </>)}
            <div
                onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => setHovered(!hovered)}
                className="flex justify-between items-center px-2 py-2 border-b hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                <div className="">
                    <p className={`text-sm ${isPositive ? "text-green-600" : "text-red-500"}`}>{props.stockName}</p>
                </div>
                {!hovered ? (
                    <div className="text-right flex justify-between items-center">
                        <p className={`lg:text-xs xl:text-sm py-1 text-color min-w-12`}>{((props.change*props.price)/100).toFixed(2)}</p>
                        <p className={`lg:text-xs xl:text-sm py-1 text-gray-600 min-w-12`}>{props.change}%</p>
                        <p><FontAwesome name={isPositive ? "angle-up" : "angle-down"} size={20} className={`min-w-6 pl-2 lg:text-xs xl:text-sm py-1 ${isPositive ? "text-green-600" : "text-red-500" } pl-2`} /></p>
                        <p className={`lg:text-xs xl:text-sm py-1 min-w-12 font-[400] pl-2 ${isPositive ? "text-green-600" : "text-red-500" }`}>{(props.price*1).toFixed(2)}</p>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <button
                            className="bg-blue-500 text-white px-2 xl:px-3 py-1 rounded-md lg:text-xs xl:text-sm hover:bg-blue-600"
                            onClick={() => { setIsChecked(false); setBuystock(!Buystock);}}>B</button>
                        <button
                            onClick={() => {setIsChecked(true); setBuystock(!Buystock);}}
                            className="bg-orange-500 text-white px-2 xl:px-3 py-1 rounded-md lg:text-xs xl:text-sm hover:bg-orange-600">S</button>
                        <button className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100"><FontAwesome5 name="chart-line" size={15} color="#999" /></button>
                        <button className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100"><FontAwesome5 name="chart-bar" size={15} color="#999" /></button>
                        <button onClick={(e) => {
                                e.stopPropagation();
                                const confirmed = window.confirm( `Delete ${props.stockName} from watchlist?`);
                                if (confirmed) props.onDelete; 
                            }}
                            className="border px-2 xl:px-3 py-1 rounded-md hover:bg-red-100">

                            <FontAwesome name="trash" size={15} color="#999" />
                        </button>

                        <button className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100">
                            <FontAwesome6 name="ellipsis" size={15} color="#999" />
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default StockRow;