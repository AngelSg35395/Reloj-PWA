export function NumberTime({ time }) {
    return (
        <span className="text-xl text-gray-400 select-none sm:text-4xl font-normal font-[Pixelify_Sans] text-shadow-sm text-shadow-gray-500">
            {time < 10 ? '0' + time : time}
        </span>
    )
}