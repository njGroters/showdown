import { useState } from 'react'
import { CodeExample } from './CodeExample'

export const OptionColumn = ({ option }: { option: any }) => {
  // There's got to be some CSS for full, remaining window height while under something...
  // Intentional misuse of state to force rerender after ref is set
  const [containerHeightRef, setContainerHeightRef] =
    useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainerHeightRef}
      style={
        containerHeightRef
          ? {
              maxHeight:
                window.innerHeight -
                containerHeightRef.getClientRects()[0].top -
                40,
            }
          : undefined
      }
      className="relative flex overflow-y-hidden grow flex-col max-h-screen items-center"
    >
      {option}
      <CodeExample
        className={typeof option === 'string' ? option : undefined}
      />
      <button className="absolute px-4 bottom-4 text-white bg-black mt-auto rounded-md border-white border-2 text-2xl w-fit line-clamp-1 hover:bg-green-900 focus:bg-green-900">
        This Wins
      </button>
    </div>
  )
}
