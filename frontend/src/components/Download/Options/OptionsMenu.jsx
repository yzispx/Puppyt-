// import React from 'react'
import TopBar from "../../FloatingWindows/TopBar/TopBar"

function OptionsMenu({ isOptMenuOpen, handleOptMenuOpen }) {
    return (
        <>
            {isOptMenuOpen &&
                <div className='fixed bottom-6 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-1/2 h-1/2
                bg-bg border-primary border-2 gap-2 animate-showing-up flex flex-col '>
                    <TopBar onSomething={handleOptMenuOpen} />
                    <div className=" flex flex-col justify-center items-center w-full h-full">
                        <p>
                            hello
                        </p>
                        {/* <button
                            className="select-none bg-negative/75 hover:bg-negative h-10 p-2 rounded-lg cursor-pointer"
                            onClick={() => setIsOptMenuOpen(false)}
                        >close me
                        </button> */}
                    </div>
                </div>
            }
        </>
    )
}

export default OptionsMenu
