// Étape 1 : Importer React (nécessaire pour utiliser JSX/TSX)
import React from 'react';

// Étape 2 : Définir une interface pour les props
// Ici, notre composant attend une prop "name" qui est une chaîne de caractères
interface GreetingProps {
  name: string;
}

// Étape 3 : Déclarer le composant fonctionnel en TypeScript
// On précise le type des props avec l'interface GreetingProps
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Bonjour, {name} !</div>;
};

// Étape 4 : Exporter le composant pour l'utiliser ailleurs
export default Greeting;
