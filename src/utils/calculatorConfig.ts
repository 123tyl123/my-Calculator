export const CALCULATOR_BUTTONS: string[] = [
  'C', '+/-', '%', '÷',
  '7', '8', '9', '×',
  '4', '5', '6', '-',
  '1', '2', '3', '+',
  '0', '.', '='
]

export const getButtonClass = (btn: string): string => {
  if (['÷', '×', '-', '+', '='].includes(btn)) return 'bg-orange-500 hover:bg-orange-600'
  if (['C', '+/-', '%'].includes(btn)) return 'bg-gray-600 hover:bg-gray-700'
  if (btn === '0') return 'col-span-2 bg-gray-700 hover:bg-gray-800'
  return 'bg-gray-700 hover:bg-gray-800'
}

