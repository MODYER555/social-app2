import React, { useState } from 'react'
import style from "./Register.module.css"
import { useForm } from 'react-hook-form'
import z from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



export default function Register() {
  const [isLoading, setisLoading] = useState(false);
  const [ErrMsg, setErrMsg] = useState(null);
  const navigate = useNavigate()


  let schema = z.object({
    name: z.string().min(1, "!at least 1 char").max(15,"!Max chars is 15"),
    email: z.email("!Invalid Email"),
    password: z.string("").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/ , "Ex. Bahnasy@123"),
    rePassword: z.string(""),
    dateOfBirth: z.string("").regex(/^\d{4}-\d{2}-\d{2}$/  , "!Invalid Date").refine((date)=>{
      const userDate = new Date(date); //UserDate
      const todayDate = new Date(); //TodayDate
      todayDate.setHours(0,0,0,0);
      return userDate < todayDate
    }, "!Invalid Date" ),
    gender: z.enum(["male" ,"female"] , "!Gender Requierd")
  }).refine((object)=>{
        return object.password == object.rePassword
  }, {
    error : "pass & RePass are not matched",
    path:["rePassword"]
  })

  let form = useForm({
    defaultValues:{
      name:"",
      emali:"",
      password:"",
      rePassword:"",
      dateOfBirth:"",
      gender:""
    },
    resolver: zodResolver(schema)
  })


  let{register , handleSubmit , formState} = form
  //let {onChange, onBlur, name, ref} = register("");

  function Register(values){
    console.log(values)
    // start loading
    setisLoading(true)
    //call Api
    axios.post(`https://linked-posts.routemisr.com/users/signup` , values)
    .then((res)=>{
      if(res.data.message == "success"){
        // start loading
        setisLoading(false)
        navigate("/login")
      }
      
    })
    .catch((err)=>{
      // End loading
      setisLoading(false)
      setErrMsg(err.response.data.error)
    })

  }




  return <>
    <h3 className='text-slate-900 max-w-md mx-auto my-3'>Register page...</h3>

<form onSubmit={handleSubmit(Register)} className="max-w-md mx-auto">

  {ErrMsg != null ?   <h5 className='bg-red-600 text-white text-center rounded-2xl p-1 my-4 capitalize'>{ErrMsg}</h5>: ""}


  {/* Name Input */}
  <div className="relative z-0 w-full mb-5 group">
      <input type="text" {...register("name")} name="name" id="name" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
      <label htmlFor="name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Name</label>
      {formState.errors.name ? <p className='text-red-600'> {formState.errors.name.message} </p> :""}
  </div>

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

  {/* RePassword Input */}
  <div className="relative z-0 w-full mb-5 group">
      <input type="password" {...register("rePassword")} name="rePassword" id="rePassword" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
      <label htmlFor="rePassword" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your RePassword</label>
      {formState.errors.rePassword ? <p className='text-red-600'> {formState.errors.rePassword.message} </p> :""}
  </div>
  
  {/* dateOfBirth Input */}
  <div className="relative z-0 w-full mb-5 group">
      <input type="date" {...register("dateOfBirth")} name="dateOfBirth" id="dateOfBirth" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
      <label htmlFor="dateOfBirth" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Choose Date</label>
      {formState.errors.dateOfBirth ? <p className='text-red-600'> {formState.errors.dateOfBirth.message} </p> :""}
  </div>


    {/*Gender Input*/}
  <div className='flex gap-8'>
    {/* Male Input */}
  <div className="flex items-center mb-4">
    <input id="male" {...register("gender")} type="radio" name="gender" value="male" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"/>
    <label htmlFor="male" className="select-none ms-2 text-sm font-medium text-heading">
      Male
    </label>
  </div>

  {/* Female Input */}
  <div className="flex items-center mb-4">
    <input id="female" {...register("gender")} type="radio" name="gender" value="female" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"/>
    <label htmlFor="female" className="select-none ms-2 text-sm font-medium text-heading">
      Female
    </label>
  </div>
  {formState.errors.gender ? <p className='text-red-600'> {formState.errors.gender.message} </p> :""}
  </div>

  <button disabled = {isLoading} type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
    {isLoading == true ? <i className='fa fa-spin fa-spinner'></i>:"Submit" }
    </button>
</form>

  </>
}
