import { RouterProvider } from 'react-router'
import { router } from "./App.routes"


function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
