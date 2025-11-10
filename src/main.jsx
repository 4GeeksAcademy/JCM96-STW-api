import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'  
import { RouterProvider } from "react-router-dom";  
import { router } from "./routes";  
import { StoreProvider } from './hooks/useGlobalReducer';  

const Main = () => {
    return (
        // Simplemente hemos quitado <React.StrictMode> de aquí
        <StoreProvider> 
            <RouterProvider router={router}>
            </RouterProvider>
        </StoreProvider>
    );
}

// Render the Main component into the root DOM element.
ReactDOM.createRoot(document.getElementById('root')).render(<Main />)