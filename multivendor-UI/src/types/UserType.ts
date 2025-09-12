
export interface User {
  id: number;
  email: string;
  fullName: string;
  mobile: string;
  role: 'ROLE_CUSTOMER' | 'ROLE_ADMIN' | 'ROLE_SELLER'; // Thay đổi nếu có nhiều role hơn
  addresses: Address[];
  usedCoupons: Coupon[];
  password?: string; // Tùy chọn, vì nó là WRITE_ONLY
}
export interface Coupon {
  id: number;
  code: string;
  discountPercentage: number;
  validityStartDate: string; // Chuyển đổi LocalDate sang string
  validityEndDate: string;   // Chuyển đổi LocalDate sang string
  minimumOrderValue: number;
  isActive: boolean;
  useByUser: User[];
}
  export interface Address {
    id: number;
    name: string;
    locality: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    pinCode: string;
    mobile: string;
  }