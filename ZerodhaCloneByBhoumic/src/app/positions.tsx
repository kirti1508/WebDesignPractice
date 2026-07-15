import { FontAwesome } from "@expo/vector-icons";
import "../../global.css";

export default function PositionsPage() {
    return (
        <>
            <div className="py-4 text-center">

                <h3 className="text-2xl mb-3">
                    <FontAwesome name="book" size={110} color="#d0d0d0" className="rotate-45"/>
                </h3>

                <p className="text-gray-500 text-sm">
                   You don't have any positions yet
                </p>

                <button
                    className="mt-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">

                    Start Investing

                </button>

            </div>
        </>
    )
}