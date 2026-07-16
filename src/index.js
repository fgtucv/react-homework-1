import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ColorList } from "./components/colorsList/buildColorsLIst";
import { colorsArray } from "./data/colors";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <ColorList colors={colorsArray}/>
  </React.StrictMode>
);