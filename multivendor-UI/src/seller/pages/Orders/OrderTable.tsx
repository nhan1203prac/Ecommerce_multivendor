import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useAppDispatch, useAppSelector } from '../../../State/Store';
import { fetchSellerOrders, updateOrderStatus } from '../../../State/seller/SellerOrderSlice';
import { Button, Menu, MenuItem } from '@mui/material';
import { Label } from '@mui/icons-material';

const orderStatus=[
  {color:"#FFA500",label:"PENDING"},
  {color:"#F5BCBA",label:"PLACED"},
  {color:"#F5BCBA",label:"CONFIRMED"},
  {color:"#1E90FF",label:"SHIPPED"},
  {color:"#32CD32",label:"DELIVERED"},
  {color:"#FF0000",label:"CANCELLED"},

]


export default function OrderTable() {
  const dispatch = useAppDispatch();
  const { sellerOrder } = useAppSelector((store) => store);

  React.useEffect(() => {
    dispatch(fetchSellerOrders(localStorage.getItem('jwt') || ''));
  }, [dispatch]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedOrderId, setSelectedOrderId] = React.useState<number | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>, orderId: number) => {
    setAnchorEl(event.currentTarget);
    setSelectedOrderId(orderId);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedOrderId(null);
  };
  const handleUpdateOrderStatus = (orderId:number,status:any)=>{
      dispatch(updateOrderStatus({jwt:localStorage.getItem("jwt")||"", orderId,orderStatus:status}))
      handleClose()
  }

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="orders table">
        <TableHead sx={{ bgcolor: 'black', fontWeight: 'bold' }}>
          <TableRow>
            <TableCell sx={{ color: 'white' }}>Order Id</TableCell>
            <TableCell sx={{ color: 'white' }}>Products</TableCell>
            <TableCell sx={{ color: 'white' }} align="right">
              Shipping Address
            </TableCell>
            <TableCell sx={{ color: 'white' }} align="right">
              Order Status
            </TableCell>
            <TableCell sx={{ color: 'white' }} align="right">
              Update
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sellerOrder.orders.map((row) => {
            const open = selectedOrderId === row.id;
            const menuId = `order-menu-${row.id}`;

            return (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>
                  <div className="flex gap-1 flex-wrap">
                    {row.orderItems.map((orderItem, idx) => (
                      <div key={idx} className="flex gap-5">
                        <img
                          className="w-20 rounded-md"
                          src={orderItem.product.images[0]}
                          alt={orderItem.product.title}
                        />
                        <div className="flex flex-col justify-between py-2">
                          <h1>Title: {orderItem.product.title}</h1>
                          <h1>SellingPrice: {orderItem.product.sellingPrice}</h1>
                          <h1>Color: {orderItem.product.color}</h1>
                        </div>
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell align="right">
                  <div className="flex flex-col gap-y-2">
                    <h1>{row.shippingAddress.name}</h1>
                    <h1>
                      {row.shippingAddress.address}, {row.shippingAddress.city}
                    </h1>
                    <h1>
                      {row.shippingAddress.state} - {row.shippingAddress.pinCode}
                    </h1>
                    <h1>
                      <strong>Mobile:</strong> {row.shippingAddress.mobile}
                    </h1>
                  </div>
                </TableCell>
                <TableCell align="right">
                   {(() => {
                    const statusItem = orderStatus.find(
                      (s) => s.label === row.orderStatus
                    );
                    return (
                      <span
                        className="px-5 py-2 border rounded-md"
                        style={{
                          color: statusItem?.color || "#000",
                          borderColor: statusItem?.color || "#000",
                        }}
                      >
                        {row.orderStatus}
                      </span>
                    );
                  })()}
                </TableCell>
                <TableCell align="right">
                  <Button
                    id={`order-button-${row.id}`}
                    aria-controls={open ? menuId : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                    onClick={(e) => handleClick(e, row.id)}
                  >
                    Status
                  </Button>
                  <Menu
                    id={menuId}
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                      'aria-labelledby': `order-button-${row.id}`,
                    }}
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                  >
                    
                    {orderStatus.map((item)=><MenuItem key={item.label} onClick={()=>handleUpdateOrderStatus(row.id,item.label)}>{item.label}</MenuItem>)}
                    
                  </Menu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
