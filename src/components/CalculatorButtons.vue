<template>
  <div class="grid grid-cols-4 gap-3 mt-4">
    <button
      v-for="btn in buttons"
      :key="btn"
      @click="$emit('buttonClick', btn)"
      class="text-white text-3xl h-20 rounded-lg"
      :class="getButtonClass(btn)"
    >
      {{ btn }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  buttons: string[]
  getButtonClass: (btn: string) => string
}>()

defineEmits<{
  buttonClick: [btn: string]
}>()
</script>

