// import React from 'react'
import React, { useState } from 'react'
import { AiOutlineHome } from 'react-icons/ai'
import { FaRegHeart, FaStar, FaUser } from 'react-icons/fa'
import { FcAbout } from 'react-icons/fc'
import { GiHamburgerMenu } from 'react-icons/gi'
import { IoCartOutline, IoCloseCircleOutline } from 'react-icons/io5'
import { PiShoppingCartBold } from 'react-icons/pi'
import { RiContactsBook3Line } from 'react-icons/ri'
import { Link, NavLink, Outlet } from 'react-router'

function Header() {

  // const [menu, setMenu] = useState(false);

  const handleShowMenu = () => {
        setMenu(true);
    }
    const handleHideMenu = () => {
        setMenu(false);
    }
  return (
    <>
        <div className="sticky top-0 z-50">
                <div className="bg-neutral-300 max-w-8xl mx-auto flex justify-between items-center px-5 py-4 ">
                    <div className="logo  flex items-center gap-3">
                        <GiHamburgerMenu
                            className="text-2xl md:hidden hover:text-blue-400 hover:cursor-pointer transition-all"
                            onClick={handleShowMenu} />
                        <Link to="/" className="text-2xl font-semibold hover:text-blue-500 hover:underline">
                            CMC
                        </Link>
                    </div>

                    {/* Destop Nav bar */}
                    <div className="nav-bar hidden  md:block">
                        <nav className="flex gap-5 ">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive ? "text-red-500 underline" : "text-black hover:text-blue-500 hover:underline"
                                }>
                                Home
                            </NavLink>
                            <NavLink 
                                to="/product" 
                                className={({ isActive }) =>
                                isActive ? "text-red-500 underline" : "text-black hover:text-blue-500 hover:underline"
                                }> 
                                Motor-Rental
                            </NavLink>
                            <NavLink to="/about" className={({ isActive }) =>
                                isActive ? "text-red-500 underline" : "text-black hover:text-blue-500 hover:underline"
                                }> 
                                About 
                                </NavLink>
                            <NavLink 
                                to="/contact" 
                                className={({ isActive }) =>
                                isActive ? "text-red-500 underline" : "text-black hover:text-blue-500 hover:underline"
                                }> 
                                contact   
                            </NavLink>
                        </nav>
                    </div>
                    
                    <div className="icon flex items-center gap-4">
                        {/* <FaRegHeart className="text-xl hover:text-red-500 hover:underline" /> */}
                        <FaUser className="text-xl hover:text-red-500 hover:underline" />
                        <IoCartOutline className="text-xl hover:text-red-500 hover:underline" />
                    </div>
                    </div>
                    
                </div>
                <Outlet/>
    
  </>
  )
}

export default Header