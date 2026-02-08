import React from 'react'
import { useLoaderData } from 'react-router-dom';

function Github(){
 
    const data=useLoaderData();
    return(
        <div className='bg-gray-500 text-center text-white text-3xl p-4 m-4'>
     Github Followers:{data.followers}
     <img className='w-52 py-5 px-3 h-full' src={data.avatar_url} alt="git image" />
        </div>
    )
}
export default Github;

export const githubInfoLoader=async()=>{
   const response= await fetch('https://api.github.com/users/Vishal-1090')
    return response.json();
}