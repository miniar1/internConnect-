'use client';
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  Tooltip,
  LinearProgress,
  TableRow,
  IconButton,
  Paper,Modal
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import Profile from "./profile";

const ListInterns = () => {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
    const [taskDeadline, setTaskDeadline] = useState(null);
  const [internships, setInternships] = useState([]);
   const handleOpenForm = (intern) => {
    setSelectedIntern(intern);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setSelectedIntern(null);
  };
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

  useEffect(() => {
    const fetchInterns = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/interns`);
        setInterns(res.data);
      } catch (error) {
        console.error("Failed to fetch interns", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInterns();
  }, []);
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
  return (
    <Box sx={{maxWidth: '1200px', margin: '0 auto',mt:4, marginRight:'40px', px: { xs: 2, sm: 3, md: 4 }}}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Intern Management
      </Typography>

      <Table sx={{ borderCollapse: 'separate', borderSpacing: '0 12px' }} size="small">
        <TableHead sx={{ backgroundColor: '#d1dfbfe8' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold' }}>Intern</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>University</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Level</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Internship</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Supervisor</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Progress</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }} align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {interns.map((intern) => (
            <TableRow
             key={intern._id}
              hover
              onClick={() =>{handleOpenForm(intern)}}
              sx={{
                backgroundColor: "#f1ffd773",
                cursor: "pointer",
                '&:hover': { backgroundColor: "#e0f7c7" },
              }}
            >
              <TableCell>
                <Box display="flex" alignItems="center">
                  <Avatar src={intern.profilePic} alt={intern.fullName} sx={{ mr: 2 }} />
                  <Typography fontWeight={500}>{intern.fullName}</Typography>
                </Box>
              </TableCell>
              <TableCell>{intern.email}</TableCell>
              <TableCell>{intern.university}</TableCell>
              <TableCell>{intern.level}</TableCell>
              <TableCell>{intern.internship?.length || 0}</TableCell>
              <TableCell>{intern.supervisor}</TableCell>
              <TableCell sx={{ minWidth: 120 }}>
                <Tooltip title={`${intern.progress || 0}%`}>
                  <LinearProgress
                    variant="determinate"
                    value={intern.progress || 0}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: '#e9f2d6b4',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor:
                          intern.progress >= 75
                            ? 'success.main'
                            : intern.progress >= 50
                            ? 'warning.main'
                            : 'error.main',
                      },
                    }}
                  />
                </Tooltip>
              </TableCell>
              <TableCell align="center">
                <IconButton color="secondary" size="small">
                  <Edit fontSize="small" />
                </IconButton>
                <IconButton color="error" size="small">
                  <Delete fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

     {selectedIntern && (
 
    <Profile
     open={formOpen} onClose={handleCloseForm} 
      fullName={selectedIntern.fullName}
      phone={selectedIntern.phone}
      email={selectedIntern.email}
      university={selectedIntern.university}
      level={selectedIntern.level}
      major={selectedIntern.major}
      datestart={selectedIntern.datestart}
      dateEnd={selectedIntern.dateEnd}
      departement={selectedIntern.departement}
      profilePic={selectedIntern.profilePic}
      cvUrl={selectedIntern.cvUrl}
      deliverable={selectedIntern.deliverable}

    />
 
)}

      
      
    </Box>
  );
};

export default ListInterns;
