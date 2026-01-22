import React, { useContext, useEffect } from 'react'
import style from "./Home.module.css"
import { CounterContext } from '../../Context/CounterData' 
import { PostContext } from '../../Context/PostContext'


export default function Home() {
let {getAllPosts} = useContext(PostContext)

useEffect(() => {
  getAllPosts();
}, []);

  return (
    <>
      <h1>Home page</h1>
    </>
  )
}
