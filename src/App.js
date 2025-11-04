
import { Button, Card } from 'react-bootstrap';
import './App.css';
import Navbarre from './Components/Navbarre';
import Footer from './Components/Footer';
import Name from './Components/Name';
import Description from './Components/Description';
import Image from './Components/Image';
import Price from './Components/Price';
import logo from './assets/logo.jpg';
function App() {
  const nom="hamrouni";
  return (
    <div className="App">
      {/* composant navbar */}
      <Navbarre/>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>
       <Card style={{ width: '18rem' }}>
       {/* composant image */}
      <Image/>
      <Card.Body>        
        <Card.Title><Name/></Card.Title>
        <Card.Text>
          {/* composant description */}
        <Description/>
          {/* composant price */}
        <Price/>
        </Card.Text>
        <Button variant="primary">Ajouter au Panier</Button>
      </Card.Body>
    </Card>
     </div>
    {/* message si nom existe */}
    {nom? <h3>Bienvenue {nom} !</h3> : <h3>Bienvenue Invité !</h3>  }
    {/* image is nom existe */}
    {nom && <img src={logo} alt="logo" style={{width:'100px'}} />}
    {/* composant footer */}
     <Footer/>
    </div>
  );
}

export default App;
