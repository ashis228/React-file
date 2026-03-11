// import React from 'react'
// import ComB from './ComB'

// const ComA = () => { //it is used prop driling method//
//     return (
//         <div>
//             <ComB name={"Asish"} />
//         </div>
//     )
// }

// export default ComA


import React, { createContext } from 'react'
import ComC from './ComC';
// import ComB from './ComB';
const Biodata = createContext();//contextApi method//
const ComA = () => {
    return (
        <div>
            <Biodata.Provider value={"WebBucket"}>
                <ComC />
            </Biodata.Provider>

        </div>
    )
}

export default ComA
export { Biodata }
