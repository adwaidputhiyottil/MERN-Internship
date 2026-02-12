import { Button, Stack, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <>
        <Box
        sx={{

          //Main box of login
          border:"2px solid #ffff",
          maxWidth:"500px",
          mx:"auto",
          mt:"8%",
          ml:"36%",
          borderRadius:"20px",
          p:"20px",
          boxShadow:5,

          //Text Field Color change

          "& .MuiOutlinedInput-root": {
          "& fieldset": {
          borderColor: "white",
          },
          "&:hover fieldset": {
          borderColor: "white",
          },
          "&.Mui-focused fieldset": {
          borderColor: "white",
          },
          },

          //Button
    
        }}
    >
      <Typography variant='h4' sx={{textAlign:'center', color:"white",pb:"10px"}}>LOGIN</Typography>

      <Stack>
        
      </Stack>
      <Stack
      direction={"row"}
      spacing={2}
      >
      <TextField  label="First name" variant="outlined"/>
      <TextField  label="Last name" variant="outlined" />
      </Stack>

      <Stack
      direction={"row"}
      spacing={2}
      paddingTop={2}
      >
      <TextField label="Gmail" variant='outlined' type='gmail'/>
      <TextField label="Password" variant='outlined' type='password'/>
      </Stack>

      <Stack
      sx={{
        mt:2,
      }}
      >
      <Link to="/">
      <Button variant='contained'color='primary' sx={{textDecoration:"none", color:"white"}}>Submit</Button>
      </Link>
      </Stack>


    </Box>
    </>
  )
}
export default Register