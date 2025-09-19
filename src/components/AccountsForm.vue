<template>
    <div class="card p-4">
        <div class="d-flex align-items-center mb-3">
            <h5 class="me-3 mb-0">Учётные записи</h5>
            <button class="btn btn-outline-primary btn-sm" @click="onAdd">+</button>
        </div>

        <div class="alert alert-light small">
            Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
        </div>

        <div class="row row-cols-5 align-items-center fw-bold small mb-2 justify-content-between">
            <div class="col-4">Метки</div>
            <div class="col-2">Тип записи</div>
            <div class="col-3">Логин</div>
            <div class="col-2">Пароль</div>
            <div class="col-1"></div>
        </div>

        <transition-group name="fade">
            <AccountRow v-for="acc in accounts" :key="acc.id" :account="acc" @delete="onDelete" @save="onSave" />
            <div v-if="accounts.length === 0" class="text-muted small mt-3">
                Список пуст. Нажмите "+" чтобы добавить учетную запись.
            </div>
        </transition-group>


    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AccountRow from './AccountRow.vue'
import { useAccountsStore } from '@/stores/accounts.ts'

const store = useAccountsStore()

const accounts = computed(() => store.accounts)

function onAdd() {
    store.addEmpty()
}

function onDelete(id: string) {
    store.remove(id)
}

function onSave(updated: any) {
    store.update(updated)
}
</script>


<style scoped></style>
