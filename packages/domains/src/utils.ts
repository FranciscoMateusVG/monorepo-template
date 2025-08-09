export function brazilianDateToUniversalFormat(date: string): string {
  const [day, month, year] = date.split('/')
  return `${year}-${month}-${day}`
}

export function brazilianFormatToDate(date: string): Date {
  const universalDate = brazilianDateToUniversalFormat(date)
  return new Date(universalDate)
}

export function isCPF(cpf: string) {
  if (!cpf) return false

  // Remove special characters
  cpf = cpf.replace(/[^\d]/g, '')

  // Check length
  if (cpf.length !== 11) return false

  // Check if all digits are the same
  if (/^(\d)\1{10}$/.test(cpf)) return false

  // Validate digits
  let sum = 0
  let remainder

  for (let i = 1; i <= 9; i++)
    sum = sum + parseInt(cpf.substring(i - 1, i)) * (11 - i)
  remainder = (sum * 10) % 11

  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cpf.substring(9, 10))) return false

  sum = 0
  for (let i = 1; i <= 10; i++)
    sum = sum + parseInt(cpf.substring(i - 1, i)) * (12 - i)
  remainder = (sum * 10) % 11

  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cpf.substring(10, 11))) return false

  return true
}
