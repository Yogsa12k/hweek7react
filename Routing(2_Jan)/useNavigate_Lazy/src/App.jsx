import { BrowserRouter , Routes , Route, useNavigate, Router} from "react-router-dom"
import React, { Suspense } from 'react'
// import { Dashboard } from "./components/Dashboard.jsx"
// import { Landing } from "./components/Landing.jsx"
 const Landing = React.lazy(()=> import("./components/Landing"))
 const Dashboard = React.lazy(() => import("./components/Dashboard"))

function App() {
  // const navi = useNavigate(); // we can't invoke useNavigate here , useNavigate must be invoke inside the <BrowserRoute> Component
  return( 
     <BrowserRouter>
          <Appbar/> {/* called the component that have all the logic of useNavigate()  */} 
          <Suspense fallback ={<h1>any text</h1>}>
        <Routes>
               {/*// this route is an type of asynchronous because it is come later on webpage like after user click on a button or it comes when user wants, so we wrap this in a suspense api
              like this
              <Suspense>
              <Route path="/dashboard" element= {<Dashboard/>}/>
              </Suspense>
              for not took error
              */}
              <Route path="/dashboard" element= {<Dashboard/>}/>
              <Route path="/landing" element= {<Landing/>}/>
        </Routes>
              </Suspense>
     </BrowserRouter>
  )
}

function Appbar(){
  const navi = useNavigate(); // invoking here is right we'll call this component Appbar inside the <browserRoute>
   return <div>
      <button onClick={ () => {
        navi("/dashboard")
      }}>
        Go To dashboard
      </button>
      
      <button onClick={ () => {
        navi("/landing")
      }}>
        Go To Landing page
      </button>
        </div>
}
export default App
