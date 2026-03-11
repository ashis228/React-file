import React, { useState } from 'react'

const Task2 = () => {
    const [text, setText] = useState("Hello")

    return (
        <div>
            <button onClick={() => setText(text)}>click</button>
        </div>
    )
}

export default Task2

