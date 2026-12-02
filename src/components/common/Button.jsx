
import { Link } from 'react-router-dom'

function Button({
  children,
  to,
  onClick,
  type = 'button',
  color = 'primary',
  variant = 'filled',
  className = '',
  disabled = false,
}) {
  const colorClass = {
    primary: variant === 'outline'
      ? 'site-button--outline'
      : 'site-button--primary',
    brown: 'site-button--brown',
  }[color] || 'site-button--primary'

  const classes = `site-button ${colorClass} ${className}`

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        aria-disabled={disabled}
        onClick={disabled ? (event) => event.preventDefault() : undefined}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  )
}

export default Button
