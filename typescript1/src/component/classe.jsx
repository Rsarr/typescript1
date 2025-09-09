// Étape 1 : Importer React et Component
import React, { Component } from 'react';

// Étape 2 : Définir le type de l'état (state)
// Ici, notre compteur gère une valeur "count" de type number
interface CounterState {
  count: number;
}

// Étape 3 : Comme ce composant ne reçoit pas de props, on met {} pour les props
class Counter extends Component<{}, CounterState> {
  // Étape 4 : Initialiser l'état avec le typage défini
  state: CounterState = {
    count: 0,
  };

  // Étape 5 : Définir une méthode pour mettre à jour l'état
  // TypeScript infère automatiquement le type pour setState
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // Étape 6 : La méthode render retourne du JSX
  render() {
    return (
      <div>
        <p>Compteur : {this.state.count}</p>
        {/* Le bouton appelle la méthode increment au clic */}
        <button onClick={this.increment}>Incrémenter</button>
      </div>
    );
  }
}

// Étape 7 : Exporter le composant
export default Counter;
