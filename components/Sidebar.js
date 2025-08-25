'use client';
import React from "react";
import {Drawer, List, ListItemButton, ListItemText, useMediaQuery, Slide} 
from '@mui/material';
import {useTheme} from '@mui/material/styles';

const Sidebar = ({open, onClose, onSelect}) => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const drawerContent = (
    <List>
      {[
        {label:'Dashboard'},
        {label: 'Interships'},
        {label: 'Interns'},
        {label: 'Deadlines'},
        {label: 'Supervisors'},
        {label: 'Historique'},
 
      ].map(({label}) => (
        <ListItemButton key={label} onClick={() => {onSelect(label);
        if (!isDesktop && onClose) onClose()}}
        >
          <ListItemText sx={{textAlign:'center'}}primary={label}/>
        </ListItemButton>
      ))}
    </List>
  );
  if (isDesktop){
return (
    <Drawer
      variant="permanent"
      sx={{
        '& .MuiDrawer-paper': {
          marginTop: '64px',
          width: 240,
          color: "#fff",
          backgroundColor: "#0d3d0dff",
          boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
          marginTop:'45px',
        },
      }}
      open
    >
      {drawerContent}
    </Drawer>
  );}
  return(
    <Drawer
     anchor="left"
      open={open}
      onClose={onClose}
      TransitionComponent={Slide}
      transitionDuration={300}
      sx={{
    '& .MuiDrawer-paper': {
      width: 240,               // largeur personnalisée
      backgroundColor: '#0d3d0dff',  // couleur de fond
      color: '#fff',            // couleur du texte
      boxShadow: '4px 0 15px rgba(0,0,0,0.3)', // ombre
      borderRight: 'none',      // supprimer la bordure droite si besoin
      paddingTop: '70px',       // padding haut pour décaler du header par ex
      // tu peux ajouter d'autres styles ici...
    }
  }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;