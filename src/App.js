import './App.css';

const myName = "Олесь";
const img = {
  src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHZbIbG35I2Ka5TDOqvbPj5kz8eB4_BTjEKQH6mmoMTQQbSa6eha4ax7p-kjE1aB87Naew&s",
  alt: "Стопка книг",
}
const site = {
  name: "GitHub",
  url: "https://github.com/",
}
const num1 = 3;
const num2 = 2;

function App() {
  return (
    <div className="App">
      <h1>{myName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={img.src} alt={img.alt}></img>
      <a href={site.url}>{site.name}</a>
      <p>{num1 + num2}</p>
    </div>
  );
}

export default App;
