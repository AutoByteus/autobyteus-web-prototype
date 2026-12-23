<template><EvaluationDetail :evaluation-id="String(route.params.id)" /></template>
<script setup lang="ts">
import EvaluationDetail from '~/components/evaluations/EvaluationDetail.vue'
const route = useRoute()
</script>
