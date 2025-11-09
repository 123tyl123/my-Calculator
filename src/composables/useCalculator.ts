import { ref } from 'vue'

export function useCalculator() {
  const display = ref<string>('')
  const expression = ref<string>('')
  const previousValue = ref<number | null>(null)
  const operator = ref<string | null>(null)
  const waitingForNewValue = ref<boolean>(false)

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+':
        return a + b
      case '-':
        return a - b
      case '×':
        return a * b
      case '÷':
        if (b === 0) {
          alert('不能除以零！')
          return a
        }
        return a / b
      default:
        return b
    }
  }

  const handleOperator = (op: string) => {
    const currentValue = Number(display.value) || 0

    if (previousValue.value !== null && operator.value && !waitingForNewValue.value) {
      // 如果已经有待计算的值，先计算它
      const result = calculate(previousValue.value, currentValue, operator.value)
      display.value = result.toString()
      previousValue.value = result
      expression.value = `${result} ${op}`
    } else {
      // 否则保存当前值
      previousValue.value = currentValue
      expression.value = `${display.value} ${op}`
    }

    operator.value = op
    waitingForNewValue.value = true
  }

  const handleEqual = () => {
    if (previousValue.value !== null && operator.value && !waitingForNewValue.value) {
      const currentValue = Number(display.value) || 0
      const result = calculate(previousValue.value, currentValue, operator.value)

      // 格式化结果，避免过长的小数
      const formattedResult = parseFloat(result.toPrecision(12))

      // 显示完整的表达式和结果
      expression.value = `${previousValue.value} ${operator.value} ${display.value} =`
      display.value = formattedResult.toString()

      // 重置状态
      previousValue.value = null
      operator.value = null
      waitingForNewValue.value = false
    }
  }

  const clear = () => {
    display.value = ''
    expression.value = ''
    previousValue.value = null
    operator.value = null
    waitingForNewValue.value = false
  }

  const handlePlusMinus = () => {
    if (display.value && display.value !== '0') {
      display.value = (Number(display.value) * -1).toString()
    }
  }

  const handlePercent = () => {
    if (display.value) {
      display.value = (Number(display.value) / 100).toString()
    }
  }

  const handleClick = (btn: string) => {
    // 处理数字和小数点
    if (!isNaN(Number(btn)) || btn === '.') {
      // 如果表达式以等号结尾（刚计算完），清空所有内容重新开始
      if (expression.value.endsWith('=')) {
        display.value = btn === '.' ? '0.' : btn
        expression.value = ''
        previousValue.value = null
        operator.value = null
        waitingForNewValue.value = false
        return
      }

      // 如果正在等待新值（刚输入了运算符），清空显示
      if (waitingForNewValue.value) {
        display.value = btn === '.' ? '0.' : btn
        waitingForNewValue.value = false
        // 更新表达式显示完整计算式
        if (operator.value && previousValue.value !== null) {
          expression.value = `${previousValue.value} ${operator.value} ${display.value}`
        }
      } else {
        // 防止多个小数点
        if (btn === '.' && display.value.includes('.')) {
          return
        }
        // 如果显示为 0，替换而不是追加
        if (display.value === '0' && btn !== '.') {
          display.value = btn
        } else {
          display.value += btn
        }
        // 如果有运算符，实时更新表达式
        if (operator.value && previousValue.value !== null) {
          expression.value = `${previousValue.value} ${operator.value} ${display.value}`
        }
      }
    } else if (['+', '-', '×', '÷'].includes(btn)) {
      // 如果表达式以等号结尾，使用当前结果作为第一个数字
      if (expression.value.endsWith('=')) {
        previousValue.value = Number(display.value)
        operator.value = btn
        expression.value = `${display.value} ${btn}`
        waitingForNewValue.value = true
      } else {
        handleOperator(btn)
      }
    } else if (btn === '=') {
      handleEqual()
    } else if (btn === 'C') {
      clear()
    } else if (btn === '+/-') {
      handlePlusMinus()
      // 如果有运算符，更新表达式
      if (operator.value && previousValue.value !== null && !expression.value.endsWith('=')) {
        expression.value = `${previousValue.value} ${operator.value} ${display.value}`
      }
    } else if (btn === '%') {
      handlePercent()
      // 如果有运算符，更新表达式
      if (operator.value && previousValue.value !== null && !expression.value.endsWith('=')) {
        expression.value = `${previousValue.value} ${operator.value} ${display.value}`
      }
    }
  }

  return {
    display,
    expression,
    handleClick
  }
}

