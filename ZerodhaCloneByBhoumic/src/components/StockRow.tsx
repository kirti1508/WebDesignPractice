import { stocks } from "@/data/Stocks";
import { useState } from "react";
import StockShowModal from "./StockShowModal";


type props = {
    stockName : any,
    exchange : any,
    price : any,
    change : any,
    onDelete : () => void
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
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onClick={() => setHovered(!hovered)}
                className="flex justify-between items-center px-2 py-2 border-b hover:bg-gray-50 cursor-pointer transition-colors duration-200"
            >
                <div>
                    <p
                        className={`text-sm ${isPositive
                            ? "text-green-600"
                            : "text-red-500"
                            }`}
                    >
                        {props.stockName}
                    </p>    
                </div>

                {!hovered ? (
                    <div className="text-right flex gap-2">
                        <span
                            className={`lg:text-xs xl:text-sm py-1 ${isPositive
                                ? "text-green-600"
                                : "text-red-500"
                                }`}
                        >
                            ₹{props.price}
                        </span>

                        <span
                            className={`lg:text-xs xl:text-sm py-1 ${isPositive
                                ? "text-green-600"
                                : "text-red-500"
                                }`}
                        >
                            {isPositive ? "+" : ""}
                            {props.change}%
                        </span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <button
                            className="bg-blue-500 text-white px-2 xl:px-3 py-1 rounded-md lg:text-xs xl:text-sm hover:bg-blue-600"
                            onClick={() => {
                                setIsChecked(false)
                                setBuystock(!Buystock)
                            }}
                        >
                            B
                        </button>

                        <button
                            onClick={() => {
                                setIsChecked(true)
                                setBuystock(!Buystock)
                            }}
                            className="bg-orange-500 text-white px-2 xl:px-3 py-1 rounded-md lg:text-xs xl:text-sm hover:bg-orange-600"
                        >
                            S
                        </button>

                        <button
                            className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100"
                        >
                            📈
                        </button>
                        <button
                            className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100"
                        >
                            📈
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();

                                const confirmed =
                                    window.confirm(
                                        `Delete ${props.stockName} from watchlist?`
                                    );

                                if (confirmed) {
                                    props.onDelete;
                                }
                            }}
                            className="border px-2 xl:px-3 py-1 rounded-md hover:bg-red-100"
                        >
                            🗑️
                        </button>

                        <button
                            className="border px-2 xl:px-3 py-1 rounded-md hover:bg-gray-100"
                        >
                            ⋮
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default StockRow;