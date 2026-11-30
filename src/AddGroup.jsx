import React, { useEffect, useState } from "react";
import "./App.css";
import Modal from "react-modal";
import { useNavigate, Link } from 'react-router-dom'
import { groupapi } from "./api/groupsapi";
import { userapi } from "./api/userapi";
import { getusers, groupmembersapi } from "./api/groupmemeberapi";
import { expenseApi } from "./api/expenseapi";
import './addgroup.css'



export function AddGroup({groupId,userId,expenseId,setuserId,setexpenseId,setgroupId,debtId,setdebtId}){

    const [addtext,setaddtext]= useState("")
    const [modalvisible,setmodalvisible]=useState(false)
    const [memberstext,adddedmemberstext]=useState("")
    const [expenseamount,setexpenseamount]=useState("")
    const [addemail,setaddemail]=useState("")
    const [users, setUsers] = useState([]);
    const [expensemodalvisible,setexpensemodalvisible]=useState(false)


    const navigate= useNavigate();
    // Load members only for the group just created on this screen (the
    // members dialog is open). Otherwise groupId may still point at an
    // old or deleted group from the home screen.
    useEffect(()=>{
async function getlist(){
     if (!groupId || !modalvisible) return;
     try {
        const data= await getusers(groupId)
        setUsers(data);
     } catch (err) {
        console.error(err);
        setUsers([]);
     }
}
getlist();
    },[groupId, modalvisible])
    return (
        <div className="screen addscreen">
            <Link className="back" to="/">← Back to groups</Link>
            <div className="card">
    <h2>
        Add Group
    </h2>
    <div className="form-row">
    <input
    placeholder="Group name"
    value={addtext}
    onChange={(e)=>setaddtext(e.target.value)}
    ></input>


    <button
onClick={async()=>{
    if (!addtext.trim()) return;
    const group= await groupapi({name:addtext.trim()})

    setgroupId(group.Id)
    console.log("group",group)
    setmodalvisible(true)

setexpenseamount("")}}  

>Create</button>
</div>
<div>
  <Modal className='modal'
  overlayClassName='modal-overlay'
  isOpen={modalvisible}
    closeTimeoutMS={200}
  onRequestClose={()=>{setmodalvisible(false)

  }}>
    <h2>
        Add members to {addtext}
    </h2>

<div className="form-row">
<input
placeholder="Name"
value={memberstext}
onChange={(e)=>adddedmemberstext(e.target.value)
    
}

></input>
<input
placeholder="Email"
value={addemail}
onChange={(e)=>setaddemail(e.target.value)
    
}

></input>
   
    <button
    onClick={async ()=>{
   
        if(!memberstext.trim()||!addemail.trim()) return 
const user= await userapi({
   username :memberstext.trim(),
    email: addemail.trim()
});
console.log("response",user)

await groupmembersapi(user.id,groupId);
const updated= await getusers(groupId);
setUsers(updated);
setuserId(user.id);
     adddedmemberstext("")
        setaddemail("")


        }
        
    }>
        Add

     </button>
</div>

<ul className="list">
    {users.map((member)=>{
return( <li key={member.id}>{member.user.username} </li>
)

})}
</ul>
<div className="modal-footer">
<button
onClick={
    ()=>{
        setexpensemodalvisible(true)
        setmodalvisible(false)

    }
}>
Create group
</button>
</div>
  </Modal>
</div>


<Modal
  className='modal'
  overlayClassName='modal-overlay'
  isOpen={expensemodalvisible}
  onRequestClose={()=>{setexpensemodalvisible(false)}}
>
<h2>Add an expense</h2>
<div className="form-row">
<input
placeholder="Amount"
value={expenseamount}
onChange={(e)=>setexpenseamount(e.target.value)}
>
</input>
<button
onClick={async ()=>{
    if (!users.length) {
        alert("Add at least one member before adding an expense.");
        return;
    }
    try {
        const expense= await expenseApi(groupId,users[0].user.id,expenseamount)
        setexpenseId(expense.id)
        console.log("expense id:",expense.id,"expense amount:",expenseamount)
        setexpensemodalvisible(false)
        navigate("/")
    } catch (err) {
        console.error(err);
        alert("Couldn't save the expense. The group may have been deleted, or the amount isn't a number.");
    }
}}>
Done

</button>
</div>

  </Modal>
  
    </div>

    </div>



    );
}