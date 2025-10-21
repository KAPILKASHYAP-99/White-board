import React from 'react'
import { FaPen } from "react-icons/fa";
import { CiText } from "react-icons/ci";

const Tools = () => {
    const tools=[
        {
            name: "Pen",
            tool:FaPen,
            type:1
        },
        {
            name: "Text",
            tool:CiText,
            type:2,
        }

    ]
  return (
    <div className='w-[80px] h-[90vh] bg-white rounded-3xl 
    shadow-xl absolute top-5 left-5 felx flex-col itmes-center py-6 gap-4 z-[100]'>
        {tools.map((tool,index) => (
            <div>
                <tool.tool/>
            </div>
        ))}
      
    </div>
  )
}

export default Tools
