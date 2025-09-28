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
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className='bg-gray-400 shadow-2xl rounded flex flex-col items-center w-full max-w-md px-6 py-12 sm:px-10 sm:py-16'>
        <h2 className='text-center font-bold mb-6 text-2xl sm:text-3xl'>Time: {count}s</h2>
        <div className='flex flex-col sm:flex-row gap-4 w-full justify-center'>
          <button
            className='bg-green-500 hover:bg-green-700 rounded cursor-pointer text-white px-4 py-3 w-full sm:w-auto'
            onClick={handleStart}
          >
            Start
          </button>
          <button
            className='bg-red-500 hover:bg-red-700 rounded cursor-pointer text-white px-4 py-3 w-full sm:w-auto'
            onClick={handleStop}
          >
            Stop
          </button>
          <button
            className='bg-blue-500 hover:bg-blue-700 rounded cursor-pointer text-white px-4 py-3 w-full sm:w-auto'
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