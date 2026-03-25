import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import router from './routes';
import { RouterProvider } from "react-router-dom";
import UserProvider from './providers/UserProvider'
import AgeProvider from './providers/AgeProvider';
import Footer from './components/Footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <UserProvider>

      <AgeProvider>

        {/* O RouterProvider fica por dentro de tudo para que as 
            páginas das rotas tenham acesso aos dados */}
        <RouterProvider router={router} />

        <Footer text={"@2026 IFPR - Paranagua"}/>

      </AgeProvider>

    </UserProvider>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
