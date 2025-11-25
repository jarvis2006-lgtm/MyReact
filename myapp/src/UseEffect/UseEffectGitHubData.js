import React, { useEffect } from "react";
import { useState } from "react";

export const UseEffectGitHubData = () => {
    var {result,setresult}=useState([]);

    useEffect(()=>{loadUserData();})

    var loadUserData=async()=>{
        var response=await fetch("https://api.github.com/users");
        var data=await response.json();
        setresult(data)
    }
  return <div>
    <table>
        <thead>
            <tr>
                <th>User Id</th>
                <th>User Name</th>
                <th>User Image</th>
                <th>User Profile</th>
            </tr>
        </thead>
        <tbody>
            {results.map((user)=>(
                
            ))}
        </tbody>
    </table>
  </div>;
};

export default UseEffectGitHubData;
