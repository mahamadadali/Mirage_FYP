import React from 'react';
import { createRoot } from 'react-dom/client'; // Corrected import
import './index.css';
import App from './App';
import { store, persistor } from "./redux/store.js";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import 'flowbite/dist/flowbite.css';


const root = createRoot(document.getElementById('root')); // Create root using the correct method

root.render(
  <PersistGate persistor={persistor}>
    <Provider store={store}>
      <App />
    </Provider>
  </PersistGate>
);
