import React from 'react'

function TopBar({onSomething}) {
    return (
        <div className='bg-primary w-full h-10 flex flex-row justify-end'>
            <button 
            onClick={onSomething}
            className='border-1 border-text bg-negative hover:brightness-125 cursor-pointer h-full aspect-square text-sm'>X</button>
        </div>
    )
}

export default TopBar
