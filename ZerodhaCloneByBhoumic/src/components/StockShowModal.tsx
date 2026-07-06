import { useState } from "react";

type Props = {
    Buystock: boolean,
    isChecked: boolean,
    stocks: any
}
// Prop object is created using type aliases in typescript; "type" creates custom object or data type in typescript using/build over javascritpt

function StockShowModal(Props: Props) {
    const [Buystock, setBuystock] = useState(Props.Buystock);
    const [isChecked, setIsChecked] = useState(Props.isChecked);

    return (<>
        {Buystock && (<>
            <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50" onClick={() => setBuystock(!Buystock)}>
                <div className="w-full sm:w-[320px] bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>

                    {/* Header */}
                    <div className={!isChecked ? (
                        "bg-blue-500 text-white p-3"
                    ) : (
                        "bg-red-500 text-white p-3"
                    )
                    }>
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold">ONGC</h2>
                            <div className="relative">
                                <input
                                    id="switch-component"
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => setIsChecked(!isChecked)}
                                    className="peer appearance-none w-11 h-5 bg-blue-100 rounded-full checked:bg-red-800 cursor-pointer transition-colors duration-300"
                                />

                                <label
                                    htmlFor="switch-component"
                                    className="absolute top-0 left-0 w-5 h-5 bg-white rounded-full border border-blue-300 shadow-sm transition-transform duration-300 peer-checked:translate-x-6 peer-checked:border-red-800 cursor-pointer"
                                />
                            </div>
                            {/* <div
                                    checked={isChecked}
                                    onChange={() => setIsChecked(!isChecked)}
                                 className="w-9 h-5 bg-white/30 rounded-full flex items-center px-1 peer appearance-none checked:bg-slate-800 cursor-pointer transition-colors duration-300">
                                    <div className="w-3 h-3 bg-white rounded-full"></div>
                                </div> */}
                        </div>

                        <div className="flex gap-6 mt-3 text-sm">
                            <span>○ BSE ₹244.45</span>
                            <span>◉ NSE ₹244.35</span>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex text-sm border-b">
                        <button className={!isChecked ? (
                            "flex-1 py-2 text-blue-500 border-b-2 border-blue-500"
                        ) : (
                            "flex-1 py-2 text-red-500 border-b-2 border-red-500"

                        )
                        }>
                            Quick
                        </button>
                        <button className="flex-1 py-2 text-gray-400">Regular</button>
                        <button className="flex-1 py-2 text-gray-400">MTF</button>
                        <button className="flex-1 py-2 text-gray-400">Iceberg</button>
                    </div>

                    {/* Body */}
                    <div className="p-4 space-y-4">

                        <div>
                            <label className="text-gray-400 text-sm">Qty.</label>
                            <input
                                type="number"
                                defaultValue={1}
                                className="w-full border p-2 text-2xl"
                            />
                        </div>

                        <div>
                            <label className="text-gray-400 text-sm">Price</label>
                            <input
                                type="text"
                                defaultValue="244.35"
                                className="w-full border p-2 text-2xl"
                            />
                        </div>

                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" />
                            Intraday
                        </label>
                    </div>

                    {/* Footer */}
                    <div className="border-t p-4">
                        <div className="flex justify-between text-sm mb-4">
                            <span>
                                Req. <span className={!isChecked ? (
                                    "text-blue-500"
                                ) : (
                                    "text-red-500"
                                )}>₹244.35</span>
                            </span>

                            <span>
                                Avail. <span className={!isChecked ? (
                                    "text-blue-500"
                                ) : (
                                    "text-red-500"
                                )}>₹0.00</span>
                            </span>
                        </div>

                        <button
                            className={!isChecked ? ("w-full bg-blue-500 text-white py-2 rounded mb-2") : ("w-full bg-red-500 text-white py-2 rounded mb-2")}
                        >
                            {!isChecked ? (<>Buy</>) : (<>Sell</>)}
                        </button>

                        <button onClick={() => setBuystock(!Buystock)} className="w-full border py-2 rounded">
                            Cancel
                        </button>
                    </div>

                </div>
            </div>
        </>)}
    </>)
}

export default StockShowModal;