import React from 'react'
import BoardItem from './BoardItem'

function BoardList({ boards, deleteBoard, updateBoard }) {
  return (
    <div>
      <h3>BoardList</h3>
      {
        boards.map((board) => (
          <BoardItem key={board.num}  {...board}
            deleteBoard={deleteBoard} updateBoard={updateBoard} />
        ))
      }
    </div>
  )
}

export default BoardList