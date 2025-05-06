import React from 'react';
import { useTable, useGlobalFilter, usePagination } from 'react-table';
import MOCK_DATA from "../../../src/components/mockData.json"
import { tableDataColumn } from '../../../public/assets/staticData';
import { useMemo } from 'react';
import {
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import GlobalSearch from '../GlobalSearch/GlobalSearch';
import { Box } from '@mui/system';

const GlobalFilterComp = () => {
    const columns = useMemo(() => tableDataColumn, []);
    const data = useMemo(() => MOCK_DATA, []);
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page,
        state,
        previousPage,
        nextPage,
        pageOptions,
        setPageSize,
        setGlobalFilter,
        prepareRow,
    } = useTable({ columns, data }, useGlobalFilter, usePagination);

    const { globalFilter, pageIndex, pageSize } = state

    return (
        <>
            <GlobalSearch setFilter={setGlobalFilter} filter={globalFilter} />
            <TableContainer sx={{ border: "1px solid #ccc", margin: "0px 0px" }}>
                <Table {...getTableProps()}>
                    <TableHead>
                        {headerGroups.map((headerGroup, index) => (
                            <TableRow key={index} {...headerGroup.getHeaderGroupProps()}>
                                {headerGroup.headers.map((column, ind) => (
                                    <TableCell key={ind} {...column.getHeaderProps()}>{column.render('Header')}</TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableHead>
                    <TableBody {...getTableBodyProps()}>
                        {page?.map((row, index) => {
                            prepareRow(row);
                            return (
                                <TableRow key={index} {...row.getRowProps()}>
                                    {row.cells.map((cell, ind) => (
                                        <TableCell key={ind} {...cell.getCellProps()}>{cell.render('Cell')}</TableCell>
                                    ))}
                                </TableRow>
                            );
                        })}
                    </TableBody>

                </Table>
                <Box sx={{ display: "flex", justifyContent: "space-between", padding: "0px 10px" }}>
                    <Box sx={{ my: 2 }}>
                        Page{''} {pageIndex + 1} of {pageOptions.length}
                    </Box>
                    <Box>
                        <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                            {
                                [10, 20, 50].map((pageSize) => (
                                    <option key={pageSize} value={pageSize}>
                                        show{pageSize}
                                    </option>
                                ))
                            }
                        </select>
                    </Box>
                    <Button sx={{ background: "#52a552", color: "#000", padding: "10px 14px ", margin: "10px 0px" }} onClick={() => previousPage()}>
                        Previous
                    </Button>
                    <Button sx={{ background: "#52a552", color: "#000", padding: "10px 14px ", margin: "10px 0px" }} onClick={() => nextPage()}>
                        Next
                    </Button>
                </Box>
            </TableContainer>
        </>
    );
}
export default GlobalFilterComp;

