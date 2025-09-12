import { Button, Card, Divider } from '@mui/material'
import React, { useEffect } from 'react'
import Transaction from './Transaction'
import { useAppDispatch, useAppSelector } from '../../../State/Store'
import { fetchSellerReport } from '../../../State/seller/SellerSlice'
import { fetchTransactionBySeller } from '../../../State/seller/TransactionSlide'

const Payment = () => {
  const dispatch = useAppDispatch()
  useEffect(()=>{
    dispatch(fetchSellerReport(localStorage.getItem("jwt") || ""))
    dispatch(fetchTransactionBySeller(localStorage.getItem("jwt") || ""))
  },[])
  const {seller,transaction} = useAppSelector(store=>store)
  return (
    <div className='space-y-5'>
        <Card className='rounded-md space-y-4'>
            <h1 className='text-gray-600 font-medium'>Total Earning</h1>
            <h1 className='font-bold text-xl pb-1'>${seller.report?.totalEarnings}</h1>
            <Divider/>
            <p className='text-gray-600 font-medium pt-1'>Last Payment : <strong>${transaction.transactions[transaction.transactions.length-1]?.order?.totalSellingPrice}</strong></p>
        </Card>
        <div className="mt-10 space-y-3">
            <Button variant='contained'>
            Transaction
        </Button>
        <Transaction transaction = {transaction}/>
        </div>
    </div>
  )
}

export default Payment
