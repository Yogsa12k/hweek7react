import { useState } from "react";
import {Home , Notifications , Messaging , MyNetworks , Jobs} from "./atoms"
import {useRecoilValue ,  RecoilRoot, useRecoilState } from "recoil"

function App() {
  return <RecoilRoot>
         <RendererComponent/>
         </RecoilRoot>
}

function RendererComponent(){
  // const [networkCount , setnet] = useState(104);    // this whole
  // const [jobcount , sett] = useState(1);            // thing
  // const [MessageCount , setet] = useState(0);       // we can do with useState
  // const [NotificationCount , stnet] = useState(8); 
  // const [HomeCount , stnt] = useState(1);

  const networkCount = useRecoilValue(MyNetworks);
  const jobcount = useRecoilValue(Jobs)
  const MessageCount = useRecoilValue(Messaging)
  const [NotificationSetter , setNotificationSetter] = useRecoilState(Notifications) // used useRecoilState
  // const NotificationCount = useRecoilValue(Notifications) // instead of useRecoilValue

  const me = useRecoilValue(Home)
    return (
     <>
    <button> networks ({networkCount > 100 ? "99+" :networkCount})</button>
    <button>Jobs ({jobcount})</button>
    <button>Messages ({MessageCount}) </button>
    <button>Notifications ({NotificationSetter})</button>
    <button onClick={()=> setNotificationSetter((c) => c+1)}>Me ({me})</button>
    </>
)
}

export default App
