import Button from "@mui/material/Button";
import './header.css';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <Link to='/' className="logo">Prime Flix</Link>
      <nav>
        <Button 
          className="btn" 
          component={Link} 
          to="/" 
          variant="outlined" 
          color="primary"
        >
          Meus Filmes
        </Button>

        <Button 
          className="btn" 
          component={Link} 
          to="/favoritos" 
          variant="contained" 
          color="secondary"
        >
          Favoritos
        </Button>
      </nav>
    </header>
  );
}

export default Header;
