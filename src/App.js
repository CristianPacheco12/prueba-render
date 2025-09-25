import logo from './logo.svg';
import './App.css';

function App() {
  const handleClick = () => {
    alert("¡Diste clic en el botón!");
  };

  return (
    <div className="App">
      <h1>Hello, World!</h1>
      <button onClick={handleClick}>
        Haz clic aquí
      </button>
    </div>
  );
}

export default App;