import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import StoreContextProvider from './context/storeContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StoreContextProvider>
       <App />
  </StoreContextProvider>
  </BrowserRouter>
  )

  
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css'
// import App from './App.jsx'

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
// <App/>
//   </React.StrictMode>
// );

