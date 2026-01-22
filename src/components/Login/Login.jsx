import React, { useState } from 'react'
import style from "./Login.module.css"
import { useForm } from 'react-hook-form'
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { UserData } from '../../Context/userData'



export default function Login() {
  let {Token, setToken} = useContext(UserData)
  const [isLoading, setisLoading] = useState(false);
  const [ErrMsg, setErrMsg] = useState(null);
  const navigate = useNavigate()



  let schema = z.object({
    email: z.email("!Invalid Email"),
    password: z.string("").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ , "Ex. Bahnasy@123"),
  })

  let form = useForm({
    defaultValues:{
      emali:"",
      password:""
    },
    resolver: zodResolver(schema)
  })


  let{register , handleSubmit , formState} = form
  //let {onChange, onBlur, name, ref} = register("");

  function Login(values){
    console.log(values)
    // start loading
    setisLoading(true)
    //call Api
    axios.post(`https://linked-posts.routemisr.com/users/signin` , values)
    .then((res)=>{
      if(res.data.message == "success"){
        console.log(res);
        localStorage.setItem("userToken", res.data.token);
        setToken(res.data.token)
        // End loading
        setisLoading(false)
        navigate("/")
      }
      
    })
    .catch((err)=>{
      // ERROR loading
      setisLoading(false)
      setErrMsg(err.response.data.error)
    })

  }


  
  return <>
  <h3 className='text-slate-900 max-w-md mx-auto my-3'>Login page...</h3>

<form onSubmit={handleSubmit(Login)} className="max-w-md mx-auto">
  {ErrMsg != null ?   <h5 className='bg-red-600 text-white text-center rounded-2xl p-1 my-4 capitalize'>{ErrMsg}</h5>: ""}

  {/* Email Input */}
  <div className="relative z-0 w-full mb-5 group">
      <input type="email" {...register("email")} name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
      <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Email</label>
      {formState.errors.email ? <p className='text-red-600'> {formState.errors.email.message} </p> :""}
  </div>

  {/* Password Input */}
  <div className="relative z-0 w-full mb-5 group">
      <input type="password" {...register("password")} name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
      <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password</label>
      {formState.errors.password ? <p className='text-red-600'> {formState.errors.password.message} </p> :""}
  </div>

  <button disabled = {isLoading} type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
    {isLoading == true ? <i className='fa fa-spin fa-spinner'></i>:"Submit" }
    </button>
</form>

  </>
}