import { useState } from "react";
import {Home , Notifications , Messaging , MyNetworks , Jobs} from "./atom"
import {useRecoilValue ,  RecoilRoot } from "recoil"

function App() {
  return <RecoilRoot>
         <RendererComponent/>
         </RecoilRoot>
}

function RendererComponent(){
  // in below five lines we'll fetch the value of atom using the hook useRecoilValue()
  const networkCount = useRecoilValue(MyNetworks);
  const jobcount = useRecoilValue(Jobs)
  const MessageCount = useRecoilValue(Messaging)
  const NotificationCount = useRecoilValue(Notifications)
  const me = useRecoilValue(Home)

    return (
     <>
    <button> networks ({networkCount > 100 ? "99+" :networkCount})</button>
    <button>Jobs ({jobcount})</button>
    <button>Messages ({MessageCount}) </button>
    <button>Notifications ({NotificationCount})</button>
    <button>Me ({me})</button>
    </>
)
}

export default App
