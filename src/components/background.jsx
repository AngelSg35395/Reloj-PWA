import background from '/icons/icon.png';

export function Background() {
    return (
        <img src={background} alt="Background" draggable={false} className="w-full h-full object-contain select-none blur-sm" />
    )
}