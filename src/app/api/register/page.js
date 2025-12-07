'use client';

import * as React from 'react';

import Avatar from '@mui/material/Avatar';

import Button from '@mui/material/Button';


import TextField from '@mui/material/TextField';

import FormControlLabel from '@mui/material/FormControlLabel';

import Checkbox from '@mui/material/Checkbox';

import Link from '@mui/material/Link';

import Container from '@mui/material/Container';

import Box from '@mui/material/Box';



export default function Home() {


  const handleSubmit = (event) => {

                

  console.log("handling submit");

  event.preventDefault();

  const data = new FormData(event.currentTarget);



   let email = data.get('email')

   let pass = data.get('pass') 
   
   let pnumber = data.get('pnumber') 
   
   let address = data.get('address')
   
   let username = data.get('username')
   
   let bday = data.get('bday')
   
      


   console.log("Sent email:" + email)
      
   console.log("Sent pass:" + pass)
      
   console.log("Sent pnumber:" + pnumber)
      
   console.log("Sent address:" + address)
      
   console.log("Sent username:" + username)
      
   console.log("Sent bday:" + bday)      
      
         
      
      
      
      
      
      



   runDBCallAsync(`http://localhost:3000/api/newregister?bday=${bday}&username=${username}&address=${address}&pnumber=${pnumber}&email=${email}&pass=${pass}`)




 }; // end handle submit


async function runDBCallAsync(url) {



    const res = await fetch(url);

    const data = await res.json();


 

    if(data.data== "valid"){

      console.log("login is valid!")


     

    } else {


      console.log("not valid  ")

    }

  }




  return (

    <Container maxWidth="sm">

    <Box sx={{ height: '100vh' }} >


    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>

    <TextField

      margin="normal"

      required

      fullWidth

      id="email"

      label="Email Address"

      name="email"

      autoComplete="email"

      autoFocus

    />

    <TextField

      margin="normal"

      required

      fullWidth

      name="pass"

      label="pass"

      type="pass"

      id="pass"

      autoComplete="current-password"

    />
      
       <TextField

      margin="normal"

      required

      fullWidth

      name="pnumber"

      label="pnumber"

      type="text"

      id="pnumber"

      autoComplete="current-password"

    />
      
      
  
      
      
  <TextField

      margin="normal"

      required

      fullWidth

      name="address"

      label="address"

      type="text"

      id="address"

      autoComplete="address"

    />
      
      
  <TextField

      margin="normal"

      required

      fullWidth

      name="username"

      label="username"

      type="text"

      id="username"

      autoComplete="username"

    />
      
      
  <TextField

      margin="normal"

      required

      fullWidth

      name="bday"

      label="bday"

      type="text"

      id="bday"

      autoComplete="bday"

    />

    <FormControlLabel

      control={<Checkbox value="remember" color="primary" />}

      label="Remember me"

    />

    <Button

      type="submit"

      fullWidth

      variant="contained"

      sx={{ mt: 3, mb: 2 }}

    >

      Sign In

    </Button>

</Box>

</Box>

       </Container>

  ); // end return

}