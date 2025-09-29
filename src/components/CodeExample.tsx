import clsx from 'clsx'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import { exampleCodeText } from '@/lib/exampleCodeText'

export function CodeExample({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'bg-black w-7xl rounded-md h-full overflow-y-scroll flex flex-col grow whitespace-break-spaces',
        className ?? 'text-white',
      )}
    >
      <SyntaxHighlighter
        language="javascript"
        style={dracula}
        customStyle={{ color: 'inherit' }}
      >
        {exampleCodeText}
      </SyntaxHighlighter>
    </div>
  )
}
