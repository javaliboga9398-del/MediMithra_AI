export type FormKind = 'login' | 'register' | 'recovery'
export type Field = 'fullName' | 'contact' | 'password' | 'confirmation'
export type Fields = Record<Field, string>
export type Errors = Partial<
  Record<Field, 'required' | 'badName' | 'badContact' | 'weak' | 'mismatch'>
>
export function validate(kind: FormKind, values: Fields): Errors {
  const errors: Errors = {}
  const { fullName, contact, password, confirmation } = values
  if (kind === 'register') {
    const name = fullName.trim()
    if (!name) errors.fullName = 'required'
    else if (
      !/\p{L}/u.test(name) ||
      !/^(?:[\p{L}\p{M}\p{Zs}.'’-]|\u200c|\u200d){2,80}$/u.test(name)
    )
      errors.fullName = 'badName'
  }
  const id = contact.trim()
  const mail = /^[^@\s.]+(?:\.[^@\s.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i
  if (!id) errors.contact = 'required'
  else if (id.length > 254 || !(mail.test(id) || /^[6-9]\d{9}$/.test(id)))
    errors.contact = 'badContact'
  if (kind !== 'recovery') {
    if (!password.trim()) errors.password = 'required'
    else if (
      kind === 'register' &&
      (Array.from(password).length < 10 || !/\p{L}/u.test(password) || !/\p{N}/u.test(password))
    )
      errors.password = 'weak'
  }
  if (kind === 'register') {
    if (!confirmation) errors.confirmation = 'required'
    else if (password !== confirmation) errors.confirmation = 'mismatch'
  }
  return errors
}
