// src/App.tsx
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import { Entete } from "./components/Entete";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />
    </>
  );
}

export default App;
