import React from 'react'
import { useState } from 'react'

function BoardForm({insertBoard}) {
  const [formData, setFormData] = useState({
    title : '',
    content : ''
  })
  //입력하면 내용이 바뀌는 부분
  const formDataChange = (e) =>{
    setFormData({
      ...formData,
      [e.target.name] : e.target.value 
    })

  }

  //추가하기
  const sumbitBoard = (e) =>{
    e.preventDefault()
    insertBoard(formData)
  }
  return (
    <div>
      <h3>BoardForm</h3>
      <input type='text' placeholder='제목'
      name='title'
      value={formData.title}
      onChange={formDataChange} /><br/><br/>
      <textarea name='content'
        cols={60} rows={5}
        value={formData.content}
        onChange={formDataChange}></textarea><br/>
      <button onClick={sumbitBoard}>입력</button>  
    
    </div>
  )
}

export default BoardForm