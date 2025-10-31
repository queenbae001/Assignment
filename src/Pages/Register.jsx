
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";  
import { useNavigate } from "react-router-dom";

const RegistrationScreen = () => {
   const navigate = useNavigate ();
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setfirstName] = useState("");
  const [MiddleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber,setPhoneNumber] = useState("");
  const [dateofbirth,setDateofBirth] = useState("");
  const [loading, setLoading] = useState(false);
  const [error,setError] = useState("");
  const formData = {firstName,MiddleName,lastName, email, password, phoneNumber, dateofbirth};
  const Register = async(event) => {
    event.preventDefault()
    setLoading (true);
    try {
      const data = await axios.post("https://fullstack-student-backend.onrender.com/api/auth", 
      formData
    );
      console.log(data);
      navigate('/')

    } catch (error) {
      console.error(error)
      setError(error || "registration failed")
} finally{
  setLoading(false)
}
  }
  return (
    <Box
      sx={{
        height: "100vh", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #8e0589ff, #870987ff)",
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Paper
          elevation={12}
          sx={{
            p: 4,
            width: { xs: "90vw", sm: 420 },
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={{ mb: 3, color: "#6c0559ff", textAlign: "center" }}
          >
            Create Account
          </Typography>

          <form onSubmit ={Register}>
            <TextField
              fullWidth
              label="First Name"
              name="firstName"
              value={firstName}
              onChange={(Event)=> setfirstName(Event.target.value)}
              sx={{ mb: 2 }}
              required
            />
            <TextField
              fullWidth
              label="Middle Name"
              name="MiddleName"
               value={MiddleName}
              onChange={(Event)=> setMiddleName(Event.target.value)}
              sx={{ mb: 2 }}
              required
              />

            <TextField
              fullWidth
              label="Last Name"
              name="lastName"
               value={lastName}
              onChange={(Event)=> setLastName(Event.target.value)}
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
               value={email}
              onChange={(Event)=> setEmail(Event.target.value)}
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
               value={password}
              onChange={(Event)=> setPassword(Event.target.value)}
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Phone Number"
              name="phoneNumber"
               value={phoneNumber}
              onChange={(Event)=> setPhoneNumber(Event.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Date of Birth"
              name="Date of Birth"
               value={dateofbirth}
              onChange={(Event)=> setDateofBirth(Event.target.value)}
              sx={{ mb: 3 }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                py: 1.4,
                fontWeight: "bold",
                borderRadius: "12px",
                textTransform: "none",
                fontSize: "1rem",
                background: "linear-gradient(135deg, #520445ff, #92067bff)",
                boxShadow: "0 6px 25px rgba(96, 8, 90, 0.4)",
                "&:hover": {
                  background: "linear-gradient(135deg, #580652ff, #6b0966ff)",
                },
              }}
            >
              {loading ?(<CircularProgress size={24} color="inherit" />):("Register")}
            </Button>
          </form>

          <Typography variant="body2" sx={{ mt: 3, textAlign: "center" }}>
            Already have an account?{" "}
            <a
              href="/login"
              style={{
                color: "#5c0356ff",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Login
            </a>
          </Typography>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default RegistrationScreen;