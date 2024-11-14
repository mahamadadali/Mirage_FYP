import { Button, Navbar, TextInput } from 'flowbite-react'
import React from 'react'
import { Link, useLocation} from 'react-router-dom'
import{ AiOutlineSearch } from 'react-icons/ai'
import { FaMoon } from 'react-icons/fa'


const Header = () => {


    const path = useLocation().pathname;

  return (
    <div  >
    <Navbar className="border-b-2 p-3 flex items-center justify-between"
style={{ backgroundColor: '#9D8189' }}>
        <Link
            to="/"
            className="self-center whitespace-nowrap text-sm sm:text-xl font-semibold dark:text-white"
            
        >
            <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
                MIRAGE
            </span>
        </Link>


         <div className="flex gap-4 md:order-2">
            <Button className="w-12 h-10 hidden sm:inline" 
            color="gray" 
            pill
            >
                <FaMoon />
            </Button>
            
         <Link to="/log-in">

         <Button className="text-[#F4ACB7] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:bg-[#F4ACB7] hover:text-white transition duration-300">

          Log In

        </Button>
        </Link>
        </div>

        <Navbar.Collapse >
            <Navbar.Link active = {path == "/"} as={"div"}>
                <Link to="/">Home</Link>
            </Navbar.Link>

            <Navbar.Link>
                <Link to="/about"> About</Link>
            </Navbar.Link>
        </Navbar.Collapse>

       </Navbar>
        </div>
        
  )
  
}

export default Header