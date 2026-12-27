import { Link } from 'react-router-dom'

export function Button({ children, href, to, variant = 'primary', className = '', ...props }) {
  const classes = `button button-${variant} ${className}`.trim()

  if (to) {
    return <Link className={classes} to={to} {...props}>{children}</Link>
  }

  return <a className={classes} href={href} {...props}>{children}</a>
}
