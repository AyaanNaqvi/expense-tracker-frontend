import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { AddGroup } from './AddGroup'
import './App.css'
import Modal from "react-modal";
import { deletegroup, getGroups } from './api/groupsapi'
import Userlist from './userlist'
import { debtapi } from './api/debtapi'
import { getUser, userapi } from './api/userapi'
import { getusers } from './api/groupmemeberapi'







export function Home({setgroupId,userId,users,setusers}) {
    const [text,settext]= useState("")
    const [groups,setgroups]= useState([])
    const [debts,setdebts]=useState({})
  const navigate= useNavigate();
 
  

  
    useEffect(()=>{
    async function fetchlist(){
      // reload users too, so members created on the Add Group screen
      // have names here without a page refresh
      const [updatedlist, userlist] = await Promise.all([getGroups(), getUser()]);
      setgroups(updatedlist)
      setusers(userlist)
    }
    fetchlist();
  },[])

useEffect(()=>{
    async function fetchdebt(){
      if (!users.length) return;
      const debtmap= await debtapi()
      setdebts(debtmap);
    }

fetchdebt();
  },[groups,users]
)

 function findusername(userId,users){
  const user=  users.find((u)=>u.id==userId)
   return user? user.username: "no username"
}

return (


<div className='screen'>

<div className='topbar'>
  <h1>Expense Tracker</h1>
  <button onClick={()=>navigate("/add")}>
    + Add group
  </button>
</div>

<div className='columns'>
<div className='card'>
<h2>Groups</h2>
{groups.length === 0 && <p className='empty'>No groups yet.</p>}
<ul className='list'>
{groups.map((gp)=>(

 <li key={gp.Id}>
  <span>{gp.name}</span>
  <span className='row-actions'>
<button
className='buttons'
onClick={()=>{
  setgroupId(gp.Id)
  navigate("/members")
}
}>
Members
</button>
<button
className='buttons danger'
title='Settle & remove group'
onClick={async () => {
  await deletegroup(gp.Id);
  setgroups(prev => prev.filter(g => g.Id !== gp.Id));
}}
>
  ✔
</button>
  </span>
</li>
))}
</ul>
 </div>


<div className='card'>
<h2>Balances</h2>
{Object.keys(debts).length === 0 && <p className='empty'>Everyone is settled up.</p>}
<ul className='list'>

{users.length == 0? null :
Object.entries(debts).map(
  ([key,amount])=>{
    const [firstvalue,secondvalue]=key.split("-") //first->second is +
    const paidby= amount>0? secondvalue: firstvalue;
    const paidbyusername=findusername(paidby,users);
    const owedby= amount>0? firstvalue: secondvalue;
    const owedbyusername= findusername(owedby,users)
    const finalamount= Math.abs( Math.round(amount))
    return (
    <li key={key}>
<span>{owedbyusername} owes {paidbyusername}</span>
<span className='amount'>{finalamount}</span>
    </li>
    )
  }
)



}
</ul>
</div>
</div>

    </div>

)
}


export default function App() {

  const [groupId, setgroupId] = useState("");
  const [userId, setuserId] = useState("");
  const [expenseId,setexpenseId]=useState("")
  const [debtId,setdebtId]=useState("")
  const [users,setusers]=useState([])
  useEffect(()=>{
    async function getuserlist(){
    const userlist= await getUser();
    setusers(userlist);
  }getuserlist()},[])
  return (
    <BrowserRouter>
      <Routes>
        <Route
  path="/"
  element={<Home 
  setgroupId={setgroupId}
  userId={userId} 
  setuserId={setuserId}
  users={users}
  setusers={setusers}
  />
  }
/>

        <Route
        path='/members'
element={<Userlist
groupId={groupId}
userId={userId}
expenseId={expenseId}
/>}
>
        </Route>
        <Route
          path="/add"
          element={
            <AddGroup
              groupId={groupId}
              userId={userId}
              setgroupId={setgroupId}
              setuserId={setuserId}
              expenseId={expenseId}
              setexpenseId={setexpenseId}
              debtId={debtId}
              setdebtId={setdebtId}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}


