import { useState, useEffect } from 'react'

import { NumberTime } from '../utils/numberTime'

export function Clock() {
    const [today, setToday] = useState(new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            const day = new Date()
            setHours(day.getHours())
            setMinutes(day.getMinutes())
            setSeconds(day.getSeconds())
            setToday(new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
        }, 10)
        return () => clearInterval(interval)
    }, [])

    return (
        <main className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center bg-gray-900/80 rounded-xl shadow-lg w-[fit] h-[fit] flex flex-col items-center justify-center p-4 backdrop-blur-sm shadow-blue-950">
            <div className="flex gap-4 w-full justify-center items-center">
                <div className="bg-gray-700/10 rounded-md w-fit p-2 h-16 flex items-center justify-center">
                    <NumberTime time={hours <= 12 ? hours : hours - 12} />
                </div>
                <div className="text-5xl text-gray-400 font-mono select-none">:</div>
                <div className="bg-gray-700/10 rounded-md w-fit p-2 h-16 flex items-center justify-center">
                    <NumberTime time={minutes} />
                </div>
                <div className="text-5xl text-gray-400 font-mono select-none">:</div>
                <div className="bg-gray-700/10 rounded-md w-fit p-2 h-16 flex items-center justify-center">
                    <NumberTime time={seconds} />
                </div>
                <div className="bg-gray-700/10 rounded-md w-fit p-2 h-16 flex items-center justify-center">
                    <NumberTime time={hours < 12 ? "AM" : "PM"} />
                </div>
            </div>
            <section className='pt-5 text-center w-full'>
                <p className='text-gray-400 font-[Poppins] text-sm sm:text-lg underline select-none text-shadow-sm text-shadow-gray-700 w-full p-2 shadow-sm shadow-gray-800 rounded-2xl'>{today}</p>
            </section>
        </main>
    )
}