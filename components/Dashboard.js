'use client';
import React, {useEffect, useState} from "react";
import axios from "axios";
import {
  Card, Box, CardContent, Typography,Grid
} from '@mui/material';
import LineCharts  from "./LineCharts";
import CircleCharts from "./CircleCharts";
import BarCharts from "./BarCharts";
import StatsCards from "./StatsCards";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Users } from "@deemlol/next-icons";
const Dashboard = () => {

    const currentYear = new Date().getFullYear();
    const colors = ['#fff6e7', 'rgba(207, 230, 207, 1)'];
    
 
      const [interns, setInterns] = useState([]);
      const [loading, setLoading] = useState(true);
      const [Internship,setInternshipId] = useState([]);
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
     const internsThisYear = interns.filter(intern => {
  const internYear = new Date(intern.createdAt).getFullYear();
  return internYear === currentYear;
});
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
    
          <Grid container spacing={2} ml={40} mt={4}>
  {/* Left Section: 2/3 Width */}
  <Grid item xs={12} md={8}>
    {/* Number Cards */}
    <Grid container spacing={2}>
          <Card sx={{ mt:'5px',  borderRadius:'15px',  minWidth: '250px', background: 'linear-gradient(to right, #fff6e7ff, rgba(207, 230, 207, 1))', padding: 2,boxShadow: 3,color: '#333',}}>
            <CardContent>
              <Typography variant="h6">Number of interns for {currentYear}</Typography>
              <Typography variant="h4" sx={{ textAlign: 'center', marginTop:'15px' }}>{internsThisYear.length} <Users size={24} color="#b889e6ff"/></Typography>
              
            </CardContent>
          </Card>
        
      {['Summer interns', 'PFE interns'].map((label, i) => (
        <Grid item xs={12} sm={4} key={i}>
          <Card sx={{minWidth:'250px',  borderRadius:'15px', background:colors[i], mt:'15px'}}>
            <CardContent>
              <Typography variant="h6">{label}</Typography>
              <Typography variant="caption"sx={{ textAlign: 'right' }}>Since {currentYear}</Typography>
              <Typography variant="h4"sx={{ textAlign: 'right' }}> ...  <Users size={24} color="#570aa5ff" /></Typography>
              
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>

    {/* Curve Chart */}
    <Box mt={2}>
      <Card>
        <CardContent>
          <Typography variant="h6">Monthly Progress</Typography>
          <LineCharts /> {/* Your custom chart */}
        </CardContent>
      </Card>
    </Box>
            <Card><Box><StatsCards/></Box></Card>

  </Grid>

  {/* Right Section: 1/3 Width */}
  <Grid item xs={12} md={4}>
    {/* Circle Chart */}
    <Card>
      <CardContent>
        <CircleCharts/> {/* Vector, Template, Presentation */}
      </CardContent>
    </Card>

    {/* Loading Chart */}
    <Box mt={2}>
      <Card>
        <CardContent>
          <Typography variant="h6">Traffic Source</Typography>
          <BarCharts /> {/* example.com 45%, etc. */}
        </CardContent>
      </Card>
    </Box>
  </Grid>
</Grid>
    )};
    export default Dashboard