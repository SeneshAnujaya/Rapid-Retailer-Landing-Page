import { GemIcon } from 'lucide-react'
import React from 'react'

const TitleChip = ({title}) => {
    return (
        <div className='flex justify-center '>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#3ba0ff33] px-4 py-1.5 text-[0.83rem] font-medium text-primary ring-1 ring-primary-400/20 mb-3 mx-auto">
           <GemIcon className='w-4 h-4 text-[#8bc7ff]'/>
           <p className="text-[#7dc0ff] font-medium text-xs uppercase tracking-widest text-center">{title}</p> 
        </span>
        </div>
    )
}

export default TitleChip