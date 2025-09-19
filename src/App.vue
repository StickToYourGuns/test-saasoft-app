<template>
  <div class="container py-4">
    <AccountsForm />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import AccountsForm from './components/AccountsForm.vue';

export default defineComponent({
  components: { AccountsForm },
});
</script>

<style scoped>
</style>
