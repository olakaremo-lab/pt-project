import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { StrictMode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import CustomerList from './components/CustomerList.tsx'
import TrainingList from './components/TrainingList.tsx'

const router=createBrowserRouter([
  {
    path:"/",
    element: <App/>,
    children:[
      {
        element: <CustomerList/>,
        index:true
      },

      {
        path:"traininglist",
        element:<TrainingList/>
      }
      ]
    }
  ])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
