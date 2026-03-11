import { useState } from 'react'
// import { Usestate } from '../Hooks/Usestate'

const Task1 = () => {

    const [count, setCount] = useState(0)

    const Increament = () => {
        setCount(count + 1);
    }
    const Decreament = () => {
        setCount(count - 1);

    }
    // const [text, setText] = useState(Hello)

    // const changetext = () => {
    //     setText(text(Hello));
    // }


    return (
        <div>
            <p>count is {count}</p>
            <button onClick={Increament}>increase</button>
            <button onclick={Decreament}>decrease</button>
        </div>
    )
}
export default Task1

// import React, { useEffect, useState } from "react";

// function Task1() {
//     // 1. Counter state
//     const [count, setCount] = useState(0);

//     // 3. Change text on button click
//     const [text, setText] = useState("Hello");

//     // 7 & 8. Fetch data + loading
//     const [data, setData] = useState([]);
//     const [loading, setLoading] = useState(true);

//     // 9. Timer
//     const [seconds, setSeconds] = useState(0);

//     // 10. Theme toggle
//     const [dark, setDark] = useState(false);

//     // 4. Run useEffect only once (on mount)
//     useEffect(() => {
//         console.log("Component mounted");
//     }, []);

//     // 5. Change document title when count changes
//     useEffect(() => {
//         document.title = `Count: ${count}`;
//     }, [count]);

//     // 6. Show alert when count reaches specific number
//     useEffect(() => {
//         if (count === 5) {
//             alert("Count reached 5!");
//         }
//     }, [count]);

//     // 7. Fetch data from API
//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/users")
//             .then((res) => res.json())
//             .then((result) => {
//                 setData(result);
//                 setLoading(false);
//             });
//     }, []);

//     // 9. Timer with cleanup
//     useEffect(() => {
//         const timer = setInterval(() => {
//             setSeconds((prev) => prev + 1);
//         }, 1000);

//         return () => clearInterval(timer); // cleanup
//     }, []);

//     return (
//         <div
//             style={{
//                 background: dark ? "#222" : "#fff",
//                 color: dark ? "#fff" : "#000",
//                 minHeight: "100vh",
//                 padding: "20px",
//             }}
//         >
//             <h1>React useState & useEffect Demo</h1>

//             {/* 1 & 2. Counter */}
//             <h2>Counter: {count}</h2>
//             <button onClick={() => setCount(count + 1)}>Increment</button>
//             <button onClick={() => setCount(count - 1)}>Decrement</button>

//             <hr />

//             {/* 3. Change text */}
//             <h2>{text}</h2>
//             <button onClick={() => setText("Text Changed!")}>Change Text</button>

//             <hr />

//             {/* 7 & 8. API data */}
//             <h2>Users</h2>
//             {loading ? (
//                 <p>Loading data...</p>
//             ) : (
//                 <ul>
//                     {data.map((user) => (
//                         <li key={user.id}>{user.name}</li>
//                     ))}
//                 </ul>
//             )}

//             <hr />

//             {/* 9. Timer */}
//             <h2>Timer: {seconds} seconds</h2>

//             <hr />

//             {/* 10. Theme toggle */}
//             <button onClick={() => setDark(!dark)}>
//                 Toggle {dark ? "Light" : "Dark"} Theme
//             </button>
//         </div>
//     );
// }

// export default Task1;
