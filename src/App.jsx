import { useState } from "react";
import Pokemons from "./components/PokemonList/PokemonList";
import Footer from "./Footer/Footer";
import Navbar from "./Navbar/Navbar";


function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <Navbar />
     <Pokemons />
      <Footer />
    </>
  );
}

export default App;
