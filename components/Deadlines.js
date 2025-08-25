'use client';
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  TextField
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { LocalizationProvider, DateCalendar } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const Deadlines = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const[selectedDate,setSelectedDate] = useState(null);
   

  // Get today's date at start of day
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  // Filter tasks based on search
  const filteredTasks = tasks.filter(task =>
    (task.label?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (task.assignedTo?.fullName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (task.internshipTitle?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );
const filteredByDate = selectedDate
    ? filteredTasks
        .map((taskWrapper) => ({
          ...taskWrapper,
          tasks: taskWrapper.tasks.filter(
            (task) =>
              new Date(task.deadline).toDateString() ===
              selectedDate.toDateString()
          ),
        }))
        .filter((taskWrapper) => taskWrapper.tasks.length > 0)
    : [];

  // Filter internships that are due today (fix with dayjs)
const todayInternships = internships.filter((internship) => {
  const deadline = dayjs(internship.deadline);
  return deadline.isSame(dayjs(), "day");
});

// Filtrer les internships par date sélectionnée
const filteredInternshipsByDate = selectedDate
  ? internships.filter(
      (internship) =>
        new Date(internship.deadline).toDateString() ===
        selectedDate.toDateString()
    )
  : [];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch tasks
        const tasksRes = await axios.get('http://localhost:5001/api/getTasks');
        if (Array.isArray(tasksRes.data)) setTasks(tasksRes.data);

        // Fetch internships
        const internshipsRes = await axios.get('http://localhost:5001/api/getIshipDL');
        if (Array.isArray(internshipsRes.data.all)) {
          setInternships(internshipsRes.data.all);
        }
        
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p:4, ml: 35, mt:3}}>
      <Grid container spacing={4} alignItems="flex-start">
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          <Box sx={{ backgroundColor: '#f0f5e6ff', borderRadius: 2, boxShadow: 3, p: 4 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Internships Due Today
            </Typography>
            <Grid container spacing={2}>
              {todayInternships.length > 0 ? (
                todayInternships.map((internship) => (
                  <Grid item xs={12} sm={6} key={internship._id}>
                    <Card sx={{ boxShadow: 3 }}>
                      <CardContent sx={{ height: '100%'}} >
                        <Typography variant="h6">{internship.title}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                          <AccessTimeIcon fontSize="small" sx={{ mr: 1 }} />
                          <Typography variant="body2">
                            {dayjs(internship.deadline).format('YYYY-MM-DD HH:mm')}
                          </Typography>
                          <Chip
                            label={
                              internship.status === 'completed' ? '✅ Terminé' : '🕒 En cours'
                            }
                            color={internship.status === 'completed' ? 'success' : 'warning'}
                            size="small"
                            sx={{ ml: 2 }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Typography>No internships due today</Typography>
              )}
            </Grid>
          </Box>

          {/* Tasks Section */}
          <Box sx={{ mt:4, backgroundColor: '#f0f5e6ff', borderRadius: 2, boxShadow: 3, p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <TextField
                label="🔍 Search interns"
                variant="outlined"
                size="small"
                sx={{ width: 300 }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>

            <Box sx={{ mt: 6 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Tasks Due Today
              </Typography>
              <List>
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((taskWrapper, index) => (
                    <React.Fragment key={taskWrapper.internshipId || index}>
                      {taskWrapper.tasks.map((task, idx) => (
                        <ListItem
                          key={`${taskWrapper.internshipId}-${idx}`}
                          sx={{ borderBottom: '1px solid #eee' }}
                        >
                          <ListItemText
                            primary={`${task.label} — ${taskWrapper.assignedTo?.fullName} — ${taskWrapper.internshipTitle}`}
                            secondary={`Deadline: ${new Date(task.deadline).toLocaleDateString()}`}
                            primaryTypographyProps={{ fontWeight: 500 }}
                          />
                        </ListItem>
                      ))}
                    </React.Fragment>
                  ))
                ) : (
                  <Typography className="text-gray-500">No tasks due today.</Typography>
                )}
              </List>
            </Box>
          </Box>
        </Grid>

        {/* Right Column: Calendar */}
        <Grid item xs={12} md={4}>
<Card
  sx={{
    boxShadow: 3,
    borderRadius: 2,
    backgroundColor: '#f0f5e6ff',
    p: 2,
    minHeight: 400, // ✅ fixe une hauteur minimale
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  }}
>
            <CardContent sx={{ height: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
                <CalendarMonthIcon fontSize="large" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Calendar</Typography>
              </Box>

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
               value={selectedDate ? dayjs(selectedDate) : null}
               onChange={(date) => setSelectedDate(date ? date.toDate() : null)}

                  sx={{
                    '& .MuiPickersDay-root': {
                      borderRadius: '8px',
                      fontWeight: 500,
                    },
                    '& .Mui-selected': {
                      backgroundColor: '#c8e6c9 !important',
                      color: '#000',
                    },
                  }}
                />
              </LocalizationProvider>

              <Typography variant="caption" sx={{ mt: 2, textAlign: 'center', color: 'gray' }}>
                Select a date to view tasks or deadlines
              </Typography>
            </CardContent>
          </Card>
      <Card> 
    {selectedDate && (
  <div className="mt-4 p-3">
    <h5 className="font-semibold text-md mb-2 p-2 " >
      Upcaming {selectedDate.toLocaleDateString()}
    </h5>

    {/* Internships for this date */}
    <Typography variant="h6" fontWeight="bold" gutterBottom fontSize={15}>
      Internships
    </Typography>
    <List>
      {filteredInternshipsByDate.length > 0 ? (
        filteredInternshipsByDate.map((internship) => (
          <ListItem
            key={`internship-${internship._id}`}
            sx={{ borderBottom: "1px solid #eee" }}
          >
            <ListItemText  sx={{
                          maxWidth: 300,
                          wordBreak: 'break-word',
                          whiteSpace: 'normal',}}
                          primary={`${internship.title} — ${internship.assignedTo?.fullName}`}
                          secondary={`Deadline: ${new Date(
                            internship.deadline
                          ).toLocaleDateString()}`}
                          primaryTypographyProps={{ fontWeight: 500 }}
                        />
          </ListItem>
        ))
      ) : (
        <p className="text-gray-500">No internships on this date.</p>
      )}
    </List>

    {/* Tasks for this date */}
    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mt: 2 }} fontSize={15}>
      Tasks
    </Typography>
    <List sx={{ maxHeight: 250, overflowY: 'auto' }}>
      {filteredByDate.length > 0 ? (
        filteredByDate.map((taskWrapper) =>
          taskWrapper.tasks.map((task) => (
            <ListItem
              key={`date-${taskWrapper.internshipId}-${task._id}`}
              sx={{ borderBottom: "1px solid #eee" }}
            >
              <ListItemText  sx={{
                maxWidth: 300,
                wordBreak: 'break-word',
                whiteSpace: 'normal',}}
                primary={`${task.label} — ${taskWrapper.assignedTo?.fullName} — ${taskWrapper.internshipTitle}`}
                secondary={`Deadline: ${new Date(
                  task.deadline
                ).toLocaleDateString()}`}
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
          ))
        )
      ) : (
        <p className="text-gray-500">No tasks on this date.</p>
      )}
    </List>
  </div>
)}

</Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Deadlines;