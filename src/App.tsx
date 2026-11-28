import CustomerList from './components/CustomerList'
import CssBaseline from '@mui/material/CssBaseline'
import Container from '@mui/material/Container'
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Link, Outlet } from 'react-router';

function App() {

  return (
    <>
      <CssBaseline />

      <Container maxWidth="xl">
        <AppBar position="static" sx={{ mb: 2 }}>
          <Toolbar>
            
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              PT-Application
            </Typography>

            <Link to="/" style={{ color: 'white', marginRight: '20px' }}>
              Customers
            </Link>

            <Link to="/traininglist" style={{ color: 'white' }}>
              Trainings
            </Link>

          </Toolbar>
        </AppBar>

        <Outlet />
      </Container>
    </>
  )
}

export default App
