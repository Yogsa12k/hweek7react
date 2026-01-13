import { useContext, useState } from 'react'
import { CountContext } from './Contextapi'
function App() {
  const [count, setCount] = useState(0)
  // wrap anyone that wants to use
  return (
    <> 
    <CountContext.Provider value={count}> {/* sent count state variable direct to RenderCount and Buttons Components */}
      <Count setCount={setCount}></Count>{/* we wraped */}
    </CountContext.Provider>
    </>
  )
}

function Count({setCount}){{/* istead of sending count state variable to this Count Component , we have send directly to specific children */}
return <div>
  <RenderCount></RenderCount>
  <Buttons setCount = {setCount}></Buttons>
</div>
}


function RenderCount(){
  const count = useContext(CountContext)
  return <div>
    {count}
  </div>
}

function Buttons({setCount}){
  const  count = useContext(CountContext);
  return <div>
    <button onClick={() => {
      setCount(count + 1)
    }}>Increase</button>

    <button onClick={() => {
      setCount(count - 1)
    }}>Decrease</button>
  </div>
}

export default App
