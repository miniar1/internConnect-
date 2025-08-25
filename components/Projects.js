'use client';
import React, { useEffect, useState } from 'react';
import axios from "axios";
import {
  Box,Card,CardContent,Typography,IconButton,Grid,Tooltip,Avatar,Chip,
  Snackbar,Alert
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import Image from 'next/image';
import { BsThreeDotsVertical } from "react-icons/bs"
import { RiDeleteBin6Fill } from "react-icons/ri";
import ClickAwayListener from '@mui/material/ClickAwayListener';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import NewIshipForm from './NewIshipForm';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button,Grow } from '@mui/material';

const cards = [
  { id: 1, image: '/1.jpg' },
  { id: 2, image: '/2.jpg' },
  { id: 3, image: '/3.jpg' },
  { id: 4, image: '/4.jpg' },
  { id: 5, image: '/5.jpg' },
];

  const InternshipCards = ({ onAssign, onEdit }) => {
  const [showAll, setShowAll] = useState(false);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const fetchInternships = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5001/api/getInternship",{
      });
      setInternships(res.data);
    } catch (error) {
      console.error("Axios error:", error);
      if (error.response) {
        setError(`HTTP error! status: ${error.response.status}`);
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };
  fetchInternships();
}, []);

  const [menuOpen, setMenuOpen] = useState({});
  const visibleProjects = showAll ? internships : internships.slice(0, 3);
  const deleteInternship = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/internship/${id}`);
      setInternships(prev => prev.filter(item => item._id !== id));
      alert("Internship deleted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || err.message);
    }
  };

  const [formOpen, setFormOpen] = useState(false);
  const handleOpenForm = () => setFormOpen(true);
  const handleCloseForm = () => setFormOpen(false);
 
  const [openInternListId, setOpenInternListId] = useState(null);
  const [interns, setInterns] = useState([]);

 const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
  useEffect(() => {
    const fetchInterns = async () => {
      try{ setLoading(true);
           const res = await axios.get(`${API_URL}/api/interns`);
                setInterns(res.data);
  }
    catch(error){
      console.error('failed to fetch interns',error);
   if (error.response) {
        setError(`HTTP error! status: ${error.response.status}`);
      } else {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };
fetchInterns();
 }, []);

const handleAssignIntern = async (internId, internshipId) => {
  try {
    await axios.post(`${API_URL}/api/internships/${internshipId}/assign`, {
      internId
    });
    // Optionally refresh internships or update UI
  } catch (error) {
    console.error("Erreur lors de l'affectation :", error);
  }
};

const [confirmOpen, setConfirmOpen] = useState(false);
const [internshipId, setInternshipId] = useState(null);
const [selectedInternId, SetSelectedInternId] = useState(null);
const [snackbarOpen, setSnackbarOpen] = useState(null);
  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto', marginRight: '50px' }}>
      {/* Header with View All */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: 5 }}>
        <Typography variant="h4" fontWeight="bold">
          List of Internships
        </Typography>
      
          <Typography
            variant="body2"
            sx={{ cursor: 'pointer', color: 'green', fontWeight: 400 }}
            onClick={() => setShowAll(!showAll)}
          >
                {showAll ? 'See less ': ' View all projects '}
          </Typography>
      </Box>

      <Grid container spacing={3}>
        {visibleProjects.map((internship, index) => {
          const imageUrl = cards[index % cards.length].image;

          return (
            <Grid key={internship._id} item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  position: 'relative',
                  borderRadius: 3,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  width: '320px',
                  height: '220px',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.03)',
                  },
                }}
              >
                <Box
                  sx={{
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: 80,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                 <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                <IconButton onClick={() => setMenuOpen(prev => ({ ...prev, [internship._id]: !prev[internship._id] }))}>
                  <BsThreeDotsVertical />
                </IconButton>
                {menuOpen[internship._id] && (
                      <ClickAwayListener onClickAway={() => setMenuOpen(prev => ({ ...prev, [internship._id]: false }))}>
                  <Box sx={{ position: 'absolute', top: 20, right: 20, bgcolor: 'white', borderRadius: 1, boxShadow: 3 }}>
                    <Tooltip title="Delete Internship">
                    <IconButton color='secondary'
                        sx={{fontSize:"15px"}}
                      onClick={() =>{ deleteInternship(internship._id);
                        setMenuOpen(prev => ({ ...prev, [internship._id]: false }));
                      }}>  
                      <RiDeleteBin6Fill  sx={{fontSize:'18px'}} /> Delete
                    </IconButton>
                    </Tooltip>
                     <Tooltip title="Update internship">
                      <IconButton
                      color='secondary'
                        sx={{fontSize:"15px"}}
                        onClick={() =>{ onEdit && onEdit(internship._id);
                          setMenuOpen(prev => ({ ...prev, [internship. _id]:false}));
                        }}
                        aria-label={`Modifier ${internship.title}`}
                      >
                        <EditIcon sx={{fontSize:'18px'}}  /> Edit
                      </IconButton>
                    </Tooltip>
                  </Box>
                  </ClickAwayListener>
                )}
              </Box>
                </Box>

                <CardContent>
                  <Typography
                    variant="h6"
                    component="h2"
                    gutterBottom
                    sx={{ mb: 1.5, fontWeight: 550, fontSize: 15 }}
                  >
                    {internship.title}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTimeIcon fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      Deadline: {new Date(internship.deadline).toLocaleDateString()}
                    </Typography>
                    <Chip
                      label={internship.progress === 'completed' ? '✅ Terminé' : '🕒 En cours'}
                      color={internship.progress === 'completed' ? 'success' : 'warning'}
                      size="small"
                      sx={{ mb: 1, ml: 4 }}
                    />
                  </Box>

                 {internship.assignedTo && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              src={internship.assignedTo.avatar || '/avatars/default.png'}
              alt={internship.assignedTo.fullName}
              sx={{ mr: 1 }}
            />
            <Typography variant="body2">{internship.assignedTo.fullName}</Typography>
          </Box>
        )}
         <Box sx={{ display: 'flex', justifyContent: 'space-between'}} onClick={() => setOpenInternListId(internship._id)}>
             <Tooltip title="Affecter un stagiaire">
              <IconButton
                sx={{ color: "#325400ff" }}
                aria-label={`Affecter stagiaire à ${internship.title}`}
              >
                <PersonAddIcon fontSize="large" sx={{ position: 'absolute', top: 8, right: -20 }} />
              </IconButton>

             </Tooltip>
           </Box>
                </CardContent>
              </Card>
            {openInternListId === internship._id && (
            <ClickAwayListener onClickAway={() => setOpenInternListId(prev => ({ ...prev, [internship._id]: false }))}>

            <Box sx={{
              bgcolor: 'white',
              borderRadius: 2,
              boxShadow: 4,
              p: 2,
              zIndex: 10,
              maxHeight: 300,
            }}>
              {interns.map(intern => (
                <Box key={intern._id} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar src={intern.avatar || '/avatars/default.png'} sx={{ mr: 1 }} onClick={() => {setShowInternList(false)}}/>
                  <Typography variant="body2" sx={{ flexGrow: 1 }}  
                  onClick={() => {setConfirmOpen(true);SetSelectedInternId(intern);setInternshipId(internship._id);
                  setOpenInternListId(null);}}>{intern.fullName}</Typography>  
                </Box>
              ))}
            </Box>
            </ClickAwayListener>

          )}
            </Grid> 
                );
                } )}
              <Grid item xs={12} sm={6} md={4}>
                 <Card sx={{
                    width: 120,
                    height: 220,
                    borderRadius: 3,
                    overflow: 'visible', 
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                    transform: 'scale(1.03)',
                    },
                }}
                onClick={handleOpenForm}>
                <Box
                    sx={{
                    background: 'linear-gradient(135deg, #517552f1, #acc4a5)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    color: 'white',
                    borderRadius:'15px',
                    }}
                >
             <Typography variant="h6" fontSize="15px" textAlign="center" fontWeight="bold" sx={{mb:1}}>
                Add new internship</Typography>
                <Box sx={{ position: 'absolute',
                    bottom: 120, 
                    left:2,  
                    zIndex: 2,
                    transform: 'scale(1.1)', // effet de mise en avant
                    padding: '4px',}}>
                    <Image src="/p-removebg-preview.png" alt="addIship" width={100} height={100}/>
                </Box>
                </Box>
              </Card>
           </Grid>
      </Grid>
            <NewIshipForm open={formOpen} onClose={handleCloseForm} />
  <Dialog  open={confirmOpen} onClose={() => setConfirmOpen(false)}>
    <Box sx={{ background:'linear-gradient(135deg, #d7dbd7f1, #ccfdbeff)'}}>
  
  <DialogContent >
    <Typography mb={2}>
      Do you realy want to assign <strong>{selectedInternId?.fullName}</strong> to that internship ?
    </Typography>

    {/* Animated Avatar Preview */}
    <Grow in={confirmOpen} timeout={500}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          bgcolor: '#f4fff1ff',
          p: 2,
          borderRadius: 2,
          boxShadow: 2,
          width: '100%',
          maxWidth: 240,
          mx: 'auto',
        }}
      >
        <Avatar
          src={selectedInternId?.avatar || '/avatars/default.png'}
          sx={{ width: 64, height: 64, mb: 1 }}
        />
        <Typography variant="body1" fontWeight="bold">{selectedInternId?.fullName}</Typography>
        <Typography variant="body2" color="text.secondary">{selectedInternId?.email}</Typography>
        <Typography variant="body2" color="text.secondary">{selectedInternId?.university}</Typography>
      </Box>
    </Grow>
  </DialogContent>

  <DialogActions alignItems='flex-center'>
    <Button onClick={() => {setConfirmOpen(false)}} color="error">Annuler</Button>
    <Button
      onClick={() => {
        handleAssignIntern(selectedInternId._id, internshipId);
        setConfirmOpen(false);
        setSnackbarOpen(true);
      }}
      variant="contained"
      sx={{borderRadius:"25px", bgcolor:"#3c543dff"}}
    >
      Confirmer
    </Button>
  </DialogActions>
  </Box>
</Dialog>
  <Snackbar 
  sx={{bgcolor:'#c8d3bfff', borderRadius:"25px"}}
  open={snackbarOpen}
  autoHideDuration={3000}
  onClose={()=> setSnackbarOpen(false)}
  anchorOrigin={{vertical:'bottom', horizontal:'center'}}
  ><Alert severity="sucess" onClose={() => setSnackbarOpen(false)} sx={{width:'100%'}}>
    {selectedInternId?.fullName} has been successfully assigned !
  </Alert></Snackbar>    
    </Box>
  );
};

export default InternshipCards;
