import React, { useState } from 'react'

const Usestate = () => {

    const [count, setcount] = useState(0);
    return (
        <div>
            <p>
                count is{count}
            </p>
            <button onClick={() =>
                setcount(count + 1)}>add</button>


        </div>
    )
}


export default Usestate
// import React, { useState } from 'react'

// const Usestate = () => {

//     const [count, setCount] = useState(0);

//     const handleIncrement = () => {
//         setCount(count + 1);
//     }

//     const handleDecrement = () => {
//         setCount(count - 1);
//     }

//     return (
//         <div>
//             <p>Count is {count}</p>
//             <button onClick={handleIncrement}>Increment</button>
//             <button onClick={handleDecrement}>Decrement</button>
//         </div>
//     )
// }

// export default Usestate


