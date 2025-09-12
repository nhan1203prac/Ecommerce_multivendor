import { Delete } from '@mui/icons-material';
import { Button, FormControl, InputLabel, MenuItem, Paper, Select, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { changeCouponStatus, fetchCoupon } from '../../../State/admin/AdminCouponSlice';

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
const Coupon = () => {
  const [accountStatus,setAccountStatus] = useState("ACTIVE")
  const dispatch = useAppDispatch()
  const {adminCoupon} = useAppSelector(store=>store)
  

  useEffect(()=>{
    dispatch(fetchCoupon(localStorage.getItem("jwt")||""))
  },[dispatch])
  const handleStatusChange = (couponId: number, currentStatus: boolean) => {
  dispatch(changeCouponStatus({ id: couponId, status: currentStatus, jwt:localStorage.getItem("jwt")||"" }));
};
  
  return (
    <>
    

    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead sx={{bgcolor:"black", fontWeight:"bold"}} >
          <TableRow className='text-white'>
            <TableCell sx={{ color: 'white' }} >Coupon Code</TableCell>
            <TableCell sx={{ color: 'white' }} >Start Date</TableCell>
            <TableCell sx={{ color: 'white' }}>End Date</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Minimum Order Value</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Discount</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Status</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">Delete</TableCell>


          </TableRow>
        </TableHead>
        <TableBody>
          {adminCoupon.coupon?.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.code}
              </TableCell>
              <TableCell >{row.validityStartDate}</TableCell>
              <TableCell >{row.validityEndDate}</TableCell>
              <TableCell align="right">{row.minimumOrderValue}</TableCell>
              <TableCell align="right">{row.discountPercentage}%</TableCell>
              <TableCell align="right">
  <FormControl size="small" sx={{ minWidth: 120 }}>
    <Select
      value={row.active ? "ACTIVE" : "INACTIVE"}
      onChange={(e) => handleStatusChange(row.id, e.target.value === "ACTIVE")}  sx={{
        border: "none",
        "& fieldset": { border: "none" }, 
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none"
        }
      }}
    >
      <MenuItem value="ACTIVE">Active</MenuItem>
      <MenuItem value="INACTIVE">Inactive</MenuItem>
    </Select>
  </FormControl>
</TableCell>


              <TableCell align="right">
                  <Button><Delete/></Button>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </>
  )
}

export default Coupon
