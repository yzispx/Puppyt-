import Logo from "./components/Logo/Logo"
import URLInput from "./components/Download/URLInput"
import DLButton from "./components/Download/DLButton"
import paper from './assets/paper.png'
import OptButton from "./components/Download/Options/OptButton"

function App() {
    return (
        <>
            <img src={paper} className="z-100 pointer-events-none mix-blend-multiply w-full inset-0 fixed h-full" />
            <div className="bg-bg h-screen w-screen text-text flex flex-col justify-center items-center font-['Comic_Sans_MS',cursive]">
                <Logo />
                <div className="flex flex-row w-full gap-2 mt-2  justify-center items-center">
                    <div className="flex flex-col gap-2 items-end justify-end">
                        <div className="flex flex-row w-full gap-2 mt-2  justify-center items-center">
                            <DLButton />
                            <URLInput />
                        </div>
                        <OptButton />
                    </div>
                </div>
            </div>
        </>
    )
}

export default App
