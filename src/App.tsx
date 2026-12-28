import { catalogue } from "./catalogue";
import { CarteProduit } from "./components/CarteProduit";
import { Entete } from "./components/Entete";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}

export default App;
