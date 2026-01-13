import {atom, selector} from "recoil";

export const Home = atom({
    key : "home",
    default : 0
})
export const MyNetworks = atom({
    key : "MyNetworks",
    default : 102
})  
export const Jobs = atom({
    key : "jobs",
    default : 0
})
export const Messaging = atom({
    key : "messaging",
    default : 0
})
export const Notifications = atom({
    key : "notifications",
    default : 12
})
export const totalnotifications = selector({
    key : "totalnotifications", 
    get : ({get})=> {
        const valueofnetwork = get(MyNetworks);
        const  valueofjobs= get(Jobs);
        const valueofmess = get(Messaging);
        const valueofNoti = get(Notifications);
        return valueofnetwork + valueofjobs + valueofmess + valueofNoti;
    }
})
