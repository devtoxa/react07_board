import React from 'react'
import BoardItem from './BoardItem'

function BoardList({boards,deleteBoard}) {
  return (
   <div>
      <h3>BoardList</h3>
      {
        boards.map((board)=>(
           <BoardItem  key={board.num}  {...board}
           deleteBoard = {deleteBoard}/>


        

        ))

      }
      
      
      
    </div>
  )
}

export default BoardList