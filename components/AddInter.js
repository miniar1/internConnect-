'use client';

import {
  Modal,Box, TextField, Button, Typography, IconButton, FormControl,Paper,Fade,
  InputLabel, MenuItem, Select, List, ListItem, ListItemText, ListItemSecondaryAction,
  Grid
} from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const AddIntern = ({open, onclose}) => {
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const [levels, setLevels] = useState([]); 
  const [majors,setMajors] = useState([]);
    const [error, setError] = useState(null);
  
useEffect(() => {
    const fetchLevels = async () => {
        setLevels([
          { _id: '1', name: '1er licence' },
          { _id: '2', name: '2nd licence' },
          { _id: '3', name: '3rd licence' },
          { _id: '4', name: '1er Master'},
          { _id: '5', name: '2nd Master' },
          { _id: '6', name: '1st engineering'},
          { _id: '7', name: '2nd engineering'},
          { _id: '8', name: '3rd engineering'},
          { _id: '9', name: 'Doctorat'}
        ]);
      };
    fetchLevels();
  }, []);

useEffect(() => {
    const fetchMajors = async () => {
        setMajors([
          { _id: '1', name: 'Computer science' },
          { _id: '2', name: 'Data science' },
          { _id: '3', name: 'Database administartion' },
          { _id: '4', name: 'Telecommunication' },
          { _id: '5', name: 'Software engineering'},
          { _id: '6', name: 'cyber security'},
          { _id: '7', name: 'web developement'},
          { _id: '8', name: 'Devops engineering'},
          { _id: '9', name: 'Cloud engineering'}
        ]);
      };
    
    fetchMajors();
  }, []);
const onSubmit = async (formValues) => {
  setLoading(true);
  setError(null);

  try {
    const formData = new FormData();

    // Champs texte
    formData.append('fullName',fullName);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('password',password);
    formData.append('university',university);
    formData.append('level', levels);
    formData.append('major', majors);
    formData.append('datestart', datestart);
    formData.append('dateEnd', dateend);
    formData.append('supervisor', supervisor);
    formData.append('internship', internshipTitle);
    formData.append('profilePic', profilePicFile);
    formData.append('cv', cvFile);
 

    const res = await axios.post(
      'http://localhost:5001/api/addInterns', 
      formData,
      {
        withCredentials: true,
         headers: { "Content-Type": "multipart/form-data"}
      }
    );

    alert('Intern added successfully!');
    console.log(res.data);
  } catch (err) {
    console.error('Error while adding intern', err);
    alert('Failed to add intern');
  } finally {
    setLoading(false);
  }
};

  return (
  <Modal open={open} onClose={onclose} BackdropProps={{onClick:onclose}}>
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      p: 2
    }}
  >
    <Paper
      elevation={5}
      sx={{
        width: { xs: '100%', sm: '90%', md: 900 },
        maxHeight: '90vh',
        overflow: 'auto',
        borderRadius: '20px',
        p: 3,
        bgcolor: 'rgba(255, 255, 255, 0.95)',
      }}
    >
      <Typography variant="h5" textAlign="center" mb={3}>
        Add a new intern
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Fade in={true} timeout={500}>
          <Box>
            <Grid container spacing={2}>
              {/* Row 1 */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="Full name"
                  {...register('fullname', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
                <TextField
                  label="E-mail"
                  {...register('email', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>
              {/* Row 2 */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="Phone"
                  {...register('phone', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              
                <TextField
                  label="Password"
                  type="password"
                  {...register('password', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>

              {/* Row 3 */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="University"
                  {...register('university', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Level</InputLabel>
                  <Select
                    defaultValue=""
                    {...register('level')}
                    label="Level"
                  >
                    {levels.map((level) => (
                      <MenuItem key={level._id} value={level._id}>
                        {level.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Row 4 */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Major</InputLabel>
                  <Select
                    defaultValue=""
                    {...register('major')}
                    label="Major"
                  >
                    {majors.map((major) => (
                      <MenuItem key={major._id} value={major._id}>
                        {major.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Internship's title"
                  {...register('internshipTitle')}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>

              {/* Row 5 */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="Started on"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  {...register('datestart', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Ended on"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  {...register('dateend', { required: true })}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>

              {/* Row 6 */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="Supervisor"
                  {...register('supervisor')}
                  fullWidth
                  margin="normal"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" mt={2} mb={1}>
                  Profile Photo
                </Typography>
                <input
                  type="file"
                  accept="image/*"
                  {...register('photo')}
                  style={{ width: '100%' }}
                />
              </Grid>

              {/* Row 7 */}
              <Grid item xs={12}>
                <Typography variant="body2" mt={2} mb={1}>
                  Upload CV
                </Typography>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  {...register('cv')}
                  style={{ width: '100%' }}
                />
              </Grid>
            </Grid>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                backgroundColor: '#3c543dff',
                color: '#fff',
                borderRadius: '12px',
                '&:hover': {
                  backgroundColor: '#5c705cff',
                },
              }}
              disabled={loading}
            >
              {loading ? 'Enregistrement...' : 'Soumettre'}
            </Button>
          </Box>
        </Fade>
      </form>
    </Paper>
  </Box>
</Modal>
);

};

export default AddIntern;

