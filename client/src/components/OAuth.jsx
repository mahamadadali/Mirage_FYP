import { Button } from 'flowbite-react'
import React from 'react'
import { AiFillGoogleCircle } from 'react-icons/ai'

const handleGoogleClick = () => {
    
};

const OAuth = () => {
  return (
    <Button type= "button" style = {{color : "black"}} gradientDuoTone="pinkToOrange" outline  onClick={handleGoogleClick}>
       <AiFillGoogleCircle  className="w-5 h-5 mr-3"/>
        Continue with Google
    </Button>
  )
}

export default OAuth