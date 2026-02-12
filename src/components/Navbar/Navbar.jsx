import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  return (
    <>
    <Box sx={{ flexGrow: 1, }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Mern-Stack
          </Typography>

          <Link to="/c">
          <Button color="inherit" sx={{color:"white"}}>Counter</Button>
          </Link>

          <Link to="/t">
          <Button color="inherit" sx={{color:"white"}}>Table</Button>
          </Link>
          
          <Link to="/r">
          <Button color="inherit" sx={{color:"white"}}>Register</Button>
          </Link>

          



        </Toolbar>
      </AppBar>
    </Box>

    
    </>
  )
}
export default Navbar