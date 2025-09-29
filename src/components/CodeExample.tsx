import clsx from 'clsx'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import { exampleCodeText } from '@/lib/exampleCodeText'

export function CodeExample({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'bg-black rounded-md overflow-y-scroll flex flex-col grow max-h-2/3 whitespace-break-spaces',
        className ?? 'text-white',
      )}
    >
      <SyntaxHighlighter language="javascript" style={{ ...dracula }}>
        {exampleCodeText}
      </SyntaxHighlighter>
    </div>
  )
}
