import "../../global.css";

export default function OrdersPage() {
    return (
        <>
            <div className="bg-white rounded-lg">

                <div className="flex items-center justify-between px-5 py-4 border-b">

                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-light text-gray-700">
                            Screener stocks
                        </h2>

                        <span
                            className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-500">
                            Nifty 500
                        </span>
                    </div>

                    <div className="flex items-center gap-4">

                        <input
                            type="text"
                            placeholder="Search"
                            className="w-64 rounded border border-gray-300 px-4 py-2 outline-none focus:border-blue-500" />

                        <button className="text-blue-600 hover:text-blue-800">
                            Filters
                        </button>

                        <button className="text-blue-600 hover:text-blue-800">
                            Columns
                        </button>

                        <button className="text-blue-600 hover:text-blue-800">
                            Download
                        </button>

                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">Show</span>

                            <select className="rounded border border-gray-300 px-3 py-2">
                                <option>25</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                        </div>

                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="min-w-full">

                        <thead className="border-b bg-white">

                            <tr className="text-left text-sm text-gray-500">

                                <th className="px-6 py-4 font-medium">Name</th>
                                <th className="px-6 py-4 font-medium text-center">Last Price</th>
                                <th className="px-6 py-4 font-medium text-center">Change %</th>
                                <th className="px-6 py-4 font-medium text-center">Market Cap (Cr)</th>
                                <th className="px-6 py-4 font-medium text-center">P/E Ratio</th>
                                <th className="px-6 py-4 font-medium">Sector</th>

                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-200">

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">RELIANCE</td>
                                <td className="px-6 py-5 text-center text-gray-600">1304.00</td>
                                <td className="px-6 py-5 text-center text-green-600">0.04%</td>
                                <td className="px-6 py-5 text-center text-gray-600">17,50,975</td>
                                <td className="px-6 py-5 text-center text-gray-600">21.68</td>
                                <td className="px-6 py-5 text-gray-600">Refineries</td>
                            </tr>

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">HDFCBANK</td>
                                <td className="px-6 py-5 text-center text-gray-600">801.05</td>
                                <td className="px-6 py-5 text-center text-green-600">0.65%</td>
                                <td className="px-6 py-5 text-center text-gray-600">12,28,949</td>
                                <td className="px-6 py-5 text-center text-gray-600">16.16</td>
                                <td className="px-6 py-5 text-gray-600">Banks</td>
                            </tr>

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">BHARTIARTL</td>
                                <td className="px-6 py-5 text-center text-gray-600">1910.40</td>
                                <td className="px-6 py-5 text-center text-green-600">1.89%</td>
                                <td className="px-6 py-5 text-center text-gray-600">11,33,466</td>
                                <td className="px-6 py-5 text-center text-gray-600">42.46</td>
                                <td className="px-6 py-5 text-gray-600">Telecom</td>
                            </tr>

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">ICICIBANK</td>
                                <td className="px-6 py-5 text-center text-gray-600">1411.40</td>
                                <td className="px-6 py-5 text-center text-green-600">0.81%</td>
                                <td className="px-6 py-5 text-center text-gray-600">9,86,516</td>
                                <td className="px-6 py-5 text-center text-gray-600">18.20</td>
                                <td className="px-6 py-5 text-gray-600">Banks</td>
                            </tr>

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">SBIN</td>
                                <td className="px-6 py-5 text-center text-gray-600">1040.00</td>
                                <td className="px-6 py-5 text-center text-red-500">-1.10%</td>
                                <td className="px-6 py-5 text-center text-gray-600">9,47,892</td>
                                <td className="px-6 py-5 text-center text-gray-600">11.38</td>
                                <td className="px-6 py-5 text-gray-600">Banks</td>
                            </tr>

                            <tr className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium text-gray-700">TCS</td>
                                <td className="px-6 py-5 text-center text-gray-600">2093.50</td>
                                <td className="px-6 py-5 text-center text-green-600">1.23%</td>
                                <td className="px-6 py-5 text-center text-gray-600">7,35,014</td>
                                <td className="px-6 py-5 text-center text-gray-600">14.94</td>
                                <td className="px-6 py-5 text-gray-600">IT - Software</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

                <div className="flex items-center justify-between border-t px-6 py-4">

                    <p className="text-sm text-gray-500">
                        Showing 1-25 of 498
                    </p>

                    <div className="flex items-center gap-2">

                        <button
                            className="rounded border px-3 py-2 hover:bg-gray-100">
                            «
                        </button>

                        <button
                            className="rounded border px-3 py-2 hover:bg-gray-100">
                            ‹
                        </button>

                        <span className="text-gray-600">
                            Page
                        </span>

                        <input
                            value={1}
                            className="w-14 rounded border text-center py-2" />

                        <span className="text-gray-600">
                            of 20
                        </span>

                        <button
                            className="rounded border px-3 py-2 hover:bg-gray-100">
                            ›
                        </button>

                        <button
                            className="rounded border px-3 py-2 hover:bg-gray-100">
                            »
                        </button>

                    </div>

                </div>

            </div>
        </>
    )
}