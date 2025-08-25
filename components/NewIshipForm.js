'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Modal, Box, TextField, Button, Typography, IconButton, FormControl, Paper, Fade,
 FormControlLabel,Radio, RadioGroup,FormLabel, List, ListItem, ListItemText,Grid
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';

// MUI X Date Picker + dayjs
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker'; // ✅ IMPORT OBLIGATOIRE
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

  
 const NewIshipForm = ({ open, onClose }) => {
  const { register, handleSubmit } = useForm();
  const [customTasks, setCustomTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [taskInput, setTaskInput] = useState('');
  const [interns, setInterns] = useState([]);
  const [taskDeadline, setTaskDeadline] = useState(null);
  const [IshipDeadline, setIshipDeadline] = useState(null);

  const [selected, setSelected] = useState('Summer');

  const handleAddTask = () => {
    if (!taskInput.trim()) return;
    setCustomTasks([
      ...customTasks,
      {
        label: taskInput.trim(),
        deadline: taskDeadline ? taskDeadline.format('YYYY-MM-DD') : null,
      },
    ]);
    setTaskInput('');
    setTaskDeadline(null);
  };
  const handleRemoveTask = (index) => {
    setCustomTasks(customTasks.filter((_, i) => i !== index));
  };

const onSubmit = async (data) => {
  setLoading(true);
  try {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('deadline', IshipDeadline ? IshipDeadline.format('YYYY-MM-DD') : '');
    formData.append('type', selected);
    formData.append('recommendation', data.recommendation || '');
    formData.append('assignedTo', data.assignedTo || '');
    formData.append('tasks', JSON.stringify(customTasks));
    formData.append('progress', data.progress || 'Pending');
  
    if (data.descriptionFile && data.descriptionFile[0]) {
      formData.append('descriptionFile', data.descriptionFile[0]);
    }

    // Add headers for file upload
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await axios.post(
      'http://localhost:5001/api/addInternship', 
      formData, { headers: { "Content-Type": "multipart/form-data"}}
     
    );
    
    alert('Internship added successfully!');
    console.log('Response:', response.data);
    onClose(); // Close modal on success
  } catch (err) {
    console.error('Error while adding internship', err);
    alert(`Failed to add internship: ${err.response?.data?.error || err.message}`);
  } finally {
    setLoading(false);
  }
};

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
  <Modal
    open={open}
    onClose={onClose}
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Paper
      elevation={5}
      sx={{
        width: '100%',
        maxWidth: '700px',
        borderRadius: '20px',
        p: 4,
        bgcolor: 'rgba(255, 255, 255, 0.95)',
      }}
      onClick={(e) => e.stopPropagation()} // ✅ Empêche la fermeture si on clique dans le contenu
    >
            <Typography variant="h5" textAlign="center" mb={3}>
              Create a new internship
            </Typography>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Fade in={true} timeout={500} key={customTasks.length}>
                <Box>
                  <TextField
                    label="Internship Title"
                    fullWidth
                    {...register('title', { required: true })}
                    margin="normal"
                  />
                  <DatePicker
                    label="Internship Deadline"
                    value={IshipDeadline}
                    onChange={(newDate) => setIshipDeadline(newDate)}
                    slotProps={{ textField: { fullWidth: true, margin: 'normal' } }}
                  />
                 <Box sx={{ p: 2 }}>
                    <FormControl component="fieldset">
                      <FormLabel component="legend">Choose Intern Type</FormLabel>
                      <RadioGroup
                        row
                        value={selected}
                        onChange={(e) => setSelected(e.target.value)}
                      >
                        <FormControlLabel value="Summer" control={<Radio />} label="Summer Interns" />
                        <FormControlLabel value="PFE" control={<Radio />} label="PFE Interns" />
                      </RadioGroup>
                    </FormControl>
                  </Box>
                  <Typography mt={3} mb={1}>Tasks to do</Typography>
                  <Box display="flex" gap={1}>
                    <TextField
                      label="New task"
                      value={taskInput}
                      onChange={(e) => setTaskInput(e.target.value)}
                      fullWidth
                    />
                    <DatePicker
                      label="Deadline"
                      value={taskDeadline}
                      onChange={(newDate) => setTaskDeadline(newDate)}
                      slotProps={{ textField: { size: 'small' } }}
                    />
                    <IconButton onClick={handleAddTask} color="primary">
                      <AddIcon />
                    </IconButton>
                  </Box>

                  <List>
                    {customTasks.map((task, index) => (
                      <ListItem key={index} disablePadding>
                        <ListItemText
                          primary={task.label}
                          secondary={
                            task.deadline
                              ? `Deadline: ${dayjs(task.deadline).format('DD/MM/YYYY')}`
                              : 'No deadline'
                          }
                        />
                        <IconButton edge="end" onClick={() => handleRemoveTask(index)}>
                          <DeleteIcon />
                        </IconButton>
                      </ListItem>
                    ))}
                  </List>
                   <Grid item xs={12}>
                <Typography variant="body2" mt={2} mb={1}>
                  Description file
                </Typography>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  {...register('descriptionFile')}
                  style={{ width: '100%' }}
                />
              </Grid>
               <TextField
                    defaultValue="Recommendation"
                    fullWidth
                    margin="normal"
                    {...register('progress')}
                  />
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
  </Modal>
</LocalizationProvider>
  );
};

export default NewIshipForm;

