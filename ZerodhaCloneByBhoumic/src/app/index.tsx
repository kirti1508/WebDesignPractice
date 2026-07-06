import '../../global.css';

export default function HomeScreen() {
  return (
    <>
            <h2 className="text-3xl font-light mb-10 text-center md:text-left">
                Hi, Bhoumic
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 border-b pb-12">
                <div className='text-center md:text-left py-5 border-y-[2px] border-gray-100'>

                    <h3 className="text-xl mb-6">
                        Equity
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2">

                        <div className="md:border-r">

                            <div className="text-5xl font-light">
                                0
                            </div>

                            <p className="text-gray-500 mt-2">
                                Margin Available
                            </p>

                        </div>

                        <div className="md:pl-6">

                            <p className="mb-3">
                                Margins Used: <span className="font-medium">0</span>
                            </p>

                            <p className="mb-3">
                                Opening Balance: <span className="font-medium">0</span>
                            </p>
                        </div>

                    </div>

                </div>
                <div className='text-center md:text-left py-5 border-y-[2px] border-gray-100'>

                    <h3 className="text-xl mb-6">
                        Commodity
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2">

                        <div className="md:border-r">

                            <div className="text-5xl font-light">
                                0
                            </div>

                            <p className="text-gray-500 mt-2">
                                Margin Available
                            </p>

                        </div>

                        <div className="md:pl-6">

                            <p className="mb-3">
                                Margins Used: <span className="font-medium">0</span>
                            </p>

                            <p className="mb-3">
                                Opening Balance: <span className="font-medium">0</span>
                            </p>

                        </div>

                    </div>

                </div>
            </div>
            <div className="py-24">

                <h3 className="text-2xl mb-3">
                    No Holdings Yet
                </h3>

                <p className="text-gray-500 max-w-md">
                    You don't have any stocks in your portfolio.
                    Start investing to build your wealth.
                </p>

                <button
                    className="mt-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">

                    Start Investing

                </button>

            </div>
    </>
  );
}
