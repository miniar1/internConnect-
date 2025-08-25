'use client';
import React from 'react';
import {
  CircularProgress,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Divider,
  Box,
  Modal,
} from "@mui/material";

const Profile = ({
  open,
  onClose,
  fullName,
  phone,
  email,
  university,
  level,
  major,
  datestart,
  dateEnd,
  departement,
  profilePic,
  cvUrl,
  deliverable,
  loading,
  error
}) => {
  return (
<Modal open={open} onClose={onClose}>
  <Box
    sx={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '40%',
      height: '98%',
      maxWidth: '90%',
      backgroundImage: 'url("/pbg.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: 3,
      boxShadow: 24,
      p: 3,
      outline: 'none',
    }}
  >
    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#333' }}>
      Intern Profile
    </Typography>

    {loading && <CircularProgress />}
    {error && <Typography color="error">{error}</Typography>}

    <Card sx={{ boxShadow: 0, backgroundColor: 'transparent' }}>
      <CardContent>
        <Grid container spacing={2} alignItems="center">
          {/* Texte à gauche */}
          <Grid item xs={8}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: '2rem',
                background: 'linear-gradient(to right, #6a11cb, #2575fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
              }}
            >
              {fullName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {email}
            </Typography>
            <Typography variant="body2">{phone}</Typography>
          </Grid>

          {/* Avatar à droite */}
          <Grid item xs={4}>
            <Avatar
              src={profilePic}
              alt={fullName}
              sx={{ width: 150, height: 150, marginLeft: '120%', boxShadow: 3 }}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="subtitle1" fontWeight="bold">
            🎓 Education
          </Typography>
          <Typography variant="body2">
            {university} –
          </Typography>
        </Box>
        <Box mt={2}>
          <Typography variant="subtitle1" fontWeight="bold">
           Level and Major
          </Typography>
          <Typography variant="body2">
           {level} in {major}     
           </Typography>
        </Box>

        <Box mt={2}>
          <Typography variant="subtitle1" fontWeight="bold">
            Departement
          </Typography>
          <Typography variant="body2">
            {departement} 
          </Typography>
        </Box>
        
        <Box mt={2}>
          <Typography variant="subtitle1" fontWeight="bold">
           Deadline of internship
          </Typography>
          <Typography variant="body2">
              {datestart?.slice(0, 10)} → {dateEnd?.slice(0, 10)}
          </Typography>
        </Box>

        {deliverable && (
          <Box mt={2}>
            <Typography variant="subtitle1" fontWeight="bold">
              📦 Deliverable
            </Typography>
            <Typography variant="body2">{deliverable}</Typography>
          </Box>
        )}

        {cvUrl && (
          <Box mt={2}>
            <Typography variant="subtitle1" fontWeight="bold">
              📄 CV
            </Typography>
            <a href={cvUrl} target="_blank" rel="noopener noreferrer">
              View CV
            </a>
          </Box>
        )}
        
      </CardContent>
    </Card>
  </Box>
</Modal>

  );
};

export default Profile;
