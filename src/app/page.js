'use client'
import {React, useState} from "react";
import axios from "axios";
import { useForm } from 'react-hook-form';
import {useRouter} from "next/navigation";
import DashboardPage from "./dashboard/page";
import {
  Box,
  TextField,
  Button,
  Typography,
  Link,
  Stack,
  Paper,
} from '@mui/material';
import { Fade } from '@mui/material';

export default function Page() {

  const [isRegister, setIsRegister] = useState(false);
  const {register, handleSubmit} = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const onSubmit = async (data) => {
     setLoading(true);
      setError(null);
  const endpoint = isRegister 
    ? 'http://localhost:5001/api/register' 
    : 'http://localhost:5001/api/login';
   try{ const response = await fetch(endpoint, {
         method: 'POST',
         headers: {'Content-Type': 'application/json',},
         credentials: 'include',
         body: JSON.stringify(data),      
    });
  const result = await response.json();
    if (isRegister) {
      alert('Registration successful! Please log in.');
      setIsRegister(false); // swap back to login
    } else if(!response.ok){
      alert(result.message || 'login failed');
//} else{
      localStorage.setItem('authToken', result.token);
      alert('Login successful!');
      router.push('/dashboard');
  }
  } catch(err){
    alert(err.message || "Login failed");
  }
  finally{setLoading(false);
  }
};
  
   return (
 <Box 
   minHeight="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{
    backgroundImage: "url('/Green iPad wallpaper (1).jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100%", 
    height: "300px"}}
    p={2}>
  <Paper  
  elevation={5}
    sx={{
      paddingLeft:"50px",
      display: "flex",
      width: "1000px",
      height: "600px",
      overflow: "hidden",
      borderRadius:"35px",
     backgroundColor:"rgba(217, 242, 216, 1)"}}>
       <Box
      sx={{
        width: "45%",
        backgroundImage: "url('/Progress_-removebg-preview.png')",
       backgroundSize: "contain", // conserve les proportions
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
  

      }}
    />
    
     <Box
      sx={{
        flex: 1,
        p: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignContent:"center",
         maxWidth: 400, 
         width: "100%",
       
      }}
    >
    <form onSubmit={handleSubmit(onSubmit)}>
  <Fade in={true} timeout={500} key={isRegister}>
    <Stack spacing={2}>
      <Typography variant="h5" textAlign="center" color="rgba(34, 43, 34, 1)">
        {isRegister ? "Register" : "Login"}
      </Typography>

      <TextField
        label="E-mail"
        {...register("email", { required: true })}
        fullWidth
      />

      <TextField
        label="Password"
        type="password"
        {...register("password", { required: true })}
        fullWidth
      />

      {isRegister && (
        <TextField
          label="Confirm Password"
          type="password"
          {...register("confirmPassword", { required: true })}
          fullWidth
        />
      )}

      {!isRegister && (
        <Link href="#" variant="body2" underline="hover" textAlign="center">
          Forget Password?
        </Link>
      )}

      <Button type="submit" variant="contained" sx={{ backgroundColor: "#3c543dff", color: "#fff", borderRadius: "12px", '&:hover': { backgroundColor: "#5c705cff" } }}>
        {isRegister ? "Register" : "Login"}
      </Button>

      <Typography textAlign="center" fontSize={15}>
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <Link
          href="#"
          variant="body2"
          underline="hover"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "Login Now" : "Register Now"}
        </Link>
      </Typography>
    </Stack>
  </Fade>
</form>

    </Box>
  </Paper>
 </Box>
    );
};
