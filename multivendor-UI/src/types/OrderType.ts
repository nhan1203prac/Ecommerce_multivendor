import type { Product } from "./ProductType";
import type { Address, User } from "./UserType";

export interface OrderState{
    orders:Order[],
    orderItem:OrderItem | null,
    currentOrder:Order | null,
    paymentOrder : any |null,
    loading:boolean,
    error:string | null,
    orderCanceled:boolean
}
export type OrderStatus =
    | "PENDING"
    | "PLACED"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED"
    | "CONFIRMED"


export interface Order{
    id:number,
    orderId:number,
    user:User,
    sellerId:number,
    orderItems:OrderItem[],
    orderDate:string,
    shippingAddress:Address,
    paymentDetails:any,
    totalMrpPrice:number,
    totalSellingPrice:number,
    discount?:number,
    orderStatus:OrderStatus,
    totalItem:number,
    deliveryDate:string
}
export interface OrderItem{
    id:number,
    order:Order,
    product:Product,
    size:string,
    quantity:number,
    mrpPrice:number,
    sellingPrice:number,
    userId:number
}
