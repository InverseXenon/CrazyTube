import React from 'react'

const VideoCard = ({info}) => {
  const {snippet, statistics} = info;
  const {channelTitle, title, thumbnails} = snippet;
  return (
    <>
        <div className='p-2 m-2 w-[280px] shadow-md'>
              <img className='h-52 w-80 rounded-2xl' src={thumbnails?.medium?.url} alt="" />
              <ul>
                <li className='py-2 font-bold'>{title}</li>
                <li>{channelTitle}</li>
                <li className='text-sm'>{statistics.viewCount} Views</li>
              </ul>
        </div>
    </>
    
  )
}

export const AdVideoCard = ({ info }) =>{
  return(
    <div className='m-1 p-1 border border-red-900'>
      <VideoCard info={info}/>
    </div>
  )
}

export default VideoCard