import React from 'react'

function BoardItem({num, title, content,deleteBoard}) {
  return (
    <div>
        <p> num : {num} </p> 
        <p> title : {title} </p> 
        <p>
            content : {content}
            <button onClick={()=>deleteBoard(num)}>삭제</button>
        </p>
        <hr/>
    </div>
  )
}

export default BoardItem