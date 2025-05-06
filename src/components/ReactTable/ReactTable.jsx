// import React from 'react';
// import { useReactTable } from '@tanstack/react-table';
// import { useMemo } from 'react';


// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
// } from '@mui/material';

// const ReactTable = () => {
//     const columns = useMemo(() => tableDataColumn, []);
//     const data = useMemo(() => MOCK_DATA, []);
//     const tableInstance = useReactTable({
//         columns: columns,
//         data: data,
//     });

//     const {
//         getTableProps,
//         getTableBodyProps,
//         headerGroups,
//         rows,
//         prepareRow,
//     } = tableInstance;

//     return (
//         <>
//             <Table {...getTableProps()} component={TableContainer}>
//                 <TableHead>
//                     {headerGroups.map((headerGroup, index) => (
//                         <TableRow key={index} {...headerGroup.getHeaderGroupProps()}>
//                             {headerGroup.headers.map((column, ind) => (
//                                 <TableCell key={ind} {...column.getHeaderProps()}>{column.render('Header')}</TableCell>
//                             ))}
//                         </TableRow>
//                     ))}
//                 </TableHead>
//                 <TableBody {...getTableBodyProps()}>
//                     {rows.map((row, index) => {
//                         prepareRow(row);
//                         return (
//                             <TableRow key={index} {...row.getRowProps()}>
//                                 {row.cells.map((cell, ind) => (
//                                     <TableCell key={ind} {...cell.getCellProps()}>{cell.render('Cell')}</TableCell>
//                                 ))}
//                             </TableRow>
//                         );
//                     })}
//                 </TableBody>
//             </Table>
//         </>
//     );
// }

// export default ReactTable;


// import React from 'react';
// import { useReactTable } from '@tanstack/react-table';
// import { useMemo } from 'react';
// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
// } from '@mui/material';
// import MOCK_DATA from "../../../src/components/mockData.json"
// import { tableDataColumn } from '../../../public/assets/staticData';
// const ReactTable = () => {
//     const columns = useMemo(() => tableDataColumn, []);
//     const data = useMemo(() => MOCK_DATA, []);
//     const tableInstance = useReactTable({
//         columns: columns,
//         data: data,
//     });

//     const {
//         getTableProps,
//         getTableBodyProps,
//         headerGroups,
//         rows,
//         prepareRow,
//     } = tableInstance;

//     return (
//         <>
//             <TableContainer>
//                 <Table {...getTableProps()}>
//                     <TableHead>
//                         {headerGroups.map((headerGroup, index) => (
//                             <TableRow key={index} {...headerGroup.getHeaderGroupProps()}>
//                                 {headerGroup.headers.map((column, ind) => (
//                                     <TableCell key={ind} {...column.getHeaderProps()}>{column.render('Header')}</TableCell>
//                                 ))}
//                             </TableRow>
//                         ))}
//                     </TableHead>
//                     <TableBody {...getTableBodyProps()}>
//                         {rows.map((row, index) => {
//                             prepareRow(row);
//                             return (
//                                 <TableRow key={index} {...row.getRowProps()}>
//                                     {row.cells.map((cell, ind) => (
//                                         <TableCell key={ind} {...cell.getCellProps()}>{cell.render('Cell')}</TableCell>
//                                     ))}
//                                 </TableRow>
//                             );
//                         })}
//                     </TableBody>
//                 </Table>
//             </TableContainer>
//         </>
//     );
// }

// export default ReactTable;



import React from 'react';
import { useTable } from 'react-table';
import MOCK_DATA from "../../../src/components/mockData.json"
import { tableDataColumn } from '../../../public/assets/staticData';
import { useMemo } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';

const ReactTableComp = () => {
    const columns = useMemo(() => tableDataColumn, []);
    const data = useMemo(() => MOCK_DATA, []);
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
    } = useTable({ columns, data });

    return (
        <>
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
                        {rows.map((row, index) => {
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
            </TableContainer>
        </>
    );
}

export default ReactTableComp;



