import { Button, FormControl, InputLabel, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useState } from 'react'

const accountStatu= [
  {status:"PENDING_VERIFICATION",title:"Pending Verification",description:""},
  {status:"ACTIVE",title:"Active",description:""},
  {status:"SUSPENDED",title:"Suspended",description:""},
  {status:"DEACTIVATED",title:"Deactivated",description:""},
  {status:"BANNED",title:"banned",description:""},
  {status:"CLOSED",title:"Closed",description:""} 

]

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
const SellerTable = () => {
  const [accountStatus,setAccountStatus] = useState("ACTIVE")

  const handleChange = (e:any)=>{
    setAccountStatus(e.target.value)
  }
  return (
    <>
    
    <div className='pb-5 w-60'>
        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Account Status</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={accountStatus}
            label="Account Status"
            onChange={handleChange}
          >
            {accountStatu.map((item)=><MenuItem value={item.status}>{item.title}</MenuItem>)}
          </Select>
        </FormControl>
    </div>

    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead sx={{bgcolor:"black", fontWeight:"bold"}} >
          <TableRow className='text-white'>
            <TableCell sx={{ color: 'white' }} >Seller Name</TableCell>
            <TableCell sx={{ color: 'white' }}>Email</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Mobile</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">GSTIN</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Bussiness Name</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Account Status</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Change Status</TableCell>


          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell >{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
              <TableCell align="right">
                  <Button>Change Status</Button>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </>
  )
}

export default SellerTable
