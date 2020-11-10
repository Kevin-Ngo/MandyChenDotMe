import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import Home from './views/Home';
import Work from './views/Work';

import './assets/css/main.scss';
import './assets/css/global/tailwind.css';
import 'animate.css'

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
