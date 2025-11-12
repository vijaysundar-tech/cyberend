import React, { useEffect, useState } from 'react'

export default function ShowPosts() {
    let [userPosts,setUserPosts] = useState([]);
    let [error,setError] = useState(null);
    let [loading,setLoading] = useState(true);
    useEffect(()=>
    {
        let fetchData = async() =>{
            try{
                let data = await getPosts();
                setUserPosts(data);
            }catch(err)
            {
                setError("Failed to get the data",err);
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    })
    return (
        <div>
            <h1>Posts Date</h1>
        </div>
    )
}
