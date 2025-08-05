import React, { useRef, useState, useEffect } from 'react'
import todo_icon from '../assets/todo_icon.png'
import TodoItems from './TodoItems';

const Todo = () => {
    const inputRef = useRef();
    const [todoList, setTodoList] = useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : [])

    const add = () => {
        const inputText = inputRef.current.value.trim();
        if (inputText === "") return;
        const newTodo = {
            id: Date.now(),
            text: inputText,
            isComplete: false,
        };
        setTodoList((prev) => [...prev, newTodo]);
        inputRef.current.value = "";
    }

    const deleteTodo = (id) => {
        setTodoList((prevTodo) => prevTodo.filter((todo) => todo.id !== id));
    }

    const toggle = (id) => {
        setTodoList((prevTodo) =>
            prevTodo.map((todo) =>
                todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
            )
        );
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todoList))
    }, [todoList]);

    return (
        <div className='bg-white place-self-center w-full sm:w-11/12 max-w-xl flex flex-col px-4 py-6 sm:p-7 min-h-[500px] rounded-xl'>

            {/* Title */}
            <div className='flex items-center mt-4 gap-2 sm:gap-3'>
                <img src={todo_icon} alt="todo_icon" className='w-7 sm:w-8' />
                <h1 className='text-2xl sm:text-3xl font-semibold'>To-Do List</h1>
            </div>

            {/* Input Box */}
            <div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-4 my-6 sm:my-8 bg-gray-200 rounded-full px-4 py-2'>
                <input
                    ref={inputRef}
                    type='text'
                    placeholder='Add Your Task Here'
                    className='bg-transparent border-0 outline-none flex-1 min-w-0 text-sm sm:text-base placeholder:text-slate-600 h-10 sm:h-14 px-2'
                />
                <button
                    onClick={add}
                    className='w-full sm:w-32 h-10 sm:h-14 text-sm sm:text-base font-medium bg-orange-600 text-white rounded-full'>
                    Add +
                </button>
            </div>

            {/* ToDo List */}
            <div className='space-y-3'>
                {todoList.map((item, index) => (
                    <TodoItems
                        key={index}
                        text={item.text}
                        id={item.id}
                        isComplete={item.isComplete}
                        deleteTodo={deleteTodo}
                        toggle={toggle}
                    />
                ))}
            </div>
        </div>
    )
}

export default Todo;
