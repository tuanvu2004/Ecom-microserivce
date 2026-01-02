"use client"

import { useAuth } from "@clerk/clerk-react";

const page = () => {
    const {signOut} = useAuth()
  return (
    <div className=''>
        <h1>You do not have an access!</h1>
        <button onClick={()=>signOut()}>Sign out</button>
    </div>
  );
};

export default page;