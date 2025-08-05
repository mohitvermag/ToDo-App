import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png';
import delete_icon from '../assets/delete.png';

const TodoItems = ({ text, id, isComplete, deleteTodo, toggle }) => {
    return (
        <div className='flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-xl px-4 py-3 transition-all duration-200 shadow-sm'>

            {/* Left Section */}
            <div
                onClick={() => toggle(id)}
                className='flex items-center gap-3 cursor-pointer select-none'>
                <img
                    src={isComplete ? tick : not_tick}
                    alt="tick"
                    className='w-6 h-6 transition-transform duration-200 hover:scale-110'
                />
                <p className={`text-[17px] text-gray-800 font-medium ${isComplete ? "line-through text-gray-400" : ""}`}>
                    {text}
                </p>
            </div>

            {/* Delete Button */}
            <img
                src={delete_icon}
                alt="delete"
                onClick={() => deleteTodo(id)}
                className='w-4 h-4 cursor-pointer hover:scale-110 transition-transform duration-150'
            />
        </div>

    )
}

export default TodoItems