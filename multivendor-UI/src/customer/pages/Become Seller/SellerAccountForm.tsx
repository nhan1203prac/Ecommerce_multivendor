import { Button, Step, StepLabel, Stepper } from '@mui/material'
import React, { act, useState } from 'react'
import BecomeSellerFromStep1 from './BecomeSellerFromStep1'
import { useFormik } from 'formik'
import BecomeSellerFormStep2 from './BecomeSellerFormStep2'
import BecomeSellerFormStep3 from './BecomeSellerFormStep3'
import BecomeSellerFormStep4 from './BecomeSellerFormStep4'
import * as Yup from "yup"
import { useAppDispatch } from '../../../State/Store'
const steps = [
  "Tax Details & Mobile",
  "Pickup Address",
  "Bank Details",
  "Supplier Details"
]
// Step 1: Tax Details & Mobile
const step1Validation = Yup.object({
  mobile: Yup.string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  gstin: Yup.string()
    .required("GSTIN is required")
    .matches(/^[0-9A-Z]{15}$/, "Invalid GSTIN format"),
});

// Step 2: Pickup Address (flattened)
const step2Validation = Yup.object({
  name: Yup.string().required("Name is required"),
  mobile: Yup.string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  pinCode: Yup.string()
    .required("Pin code is required")
    .matches(/^[0-9]{6}$/, "Pin code must be 6 digits"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  locality: Yup.string().required("Locality is required"),
});


const step3Validation = Yup.object({
  accountNumber: Yup.string()
    .required("Account number is required")
    .matches(/^[0-9]{9,18}$/, "Invalid account number"),
   // ifscCode: Yup.string()
    //   .required("IFSC code is required")
    //   .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code"),
  accountHolderName: Yup.string()
    .required("Account holder name is required"),
});



// Step 4: Supplier Details (flattened)
const step4Validation = Yup.object({
  sellerName: Yup.string().required("Seller name is required"),
  email: Yup.string().required("Email is required").email("Invalid email"),
  businessName: Yup.string().required("Business name is required"),
  // businessEmail: Yup.string()
  //   .required("Business email is required")
  //   .email("Invalid email"),
  // businessMobile: Yup.string()
  //   .required("Business mobile is required")
  //   .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  // logo: Yup.string().url("Logo must be a valid URL"),
  // banner: Yup.string().url("Banner must be a valid URL"),
  // businessAddress: Yup.string().required("Business address is required"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});


export const validationSchemas = [
  step1Validation,
  step2Validation,
  step3Validation,
  step4Validation,
];
const SellerAccountForm = () => {
  const [activeStep, setActiveStep] = useState(0)
  const dispatch = useAppDispatch()

  // const handleStep = (value:number)=>{
  //   (activeStep >= 0 && activeStep<steps.length-1) && setActiveStep(activeStep + value)
  //   activeStep == steps.length-1 && handleCreateAccount()
  // }
  const handleCreateAccount = ()=>{
    console.log("create account")
  }
  const handleStep = async (value: number) => {
  if (value === +1) {
    try {
      await validationSchemas[activeStep].validate(formilk.values, { abortEarly: false });
      
      if (activeStep < steps.length - 1) {
        setActiveStep(activeStep + 1);
      } else {
        formilk.handleSubmit(); // bước cuối thì submit
      }
    } catch (err: any) {
      if (err.inner) {
        const formErrors: Record<string, string> = {};
        err.inner.forEach((e: any) => {
          if (e.path) formErrors[e.path] = e.message;
        });
        formilk.setErrors(formErrors);

        // Mark touched để hiển thị error
        formilk.setTouched(
          Object.keys(formErrors).reduce((acc: any, key) => {
            acc[key] = true;
            return acc;
          }, {})
        );
      }
    }
  } else if (value === -1 && activeStep > 0) {
    setActiveStep(activeStep - 1);
  }
};


  const formilk = useFormik({
          initialValues:{
              mobile:'',
              otp:"",
              gstin:"",
              pickupAddress:{
                name:'',
                mobile:'',
                pinCode:"",
                address:"",
                city:"",
                state:"",
                locality:"",
              },
              bankDetails:{
                accountNumber:"",
                ifscCode:"",
                accountHolderNumber:"",
              },
              sellerName:"",
              email:"",
              businessDetails:{
                businessName:"",
                businessEmail:"",
                businessMobile:"",
                logo:"",
                banner:"",
                businessAddress:"",
              },
              password:"",
          },
         validationSchema: validationSchemas[activeStep],
          onSubmit:(values)=>{
              console.log(values, "formik submitted")
              console.log("Active step", activeStep)

             
          }
      })
  console.log("Account", activeStep)
  return (
    <div>
        <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label,index)=>(
              <Step key={label}>
                  <StepLabel>{label}</StepLabel>
              </Step>
            ))}
        </Stepper>
        <section className='mt-20 space-y-10'>
            {activeStep==0?<BecomeSellerFromStep1 formilk = {formilk}/>:
            activeStep==1?<BecomeSellerFormStep2 formilk = {formilk}/>:
            activeStep==2?<BecomeSellerFormStep3 formilk={formilk}/>:
            <BecomeSellerFormStep4 formilk={formilk}/>}
        </section>
        <div className="flex items-center justify-between mt-10">
            <Button variant='contained' disabled = {activeStep==0} onClick={()=>handleStep(-1)}>
                Back
            </Button>
            <Button variant='contained'   onClick={()=>handleStep(+1)}>
                {activeStep == steps.length-1?"Create Account":"Continue"} 
            </Button>
        </div>
    </div>
  )
}

export default SellerAccountForm
