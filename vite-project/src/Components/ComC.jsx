// import React from 'react'

// const ComC = ({ name }) => {//it is used prop driling method//
//     return (
//         <div>
//             <h1>My name is{name}</h1>
//         </div>
//     )
// }

// export default ComC

import React from 'react'
import { Biodata } from './ComA'

const ComC = () => { //contextApi method//
    const data = Biodata
    return (
        <div>

            <h4>Data form context{data}</h4>
        </div>
    )
}

export default ComC
