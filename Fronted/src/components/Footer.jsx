import React from 'react'
import logo from "../assets/logo.svg";
import {NavLink} from "react-router-dom"

const Footer = () => {
  return (
    <div className='  md:max-w-[1225px] md:ml-40'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mx-10 mt-28 text-sm'>
{/*-------- laft section------*/}
<div>
    <img className='mb-5 w-40' src={logo} alt="" />
    <p className='w-fullmd:w-2/3 text-neutral-100 leading-6'>Lorem Ipsum is simply dummy text of the printing and typesetting <br />industry. Lorem Ipsum has been the industry's standard dummy <br />text ever since the 1500s, when an unknown printer took a galley of <br /> type and scrambled it to make a type specimen book.</p>
</div>
{/*-------- center section------*/}
<div>
<p className='text-x text-neutral-100 font-medium mb-3 mt-3'>COMPANY</p>
<ul className='flex flex-col gap-2 text-gray-600'>
   
   <NavLink to="/" className={({isActive}) =>`${isActive ? "text-orange-700" : "text-gray-400"}`}>
    <li>Home</li>
    </NavLink>
    <NavLink to="/about" className={({isActive}) =>`${isActive ? "text-orange-700" : "text-gray-400"}`}>
    <li>About us</li>
    </NavLink>
    <li>Delivery</li>
    <li>Privacy policy</li>
</ul>
</div>
{/*-------- right section------*/}
<div>
<p className='text-xl text-neutral-100 font-medium mb-5 mt-3'>GET IN TOUCH</p>
<ul className='flex flex-col gap-2 text-neutral-100'>
<li>+0-000-000-000</li>
<li>greatstackdev@gmail.com</li>
</ul>
</div>
      </div>

      {/*-------copyright text---------*/}
      <div>
<hr />
<p className='py-5 text-sm text-center'>Copyright 2024 @ Greatstack.dev - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
