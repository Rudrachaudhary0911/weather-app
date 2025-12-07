import React from 'react';

export default function ErrorToast ({message, onClose}){
    if(!message) return null ;
    return(
        <div className='fixed top-6 left-1/2 -translate-x-1/2 z-50'>
            <div className='bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg aninmate-slidein'>
                <div className='flex-gap-3 items-center'>
                    <div className='font-semibold'>
                       Error
                    </div>
                     <div className='text-sm opacity-90'> {message}

                     </div>
                     <button onClick ={onClose} className='m[-4 text-white/80'>
                         X
                     </button>
                </div>

            </div>

        </div>
    )

}