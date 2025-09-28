import React, { useEffect, useState } from 'react'

const Timer = () => {

    const [count, setCount] = useState(0)
    const [isTimerRunning, setIsTimerRunning] = useState(false);

    useEffect(() => {
        let timer;
        
        if (isTimerRunning) {
            timer = setInterval(() => {
                setCount((prev) => prev + 1);
            }, 1000);
        }

        return ()=> clearInterval(timer)
    }, [isTimerRunning])

    //handle the start button
    const handleStart = ()=> {
        setIsTimerRunning(true)
    }
    //handle the stop button
    const handleStop = ()=> {
        setIsTimerRunning(false)
    }

    // handle the Reset
    const handleReset = () => {
        setCount(0)
    }

  return (
    <div className='bg-gray-400 shadow-2xl rounded flex justify-center items-center py-28 mt-8'>
      <div className='flex flex-col items-center'>
        <h2 className='text-center font-bold mb-6'>Time: {count}s</h2>
        <div className='flex space-x-4'>
          <button
            className='bg-green-500 hover:bg-green-700 text-center rounded cursor-pointer text-white px-4 py-3'
            onClick={handleStart}
          >
            Start
          </button>
          <button
            className='bg-red-500 hover:bg-red-700 text-center rounded cursor-pointer text-white px-4 py-3'
            onClick={handleStop}
          >
            Stop
          </button>
          <button
            className='bg-blue-500 hover:bg-blue-700 text-center rounded cursor-pointer text-white px-4 py-3'
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Timer