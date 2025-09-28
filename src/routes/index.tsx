import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="text-center">
      <header className="min-h-screen flex flex-row w-full text-[calc(10px+2vmin)]">
        <div className="relative w-1/2 bg-red-500">
          left half
          <button className="absolute bottom-0">Left Wins</button>
        </div>
        <div className="relative w-1/2 bg-green-500">
          right half
          <button className="absolute bottom-0">Right Wins</button>
        </div>
      </header>
    </div>
  )
}
