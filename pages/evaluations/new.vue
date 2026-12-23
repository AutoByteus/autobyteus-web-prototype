<template><EvaluationEditor :key="String(route.query.again ?? '')" :again-id="typeof route.query.again === 'string' ? route.query.again : null" :initial-question="typeof route.query.question === 'string' ? route.query.question : ''" /></template>
<script setup lang="ts">
import EvaluationEditor from '~/components/evaluations/EvaluationEditor.vue'
const route = useRoute()
</script>
