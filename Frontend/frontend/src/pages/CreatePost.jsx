import axios from 'axios';
import React from 'react';
import {useNavigate} from 'react-router-dom';

function CreatePost() {
    const navigate=useNavigate();
    const handleSubmit= async(e)=>{
     e.preventDefault();
    

     const formData=new FormData(e.target);

     axios.post("http://localhost:3000/post",formData)
     .then((res)=>{
        console.log(res)
        navigate("/feed");
     })
     .catch((err)=>{
          console.log(err);
          alert("error in creating post")
     }) 
    }

  return (
    <div className='create'>
    <h1>Create Post</h1>
    <form onSubmit={handleSubmit}>
    <div>
    <label htmlFor="l">Image</label>
    <input type="file" name="image" accept="image" id="l" />
    </div>
    
    <div>
    <label htmlFor="t">Caption</label>
    <input type="text" name="caption" id="t" placeholder='enter caption' />
    </div>
    
    <button>Submit</button>
    </form>
    </div>
  )
}

export default CreatePost
