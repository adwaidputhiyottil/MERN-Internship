import { Box, Button, Typography } from "@mui/material"
import { useState } from "react"

const Counter = () => {
    
    var[add,setNum]=useState(0);

    const addNum=()=>{
        setNum(add+1);
    }

    const remNum=()=>{
        setNum(add-1);
    }
  return (
    <>
    <Box
    // pl={"40%"}

    //Typography
    sx={{
        "& .MuiTypography-root": {
    color: "white",        
    textAlign: "center",   
    fontWeight: 500,       
    letterSpacing: 3,      
},
 }}
    >
        <Typography variant="h3">Counting Machine</Typography>
        <Box
        display={"flex"}
        justifyContent={"center"}
        gap={1.5}
        pt={2}

        sx={{
            "& .MuiButtonBase-root":{
                color:"White",
                border:"1px solid",
                borderRadius:"20px"
            }
        }}
        >
        <Button sx={{
    "&:hover": {
      backgroundColor: "rgba(0, 128, 0, 0.3)", // green with 50% opacity
    },
  }} variant="outlined" color="success" onClick={addNum}>Add</Button> 
        
        <Button sx={{
    "&:hover": {
      backgroundColor: "rgba(225, 0, 0, 0.3)", // green with 50% opacity
    },
  }} variant="outlined" color="success" onClick={remNum}>Remove</Button>
            
        </Box>
        <Typography variant="h3">{add}</Typography>

    </Box>

    </>
  )
}
export default Counter