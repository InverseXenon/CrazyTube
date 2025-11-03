import { useEffect, useState } from "react"
import ChatMessage from "./ChatMessage"
import { useDispatch, useSelector } from "react-redux"
import { addMessage } from "../utils/chatSlice";
import { generateRandomName, makeRandomMessage } from "../utils/helper";

const LiveChat = () => {
    const [LiveMessage, setLiveMessage] = useState("")
    const dispatch = useDispatch();
    const ChatMessages = useSelector(store => store.chat.messages)
    
    useEffect(()=>{
        const i = setInterval(()=>{
            //API Polling
            console.log("Api Polling")
            dispatch(addMessage({
                name:generateRandomName(),
                message: makeRandomMessage(20)+ "🔥"
            }))
        },1500);

        return () => clearInterval(i)
    })

  return (

    <>
        <div className="w-[550px] rounded-lg h-[500px] ml-2 p-2 border border-black overflow-y-scroll flex flex-col-reverse">
        {ChatMessages.map((c,i)=><ChatMessage 
            key = {i}
            name ={c.name}
            message = {c.message}
        />)}            
        </div>
        <form className="border p-2 ml-2 border-black" 
        onSubmit={(e)=>{
            e.preventDefault(); 
            console.log("ON FORM SUBMIT", LiveMessage);
            dispatch(addMessage({
                name:"Piyush Patil",
                message:LiveMessage
            }))
            setLiveMessage("")
        }} >
            <input className="w-96 px-2 py-1 border border-black rounded-lg" value={LiveMessage} onChange={(e)=>{
                setLiveMessage(e.target.value);
            }}  type="text" />   
            <button className="mx-2 px-2 bg-green-200 border border-gray-300 rounded-lg ">
            Send    
            </button> 
        
        </form>
    </>
    
  )
}

export default LiveChat