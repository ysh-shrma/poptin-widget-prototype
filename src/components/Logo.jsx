import logoSrc from '../assets/poptin-logo.svg'

export default function Logo() {
  return (
    <img
      src={logoSrc}
      alt="Poptin"
      style={{ height: 28, width: 'auto', display: 'block' }}
    />
  )
}
