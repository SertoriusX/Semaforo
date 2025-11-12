import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import Semaforo from './pages/Semaforo.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';




const router=createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<App />}>
    <Route path='/' element={<Semaforo />}/>
    <Route path='*' element={<h1 className='text-center mt-5'>404 This page not found</h1>}/>


  </Route>
))
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
