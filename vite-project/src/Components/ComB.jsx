// import React from 'react'
// import ComC from './ComC'

// const ComB = ({ name }) => {//it is used prop driling method//
//     return (
//         <div>
//             <ComC name={name} />
//         </div>
//     )
// }

// export default ComB

import React, { createContext } from 'react'
import ComA from './ComA'
import ComC from './ComC'

const ComB = () => { //contextApi method//

    return (
        <div>
            <ComC />
        </div>
    )
}

export default ComB
