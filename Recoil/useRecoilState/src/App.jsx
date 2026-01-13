import { useMemo } from "react";
import {Home , Notifications , Messaging , MyNetworks , Jobs} from "./atom"
import {useRecoilState,  RecoilRoot } from "recoil"

function App() {
  return <RecoilRoot>
         <RendererComponent/>
         </RecoilRoot>
}

function RendererComponent(){
  // in below five lines we'll fetch the value of atom using the hook useRecoilValue()

  const [networkCount , setNetworkCount] = useRecoilState(MyNetworks);
  const [jobcount , setjobcount] = useRecoilState(Jobs);
  const [MessageCount , setMessageCount] = useRecoilState(Messaging);
  const [NotificationCount , setNotifications] = useRecoilState(Notifications);
  const [me , setMe] = useRecoilState(Home)

  const TotalOfAll = useMemo( () => {
    return networkCount + jobcount + MessageCount + NotificationCount + me
  } , [networkCount , jobcount ,MessageCount ,NotificationCount , me])
    return (
     <>
    <button onClick={() => setNetworkCount((net) => net + 1) }> networks ({networkCount > 100 ? "99+" :networkCount})</button>
    <button onClick={() => setjobcount((jobs) => jobs + 1)}>Jobs ({jobcount})</button>
    <button onClick={() => setMessageCount((msg) => msg + 1) }>Messages ({MessageCount}) </button>
    <button  onClick={() => setNotifications((noti) => noti + 1) }>Notifications ({NotificationCount})</button>
    <button onClick={() => setMe((me) => me + 1) }>Me ({me})</button>
    <h2>Total ({TotalOfAll})</h2>
    </>
)
}

export default App
