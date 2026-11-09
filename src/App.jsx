
import BoardForm from './BoardForm'
import BoardList from './BoardList'
import axios from 'axios'
import { useState, useEffect } from 'react'
/*
  프런트엔드 서버 / 백엔드 서버  2개의 서버가 가동중이므로 cors 문제 발생(아래 2개중 하나 선택해서 해결)
  1. 리액트에서 proxy 설정 해결
  vite.config.js 파일에서 proxy 설정하기
  2.백엔드(스프링)에서 crossOrigin 설정
*/
function App() {
  const [boards, setBoards] = useState([])

  //전체보기
  const listBoard = () => {
    //DB로 부터 데이터를 가져와서 boards 넣기
    axios.get(`/api/list`)
      .then((res) => {
        console.log('전체보기 : ' + res.data)
        setBoards(res.data)
      })
  }
  //추가
  const insertBoard = (newData) => {
    console.log(`추가데이터 : ${newData}`)
    axios.post(`/api/insert`, {
      title: newData.title,
      content: newData.content
    })
      .then(res => {
        console.log(`추가완료 : ${res.data}`)
        setBoards([...boards, res.data])
      })
  }
  //삭제
  const deleteBoard = (targetNum) => {
    axios.delete(`/api/delete/${targetNum}`, {
    })
      .then(res => {
        console.log(`삭제완료 : ${targetNum}`)
        setBoards(boards.filter((board) => (board.num != targetNum)))
      })
  }
  const updateBoard = (updatedBoard) => {
    alert(updatedBoard);
    axios.put(`/api/update`, updatedBoard)
      .then(res => {
        console.log(`업데이트 완료 : ${updatedBoard.num}`)
      })
    const updateBoards = boards.map(board =>
      board.num === updatedBoard.num ? updatedBoard : board
    );
    setBoards(updateBoards);
  };
  useEffect(() => {
    listBoard()
  }, [])


  return (
    <>
      <h2>React07_Board</h2>
      <BoardForm insertBoard={insertBoard} />
      <BoardList boards={boards} deleteBoard={deleteBoard} updateBoard={updateBoard} />
    </>
  )
}

export default App
