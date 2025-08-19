import * as React from 'react';
import { Link } from 'react-router-dom'; // ✅ Added import
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

function Header() {
  const projectIntro = "A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.";

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: 'purple' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img
              width="40px"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQysmJwIGINGqqQ_vQKqAkWnrlDnxZrHyfRVA&s"
              alt="logo"
            />
          </IconButton>

          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontFamily: 'serif', fontWeight: '600' }}
          >
            <Link to="/" className="text-light text-decoration-none">
              Resume Builder
            </Link>
          </Typography>

          <Tooltip title={projectIntro}>
            <Button sx={{ fontWeight: '600', fontFamily: 'serif' }} color="inherit">
              About Us
            </Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;