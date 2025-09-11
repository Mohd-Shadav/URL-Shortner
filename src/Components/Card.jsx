import React, { useEffect, useState } from 'react'
import styles from './Card.module.css'
import axios from 'axios';

function Card() {

  const [URL,setURL] = useState("");
  const [shortenedURL,setShortenedURL] = useState("");
  let id = 10000;

  const handleURLChange = (e) => {
    
    setURL(e.target.value);
  }

  const handleSubmit =async (e) => {
    e.preventDefault();
    

    const res = await axios.post('http://localhost:3000/shorten',URL,{
      headers:{
        'Content-Type':'text/plain'
      }
    })

    setShortenedURL(res.data)


  }

  const getData = async ()=>{
    let res = await axios.get(`http://localhost:3000/${id}`)

    console.log(res)
  }

  useEffect(()=>{


    getData()


  },[])


  return (
    <div className={`${styles['card-main-div']} w-[500px] h-56 bg-white rounded-lg shadow-md p-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl  shadow-lg`}>
      
      <h1 className='text-center text-white drop-shadow-lg font-extrabold text-3xl'>URL Shortner</h1>

      <div className="flex mt-5">

       <form action="" onSubmit={handleSubmit} className='flex justify-center items-center w-full gap-2'>
         <input type="text" name="url" placeholder='Paste Your URL here' className='p-3 flex-1 bg-white rounded-md focus:outline-none' onChange={handleURLChange} value={URL}/>
         <button className='bg-blue-500 p-3 rounded-md text-white cursor-pointer active:scale-90' type='submit' >Generate</button>
       </form>

    

      </div>

         <div className="">
            <h1 className='text-grey text-center mt-5'>Your Shortened URL will appear here</h1>

            {shortenedURL.length>0 && 
            
           <a href={URL} target='_blank'>
             <h4 className='text-center text-rose-600 text-xl cursor-pointer mt-3'>{shortenedURL}</h4>
           </a>

            }
       </div>
    </div>
  )
}

export default Card