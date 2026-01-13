import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Count count = {count} setCount={ setCount }></Count>
    </>
  )
}

function Count({count , setCount}){
return <div>
  {count}
<Buttons count={count} setCount = {setCount}></Buttons> {/* // button is the child of Count component and child component is a child of App Component . for setting count to increase or decrease in button we need to take the props from it's parent that is Count component , Count component even don't need of SetCount parameter but for only it's child (Buttons) needs. so we passing setCount too to Count Component.
it is called prop drilling

if there are 10 component that are inside each other like parent 10 has child no. 9 -> has child no. 8 -> has child no. 7 etc.
and if child no. 3 needs a state we are passing the state from component no 10
it is prop drilling
IT IS BAD
not because there are happening so much re-rendering all children are each a parent
it is bad just because it is not looking good ki if child no. 2 needs a state and we are passing it from it's top most component that is parent of all those 10 components*/}
</div>
}

function Buttons({count , setCount}){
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
