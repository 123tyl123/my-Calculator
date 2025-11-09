<template>
  <div class="w-full max-w-md mx-auto">
    <!-- 计算器主体 -->
    <div class="bg-gray-800 rounded-2xl shadow-lg p-6">
      <!-- 显示区域组件 -->
      <CalculatorDisplay :expression="expression" :display="display" />
      
      <!-- 按钮组件 -->
      <CalculatorButtons
        :buttons="CALCULATOR_BUTTONS"
        :get-button-class="getButtonClass"
        @button-click="handleClick"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import CalculatorDisplay from './CalculatorDisplay.vue'
import CalculatorButtons from './CalculatorButtons.vue'
import { useCalculator } from '../composables/useCalculator'
import { CALCULATOR_BUTTONS, getButtonClass } from '../utils/calculatorConfig'

const { display, expression, handleClick } = useCalculator()
</script>
