import DashboardNav from '@/components/DashboardNav';
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';
import { Link } from 'expo-router';
import '../../global.css';
export default function HomeScreen() {
    const cardData = [
        { h3: "Equity", marginUsed: 0, openBalance: 0, marginAvailable: 0 },
        { h3: "Commodity", marginUsed: 0, openBalance: 0, marginAvailable: 0 },

    ]
    
    return (
        <>
            <DashboardNav/>
            <h2 className="text-2xl sm:text-3xl font-light text-left py-2 pb-4 font-bold">
                Hi, Bhoumic
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-12 border-b pb-12 border-y-[1px]">
                {
                    cardData.map(val => {
                        return (
                            <div className='text-center md:text-left py-5 md:border-y-[2px] border-gray-100'>
                                <h3 className="text-xl mb-6 text-start">{val.h3}</h3>
                                <div className="flex justify-start items-center text-start">
                                    <div className="md:border-r w-1/2">
                                        <div className="text-5xl font-light">{val.marginAvailable}</div>
                                        <p className="text-gray-500 mt-2">Margin Available</p>
                                    </div>
                                    <div className="md:pl-6 w-1/2">
                                        <p className="mb-3 text-gray-600">Margins Used: <span className="font-medium">{val.marginUsed}</span></p>
                                        <p className="mb-3 text-gray-600">Opening Balance: <span className="font-medium">{val.openBalance}</span></p>
                                        <Link href={"/"} className='text-blue-700 text-xs flex item-center'><FontAwesome6 name="circle" size={8} /> View Statment</Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className="py-24 text-center max-w-md mx-auto">

                <h3 className="text-2xl mb-3">
                    <FontAwesome name="briefcase" size={100} color="#d0d0d0" className="rotate-45"/>
                </h3>

                <p className="text-gray-500 text-sm">
                    You don't have any stocks in your DEMAT yet. Get started with absolutely free equity investments.
                    
                </p>

                <button
                    className="mt-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">

                    Start Investing

                </button>

            </div>
        </>
    );
}
