import React from 'react'
import Comment from './Comment'

const commentsData = [
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [
            {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
        ],
    },{
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
        ],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
        ],
    },
        ],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
        ],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
        ],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
    {
        name: "Piyush Patil",
        text: "lorem ipsum",
        replies: [],
    },
]

const CommentsList = ({comments}) => {
    return comments.map((comment,index) =>(
        <div key={index}>
            <Comment key={index} data={comment}/>
            <div className='pl-5 border border-l-black ml-5'>
                {comment.replies && comment.replies.length > 0 && (
          <CommentsList comments={comment.replies} />
        )}
            </div>
        </div>
                 
    ))   
}

const CommentsContainer = () => {
  return (
    <div className='m-5 p-2'>
        <h1 className='text-2xl font-bold'>
            Comments:
        </h1>
        <div>
            <CommentsList comments = {commentsData}/>
            
        </div>
         
    </div>
  )
}

export default CommentsContainer