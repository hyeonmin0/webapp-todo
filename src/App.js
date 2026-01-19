import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([{
    id : Date.now(),
    text : "abcd",
    complete: false
  },{
    id : Date.now() + 1,
    text : "1234",
    complete: true
  },{
    id : Date.now() + 2,
    text : "가나다라",
    complete: false
  }]);
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (evt) => {
    setInputValue(evt.target.value);
  };

  const handleSubmit = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteItem = (id) => {
    const filtered = todos.filter((todo) => todo.id !== id);
    setTodos(filtered);
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className='inputArea'>
        <input
        value={inputValue}
        onChange={handleInputChange}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleSubmit}>추가</button>
</div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" />
            {todo.text}
            <button onClick={() => deleteItem(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;