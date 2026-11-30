import React, { useEffect, useState } from "react";
import { getusers } from "./api/groupmemeberapi";
import { groupapi } from "./api/groupsapi";
import { Link } from "react-router-dom";
import "./App.css";
import "./userlist.css";

export default function Userlist({groupId,expenseId}){
    // Group members are kept locally so they don't overwrite the app-wide
    // user list (used by the home page to resolve names in Balances).
    const [users,setusers]=useState([])

    useEffect( ()=>{
        if(!groupId) return;
        async function fetchusers(){
        try {
            const userslist=  await getusers(groupId);
            setusers(userslist);
        } catch (err) {
            // group may have been deleted; show the empty state instead of crashing
            console.error(err);
            setusers([]);
        }
        }
        fetchusers(groupId);

    },[groupId])



return (
  <div className="screen userlist">
    <Link className="back" to="/">← Back to groups</Link>
    <div className="card">
      <h2>Members</h2>
      {(!Array.isArray(users) || users.length === 0) && <p className="empty">No members yet.</p>}
      <ul className="list">
    {Array.isArray(users) && users.map((u) => {

      return (
<li key={u.id}>
           {u.user?.username ?? u.username}
        </li>
      );
    })}
  </ul>
    </div>
 </div>

);

}


    