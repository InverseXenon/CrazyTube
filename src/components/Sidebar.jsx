import React from 'react'
import MenuItems from './MenuItems'
import { useSelector } from 'react-redux'
import store from '../utils/store'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  const isMenuOpen = useSelector(store => store.app.isMenuOpen);

  if(!isMenuOpen){
    return null;
  }
  return (
    <>
        <div>
          <div className='py-1 my-1 border-b border-black w-52' >
            <ul>
                <li className='flex'> <img className='h-7 m-1' src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3YxMTgxLXR1LWVsZW1lbnQtMjUwLXAtbTN3cXR3dTEucG5n.png" alt="" />
                <p className='p-1 relative '> <Link to="/">Home</Link>  </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjg4cA3TSEO7WhL1OzHO_IQtx9PkRkT5eTkw&s" alt="" />
                <p className='p-1 relative '> Shorts </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3YxMTgxLXR1LWVsZW1lbnQtMjUwLXAtbTN3cXR3dTEucG5n.png" alt="" />
                <p className='p-1 relative '> Subscriptions </p></li>
            </ul>
        </div>
        <div className='py-1 my-1  border-b border-black w-52' >
            <ul>
                <li className='flex'> <img className='h-7 m-1' src="https://cdn-icons-png.flaticon.com/512/8373/8373545.png" alt="" />
                <p className='p-1 relative '> History </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://static.vecteezy.com/system/resources/previews/026/221/294/non_2x/playlist-icon-symbol-design-illustration-vector.jpg" alt="" />
                <p className='p-1 relative '> Playlists </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://media.istockphoto.com/id/1634118669/vector/video-multimedia-icon-in-flat-black-line-style-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=0njAK3orfNj6eW4MVeQo7JJ6UVp_p2Dm7eLpHh3svE4=" alt="" />
                <p className='p-1 relative '> Your Videos </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://cdn-icons-png.flaticon.com/512/10068/10068060.png" alt="" />
                <p className='p-1 relative '> Watch Later </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF6kkzlgLqfOkZ2CXQajBcgyY8Uk-BNwGPjQ&s" alt="" />
                <p className='p-1 relative '> Liked Videos </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4EfOgXvIgfnUrjl-BfAEV_iR9_rqH1JFa-Q&s" alt="" />
                <p className='p-1 relative '> Downloads </p></li>
            </ul>
        </div>
        <div className='py-1 my-1  border-b border-black w-52' >
            <ul>
                <li className='flex'> <img className='h-7 m-1' src="https://cdn-icons-png.flaticon.com/512/8373/8373545.png" alt="" />
                <p className='p-1 relative '> History </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://static.vecteezy.com/system/resources/previews/026/221/294/non_2x/playlist-icon-symbol-design-illustration-vector.jpg" alt="" />
                <p className='p-1 relative '> Playlists </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://media.istockphoto.com/id/1634118669/vector/video-multimedia-icon-in-flat-black-line-style-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=0njAK3orfNj6eW4MVeQo7JJ6UVp_p2Dm7eLpHh3svE4=" alt="" />
                <p className='p-1 relative '> Your Videos </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://cdn-icons-png.flaticon.com/512/10068/10068060.png" alt="" />
                <p className='p-1 relative '> Watch Later </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF6kkzlgLqfOkZ2CXQajBcgyY8Uk-BNwGPjQ&s" alt="" />
                <p className='p-1 relative '> Liked Videos </p></li>
                <li className='flex'> <img className='h-7 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4EfOgXvIgfnUrjl-BfAEV_iR9_rqH1JFa-Q&s" alt="" />
                <p className='p-1 relative '> Downloads </p></li>
            </ul>
        </div>
        </div>
        
        {/* <MenuItems /> */}
    </>
    
  )
}

export default Sidebar