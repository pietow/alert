import { useState, type ReactNode } from 'react'

type Props = {
    type?: string;
    heading: string;
    children: ReactNode;
    closable?: boolean;
    onClose?: () => void
}

export function Alert({
  type = 'information',
  heading,
  children,
  closable,
  onClose,
}: Props) {
  const [visible, setVisible] = useState(true)
  function handleCloseClick() {
    setVisible(false)
    if (onClose) {
      onClose()
    }
  }
  if (!visible) return null
  return (
    <div>
      <div>
        <span
          role="img"
          aria-label={type === 'warning' ? 'Warning' : 'Information'}
        >
          {type === 'warning' ? 'Warning' : 'Information'}
        </span>
        <span>{heading}</span>
      </div>
      {closable && (
        <button aria-label="Close" onClick={handleCloseClick}>
          <span role="img" aria-lable="Close">
            x
          </span>
        </button>
      )}
      <div>{children}</div>
    </div>
  )
}