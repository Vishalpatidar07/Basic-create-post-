import React ,{useState,useEffect} from 'react'
import axios from 'axios'

function ShowPost() {
  const [post ,setpost]=useState([
    {
      _id:"1",
      image:"https://images.unsplash.com/photo-1775739778612-c26bbad1b37b?q=80&w=434&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      caption:"hello bahi"
    
    }
  ])

  useEffect(()=>{
    axios.get("http://localhost:3000/feed")
    .then((res)=>{
         setpost(res.data.post);
    })
  },[])


  return (
   <section className='feedd'>       
    {
      post.length>0?(
        post.map((po)=>{
     //agar bracket ki jagha paranthesis use karo to return nahi likhna padta vo imlicity kud se ho
     //jata he nahi bracket me likho

            return <div key={po._id} className='photo'>

            <img src={po.image} alt="heloooo" />
            <p>{po.caption}</p>
          
           </div>
        })
      ):(
        <h1>No post available</h1>
      )
    }
               
   </section>
  )
}

export default ShowPost
