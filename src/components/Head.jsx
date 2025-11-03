import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import store from '../utils/store'
import { toggleMenu } from '../utils/appSlice';
import { YOUTUBE_SEARCH_API } from '../utils/constants';
import { cacheResults } from '../utils/searchSlice';


const Head = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const dispatch = useDispatch();
    const toggleMenuHandler = () =>{
        dispatch(toggleMenu());
    }
    const searchCache = useSelector(store=> store.search)

    useEffect(()=>{
        const timer = setTimeout(()=>{
            if(searchCache[searchQuery]) setSuggestions(searchCache[searchQuery]);
            else getSearchSuggestions();
        },200);

        return ()=>{
            clearTimeout(timer);
        }        
    },[searchQuery])

    const getSearchSuggestions = async () =>{
        const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
        const json = await data.json();
        console.log("Api call - "+json[1]);
        setSuggestions(json[1] || []);
        dispatch(cacheResults({
            [searchQuery] : json[1],
        }))
    }

  return (
    <div className=' grid grid-flow-col shadow-xl '>
        <div className='flex left-section col-span-1'>
            <button className='h-7 m-2  ' >
                <img className='h-10 ' onClick={()=>{toggleMenuHandler()}} src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png" alt="Menu" />
            </button>
            <img className='h-7 m-4' src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png" alt="" />  
        </div>
        <div className='middle-section search-section relative px-10 col-span-10 cursor-pointer'>
            <div>
            <input className='border border-black rounded-3xl m-4 w-96 h-8 px-4' 
            type="text" 
            placeholder='Search'
            value={searchQuery}
            onChange={(e) => {
                setSearchQuery(e.target.value)
            }}
            onFocus={() =>setShowSuggestions(true)}
            onBlur={() =>setShowSuggestions(false)}/>
            <button className=' relative  border border-black rounded-full p-2'><img className='h-4' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSszglFMlK9DTPilcJtrc_L1nOLWVoY1yh76Q&s" alt="" /></button>
        </div>
        {showSuggestions &&
         <div className='px-10 absolute col-span-10 fixed bg-white py-2 w-[25rem] shadow-lg rounded-2xl border border-gray-100'>
            <ul className=''>
                {suggestions.map(s=><li key={s}
                onMouseDown={()=> setSearchQuery(s)}
                className='flex py-2 shadow-sm hover:bg-gray-200'><img className='h-4 m-1' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSszglFMlK9DTPilcJtrc_L1nOLWVoY1yh76Q&s" alt="" />{s}</li>)}                
            </ul>               
            </div>
        }
        </div>
        <div className='right-section  col-span-1'>
            <button className='m-2'><img className='h-10 ' src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png" alt="" /></button>
        </div>
    </div>
  )
}

export default Head