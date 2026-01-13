import { BrowserRouter , Routes , Route, Router} from "react-router-dom"
import  Dashboard from "./components/Dashboard.jsx"
import Landing  from "./components/Landing.jsx"

// this is using window.location.href it loads the load page and open route in different tab
// so when we click on any button it will reload for few miliseconds and open the route in another path
//basically when we click on one of the button it will put the url to urlbar(searchBar) and then do enter
// so new page can come
function App() {
  return( 
     <BrowserRouter>
          <Appbar/> {/* called the component that have all the logic of useNavigate  */} 
        <Routes>
                <Route path="/dashboard" element= {<Dashboard/>}/>
                <Route path="/landing" element= {<Landing/>}/>
        </Routes>
     </BrowserRouter>
  )
}

function Appbar(){
   return <div>
      <button onClick={ () => {
        window.location.href = "/dashboard"
      }}>
        Go To dashboard
      </button>
      
      <button onClick={ () => {
        window.location.href = "/landing"
      }}>
        Go To Landing page
      </button>
        </div>
}
export default App
