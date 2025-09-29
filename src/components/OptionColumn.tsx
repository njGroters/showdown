import { useState } from 'react'
import { CodeExample } from './CodeExample'

export const OptionColumn = ({ option }: { option: any }) => {
    // There's got to be some CSS for full, remaining window height while under something...
    // Intentional misuse of state to force rerender after ref is set
    const [containerHeightRef, setContainerHeightRef] =
        useState<HTMLDivElement | null>(null)

    const windowHeight = window.innerHeight

    return (
        <div
            ref={setContainerHeightRef}
            style={
                containerHeightRef
                    ? {
                        maxHeight:
                            windowHeight - containerHeightRef.getClientRects()[0].top,
                    }
                    : undefined
            }
            className="relative flex grow flex-col max-h-screen items-center"
        >
            {option}
            <CodeExample
                className={typeof option === 'string' ? option : undefined}
            />
            <button className="absolute bottom-0 text-white bg-black mt-auto w-16 rounded-md border-white border-2">
                This Wins
            </button>
        </div>
    )
}
