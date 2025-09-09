// Étape 1 : Importer React et nos composants
import React from 'react';
import Greeting from './Greeting';   // importer le composant fonctionnel
import Counter from './Counter';     // importer le composant classe

// Étape 2 : Déclarer le composant principal App
const App: React.FC = () => {
  return (
    <div>
      {/* Utilisation du composant fonctionnel avec une prop typée */}
      <Greeting name="Raphaël" />

      {/* Utilisation du composant de classe */}
      <Counter />
    </div>
  );
};

// Étape 3 : Exporter App pour qu'il puisse être utilisé par ReactDOM
export default App;
