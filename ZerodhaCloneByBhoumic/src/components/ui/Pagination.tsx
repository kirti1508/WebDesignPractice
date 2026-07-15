import { FontAwesome5 } from "@expo/vector-icons";

type Props = {
    currentPage: any,
    totalPages: any,
    totalRows: any,
    rowsPerPage: any,
    onPageChange: any,
}

export default function Pagination(Props: Props) {
    const currentPage = Props.currentPage;
    const totalPages = Props.totalPages;
    const totalRows = Props.totalRows;
    const rowsPerPage = Props.rowsPerPage;
    const onPageChange = Props.onPageChange;

    const firstRow = (currentPage - 1) * rowsPerPage + 1;
    const lastRow = Math.min(currentPage * rowsPerPage, totalRows);

    return (
        <div className="flex items-center justify-between border-t px-6 py-4">

            <p className="text-sm text-gray-500">
                Showing {firstRow}-{lastRow} of {totalRows}
            </p>

            <div className="flex items-center gap-2">

                <button className="rounded border px-3 py-2 hover:bg-gray-100"
                    onClick={() => onPageChange(1)}
                    disabled={currentPage === 1}
                >
                <FontAwesome5 name="angle-double-left" size={10} className="text-gray-700"/>
                </button>

                <button className="rounded border px-3 py-2 hover:bg-gray-100"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    <FontAwesome5 name="angle-left" size={10} className="text-gray-700"/>
                </button>

                <span>
                    {currentPage} / {totalPages}
                </span>

                <button className="rounded border px-3 py-2 hover:bg-gray-100"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    <FontAwesome5 name="angle-right" size={10} className="text-gray-700"/>
                </button>

                <button className="rounded border px-3 py-2 hover:bg-gray-100"
                    onClick={() => onPageChange(totalPages)}
                    disabled={currentPage === totalPages}
                >
                <FontAwesome5 name="angle-double-right" size={10} className="text-gray-700"/>
                </button>

            </div>

        </div>
    );
}