import { GemIcon } from 'lucide-react'
import React from 'react'

const TitleChip = ({title, icon, white = false}) => {
    return (
        <div className='flex justify-center '>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#3ba0ff33] px-4 py-1.5 text-[0.83rem] font-medium text-primary ring-1 ring-primary-400/20 mb-3 mx-auto">
           {icon}
           <p className={` font-medium text-xs uppercase tracking-widest text-center ${white ? 'text-[#2580d6]' : 'text-[#7dc0ff]'}`}>{title}</p> 
        </span>
        </div>
    )
}

export default TitleChip