'use client';
import React, {useState} from 'react';
import { Box, AppBar, Toolbar, IconButton, Typography, Tooltip,Avatar,MenuItem,Menu,  useMediaQuery,} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AddIcon from '@mui/icons-material/Add';
import NewIshipForm from './NewIshipForm';
import AddIntern from './AddInter';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';

const Navbar = ({ toggleSidebar }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleOpenMenu = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);
  

  const [formOpen, setFormOpen] = useState(false);
  const handleOpenForm = () => setFormOpen(true);
  const handleCloseForm = () => setFormOpen(false);

  const[formOpen1, setFormOpen1] = useState(false);
  const handleOpenForm1 = () => setFormOpen1(true);
  const handleCloseForm1 = () => setFormOpen1(false);

  return(
  <AppBar position="static" sx={{Left:"240px", backgroundColor: "#0d3d0dff"}}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>  
       {isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleSidebar}
            sx={{ mr: 2 }}
            aria-label="open drawer"
          >
            <MenuIcon />
          </IconButton>
        )}
          <Typography variant="h6" noWrap component="div" sx={{flexGrow:1}}>
            Internconnect</Typography> 
             <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>      
            <Tooltip title="Add Intern">
            <IconButton color="inherit" onClick={handleOpenForm1}>
             <PersonAddIcon sx={{ paddingRight:'5px'}}/> 
             <Typography sx ={{marginLeft:'5px', fontSize:'14px'}}>Add Intern</Typography>
            </IconButton>
          </Tooltip>

          <Tooltip title="Add Internship">
            <IconButton color="inherit" onClick={handleOpenForm}>
             <AddIcon /> <Typography sx ={{marginLeft:'3px', fontSize:'14px'}}>Add Internship</Typography>
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Notifications">
            <IconButton color="inherit">
             <NotificationsIcon sx={{marginLeft:'20px', marginRight:'30px'}}/>
            </IconButton>
          </Tooltip>
 
          <IconButton onClick={handleOpenMenu} color="inherit">
            <Avatar alt="Miniar" src="/static/profile.jpg" />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleCloseMenu}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem onClick={handleCloseMenu}>Profile</MenuItem>
            <MenuItem onClick={handleCloseMenu}>Settings</MenuItem>
            <MenuItem onClick={handleCloseMenu}>Logout</MenuItem>
          </Menu>  
      </Box>
                  <NewIshipForm open={formOpen} onClose={handleCloseForm} />
                  <AddIntern  open={formOpen1} onClose={handleCloseForm1} />
    </Toolbar>
  </AppBar>
);
}
export default Navbar;
