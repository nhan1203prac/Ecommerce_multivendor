import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import { Edit } from '@mui/icons-material';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function HomeCategoryTable({data}:{data:any}) {
  console.log("Data ",data)
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead sx={{bgcolor:"black", fontWeight:"bold"}} >
          <TableRow className='text-white'>
            <TableCell sx={{ color: 'white' }} >No</TableCell>
            <TableCell sx={{ color: 'white' }}>Id</TableCell>
            <TableCell sx={{ color: 'white' }}>Image</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Category</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Update</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row:any,index:any) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {index+1}
              </TableCell>
              <TableCell >{row.id}</TableCell>
              <TableCell >
                  <img src={row.image} className='w-20 rounded-md' alt="" />
              </TableCell>
              <TableCell align="right">{row.categoryId}</TableCell>
              <TableCell align="right">
                  <Button>
                      <Edit/>
                  </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}