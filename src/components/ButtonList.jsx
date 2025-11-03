import React from 'react'
import Button from './Button'

const ButtonList = () => {
  const buttonlist1 = ["All", "Gaming" , "Sports", "Live", "Personalised", "AI","Live", "Personalised", "AI"];
  return (
    <div className='flex h-16'>
      {buttonlist1.map((content,index)=>(
          <Button key={index} name = {content} />
      ))
      }
      

    </div>
  )
}

export default ButtonList