import React from 'react'
import { div } from 'three/tsl';

const renderContent = {
    1: (
        <h1 className=' text-center bg-gray-600
        py-4 px-8 text-white mx-5 rounded-lg'>Fasiledas(ፋሲለደስ)</h1>
    ),
    2: (
        <h1 className=' text-center bg-gray-600 
        py-4 px-8 text-white mx-5 rounded-lg'>Sini (ሲኒ)</h1>
    ),
    3: (
        <h1 className=' text-center  bg-gray-600 
        py-4 px-8 text-white mx-5 rounded-lg'>Lalibela (ላሊበላ)</h1>
    ),
    4: (
        <h1 className=' text-center  bg-gray-600 
        py-4 px-8 text-white mx-5 rounded-lg' >Baarikoo (ባሪኮ)</h1>
    ),
    5: (
        <h1 className=' text-center  bg-gray-600
        py-4 px-8 text-white mx-5 rounded-lg'>Shotel (ሾተል)</h1>
    ),

}

// const InfoBox = ({text}) => (
//     <div className=' info-box'>
//         {text}
//     </div>
// )

const ArtifactInfo = ({ currentStage }) => {
  return renderContent[currentStage] || null;
}

export default ArtifactInfo


