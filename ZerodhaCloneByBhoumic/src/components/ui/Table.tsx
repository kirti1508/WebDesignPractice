type Props = {
    columns: any,
    data: any,
}

export default function Table(Props: Props) {
    const columns = Props.columns;
    const data = Props.data;
    return (
        <>
            <div className="overflow-x-auto">
                <table className="min-w-full">

                    <thead className="border-b bg-white">
                        <tr className="text-left text-xs text-color font-normal">
                            {columns.map((column: any) => (
                                <th
                                    key={column.accessor}
                                    className={`px-2 py-2 min-w-[120px] ${column.align === "center"
                                        ? "text-center"
                                        : ""
                                        }`}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {data.map((row: any, index: any) => (
                            <tr
                                key={index}
                                className="hover:bg-gray-50 transition text-sm"
                            >
                                {columns.map((column: any) => {
                                    const value = row[column.accessor];

                                    return (
                                        <td
                                            key={column.accessor}
                                            className={`px-2 py-2 min-w-[120px] ${column.align === "center"
                                                ? "text-center"
                                                : ""
                                                } ${column.accessor === "name"
                                                    ? "text-gray-700"
                                                    : "text-gray-600"
                                                } ${column.accessor === "change"
                                                    ? value >= 0
                                                        ? "text-green-600"
                                                        : "text-red-500"
                                                    : ""
                                                }`}
                                        >
                                            {column.accessor === "change"
                                                ? `${value}%`
                                                : value}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </>
    );
}