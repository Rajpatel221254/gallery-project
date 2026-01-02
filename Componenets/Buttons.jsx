import React from 'react'

const Buttons = (props) => {

  return (
    <div className='flex gap-4 w-full items-center justify-center mt-8'>
      <button 
      onClick={()=>{
        if(props.page > 1){
            props.setPage(props.page-1)
        }
      }} 
      className='px-4 py-2 bg-blue-500 text-black font-semibold text-lg rounded active:scale-95'
      >
        Prev
        </button>
      <h1 className='text-lg font-semibold'>Page {props.page}</h1>
      <button 
      onClick={()=>{
            props.setPage(props.page+1)
        
      }}
      className='px-3 py-2 bg-blue-500 text-black font-semibold text-lg rounded active:scale-95'
      >
        Next
        </button>
    </div>
  )
}

export default Buttons
