import DashboardNav from "@/components/DashboardNav";
import PaginatedTable from "@/components/ui/PaginatedTable";
import { columns, tableData } from "@/data/table";
import { FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
export default function Screener() {

    return (
        <>
            <DashboardNav />
            <div className="bg-white rounded-lg">
                <div className="flex items-center justify-between px-1 py-4 border-b overflow-x-auto flex-wrap relative">
                    <div className="flex items-center gap-3">
                        <h2 className="text-sm text-md font-light text-color-default font-bold">
                            Screener stocks
                        </h2>
                        <span
                            className="hidden sm:block rounded bg-gray-100 px-2 py-1 text-xs text-gray-500">
                            Nifty 500
                        </span>
                    </div>
                    <div className="flex items-center gap-2 absolute right-0">
                        <div className="relative flex">
                            <FontAwesome5 name="search" size={15} color="#b0b0b0" solid={false} className="absolute left-2 top-2" />
                            <input type="text" placeholder="Search"
                                className="w-24 focus:w-48 hover:w-48 transition duration-500 rounded border border-gray-300 px-2 pl-8 py-1 outline-none hover:border-blue-500" />
                        </div>
                        <button className="text-gray-500 lg:text-blue-600 hover:text-blue-800 hover:underline pb-[1px]">
                            <FontAwesome6 name="sliders" size={10} className="-rotate-90 text-blue-500 px-1" />
                            <span className="hidden lg:flex">Filters</span>
                        </button>
                        <button className="text-gray-500 lg:text-blue-600 hover:text-blue-800 hover:underline pb-[1px]">
                            <FontAwesome5 name="columns" size={10} className="px-1 text-blue-500" />
                            <span className="hidden lg:flex">Columns</span>
                        </button>
                        <button className="text-gray-500 lg:text-blue-600 hover:text-blue-800 hover:underline pb-[1px]">
                            <FontAwesome6 name="download" size={10} className="px-1 text-blue-500" />
                            <span className="hidden lg:flex">Download</span>
                        </button>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-500">Show</span>
                            <select className="rounded border border-gray-300 px-2 py-1">
                                <option>25</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                        </div>
                    </div>
                </div>
                <PaginatedTable columns={columns} data={tableData} rowsPerPage={10} />
            </div>
        </>
    )
}