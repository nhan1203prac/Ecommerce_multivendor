import { Box, Button, Grid, TextField } from '@mui/material'
import { useFormik } from 'formik'


const BecomeSellerFormStep2 = ({formilk}:any) => {
 
  return (
    <Box >
        <p className='text-xl font-bold text-center pb-5'>Pickup Address</p>
        <form onSubmit={formilk.handleSubmit}>
            <Grid container spacing={3}>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='name' 
                    label="Name" 
                    value={formilk.values.name} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.name && Boolean(formilk.errors.name)}
                    helperText={formilk.touched.name && formilk.errors.name}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='mobile' 
                    label="Mobile" 
                    value={formilk.values.mobile} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.mobile && Boolean(formilk.errors.mobile)}
                    helperText={formilk.touched.mobile && formilk.errors.mobile}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='pinCode' 
                    label="Pin Code" 
                    value={formilk.values.pinCode} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.pinCode && Boolean(formilk.errors.pinCode)}
                    helperText={formilk.touched.pinCode && formilk.errors.pinCode}
                    />
                </Grid>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='address' 
                    label="Address" 
                    value={formilk.values.address} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.address && Boolean(formilk.errors.address)}
                    helperText={formilk.touched.address && formilk.errors.address}
                    />
                </Grid>
                <Grid size={{xs:12}}>
                    <TextField fullWidth 
                    name='locality' 
                    label="Locality" 
                    value={formilk.values.locality} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.locality && Boolean(formilk.errors.locality)}
                    helperText={formilk.touched.locality && formilk.errors.locality}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='city' 
                    label="City" 
                    value={formilk.values.city} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.city && Boolean(formilk.errors.city)}
                    helperText={formilk.touched.city && formilk.errors.city}
                    />
                </Grid>
                <Grid size={{xs:6}}>
                    <TextField fullWidth 
                    name='state' 
                    label="State" 
                    value={formilk.values.state} 
                    onChange={formilk.handleChange}
                    error={formilk.touched.state && Boolean(formilk.errors.state)}
                    helperText={formilk.touched.state && formilk.errors.state}
                    />
                </Grid>
                
            </Grid>
        </form>
    </Box>
  )
}

export default BecomeSellerFormStep2
