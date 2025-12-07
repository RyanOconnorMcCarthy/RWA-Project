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

    runDBCallAsync(`http://localhost:3000/api/newregister?email=${email}&pass=${pass}&pnumber=${pnumber}&address=${address}&username=${username}&bday=${bday}`)
  };


  async function runDBCallAsync(url) {
    const res = await fetch(url);
    const data = await res.json();

    if (data.data == "ok") {
      console.log("register is valid!")
    } else {
      console.log("not valid")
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
            label="Pass"
            type="pass"
            id="pass"
            autoComplete="current-password"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="pnumber"
            label="Phone Number"
            id="pnumber"
            autoComplete="tel"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="address"
            label="Address"
            id="address"
            autoComplete="street-address"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="username"
            label="Username"
            id="username"
            autoComplete="username"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="bday"
            label="Birthday"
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
  );
}
