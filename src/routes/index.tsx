import { createFileRoute } from '@tanstack/react-router'
import clsx from 'clsx'
import { OptionColumn } from '@/components/OptionColumn'

export const Route = createFileRoute('/')({
  component: App,
})

const savedStyles = clsx('text-red-500', 'text-blue-500', 'text-green-500')

const allOptions = ['text-red-500', 'text-blue-500', 'text-green-500']
const index = 0

function App() {
  const battleOptions = allOptions.slice(index, 2)

  return (
    <div className="flex h-full flex-col grow bg-gray-500 p-4">
      <div className="flex gap-4 flex-row grow w-full justify-between">
        {battleOptions.map((option) => (
          <OptionColumn key={option} option={option} />
        ))}
      </div>
      <div className="text-center font-medium flex flex-col -mb-4 -mx-4 mt-2 border-t-2 bg-gray-200 border-t-white">
        There are a number of showdowns remaining
      </div>
    </div>
  )
}
