import { useState } from "react"

function BoardItem({ num, title, content, deleteBoard, updateBoard }) {

  const [edit, setEdit] = useState(false)
  const [form, setForm] = useState({ num: num, title: title, content: content })

  const handleChange = (e) => {
    console.log(e.target.name);
    setForm({ ...form, [e.target.name]: e.target.value })

  }
  const handleCancel = () => {
    setForm({ name: contact.name, phone: contact.phone, id: contact.id });
    setEdit(false);
  }
  const handleUpdate = (e) => {
    e.preventDefault();
    console.log(form);
    updateBoard({ num: form.num, title: form.title, content: form.content });
    setEdit(false)
  }
  if (edit) {
    return (
      <form>
        <p> num : {num} </p>

        <p>
          title :
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="제목을 입력하세요"
          />
        </p>

        <p>
          content :
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="내용을 입력하세요"
          />

          <button type="button" onClick={handleUpdate}>수정 완료</button>
          <button type="button" onClick={() => deleteBoard(num)}>삭제</button>
          <button onClick={handleCancel}>취소</button>
        </p>
      </form>
    )
  } else {
    return (
      <div>
        <p> num : {form.num} </p>
        <p> title : {form.title} </p>
        <p>
          content : {form.content}
          <button onClick={() => deleteBoard(num)}>삭제</button>
          <button onClick={() => { setEdit(!edit) }}>수정</button>
        </p>
        <hr />
      </div>
    )
  }
}

export default BoardItem