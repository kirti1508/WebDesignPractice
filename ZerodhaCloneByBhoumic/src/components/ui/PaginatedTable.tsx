import Table from "@/components/ui/Table";
import { useState } from "react";
import Pagination from "./Pagination";

type PaginatedTableProps = {
    columns: any[],
    data: any[],
    rowsPerPage: number;
};

export default function PaginatedTable(PaginatedTableProps : PaginatedTableProps) {
    const tableData = PaginatedTableProps.data;
    const columns = PaginatedTableProps.columns;
    const rowsPerPage = PaginatedTableProps.rowsPerPage;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(tableData.length / rowsPerPage);
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedData = tableData.slice(startIndex, endIndex);
    return (
        <>
            <Table columns={columns} data={paginatedData} />

            <Pagination currentPage={currentPage} totalPages={totalPages} totalRows={tableData.length} rowsPerPage={rowsPerPage} onPageChange={setCurrentPage} />
        </>
    )
}