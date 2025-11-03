import React from 'react'

const Comment = ({data}) => {
    const {name, text , replies} = data;
  return (
    <div className='flex my-2'>
        <img className='h-7 m-1' src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" alt="user" />
        <div >
            <p className=' font-bold text-lg bg-gray-200 rounded-3xl p-1'>{name}</p>
            <p>{text}</p>
        </div>
    </div>
  )
}

export default Comment