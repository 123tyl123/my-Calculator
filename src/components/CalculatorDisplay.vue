<template>
  <div>
    <!-- 表达式显示区域 -->
    <div v-if="expression" class="bg-gray-900 text-gray-400 text-2xl text-right rounded-t-lg px-4 pt-4 pb-2 min-h-[3rem] break-all">
      {{ expression }}
    </div>
    <div v-else class="bg-gray-900 rounded-t-lg px-4 pt-4 pb-2 min-h-[3rem]"></div>
    <!-- 结果显示区域 -->
    <div class="bg-gray-900 text-white text-5xl text-right rounded-b-lg px-4 pb-4 pt-2 min-h-[5rem] break-all">
      {{ display || '0' }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  expression: string
  display: string
}>()
</script>

