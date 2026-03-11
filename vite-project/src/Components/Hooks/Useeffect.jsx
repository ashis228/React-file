import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    const [count, setcount] = useState(0);

    useEffect(() => {
        console.log("countValue", count);

    }, [count]);// array dependencies, its prints state change in browser when its change line by line in your console//


    return (
        <div>
            <h1>Useeffect in hook</h1>
            <p>count is{count}</p>
            <button onClick={() => setcount(count + 1)}>Increment</button>
        </div>



    )
}


export default Useeffect
