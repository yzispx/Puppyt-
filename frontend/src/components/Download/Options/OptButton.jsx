import { useState } from 'react'
import OptionsMenu from './OptionsMenu'

function OptButton() {
    const [isOptMenuOpen, setIsOptMenuOpen] = useState(false)

    function handleOptMenuOpen() {
        if (isOptMenuOpen) {
            setIsOptMenuOpen(false)
            console.log("Opened options menu")
        } else {
            setIsOptMenuOpen(true)
            console.log("Closed options menu")
        }
    }

    return (
        <>
            <OptionsMenu
                isOptMenuOpen={isOptMenuOpen}
                // setIsOptMenuOpen={setIsOptMenuOpen}
                handleOptMenuOpen={handleOptMenuOpen}
            />
            <div>
                <button className="select-none bg-primary/75 hover:bg-primary h-full p-2 rounded-lg cursor-pointer"
                    onClick={handleOptMenuOpen}
                >download options</button>
            </div>
        </>
    )
}

export default OptButton
