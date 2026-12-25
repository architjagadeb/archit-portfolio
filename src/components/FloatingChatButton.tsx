interface FloatingChatButtonProps {
  onClick: () => void
  isOpen: boolean
}

export default function FloatingChatButton({ onClick, isOpen }: FloatingChatButtonProps) {
  if (isOpen) return null

  return (
    <button
      type="button"
      onClick={onClick}
      className="hard-edge [--lift:3px] fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center h-12 px-5 rounded-full bg-pop text-on-pop font-medium"
    >
      Ask Archit
    </button>
  )
}
