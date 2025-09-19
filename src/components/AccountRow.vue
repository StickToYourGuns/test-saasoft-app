<template>
    <div class="row row-cols-5 align-items-start justify-content-between mb-4">
        <div class="col-4">
            <input v-model="labelsRaw" @blur="onBlurText('labels')"
                :class="['form-control', { 'is-invalid': errors.labels }]" :maxlength="50"
                placeholder="Например: dev;ops" />
            <div v-if="errors.labels" class="invalid-feedback">
                {{ errors.labels }}
            </div>
        </div>

        <div class="col-2">
            <select class="form-select" style="cursor: pointer;" v-model="type" @change="onTypeChange">
                <option value="local">Локальная</option>
                <option value="ldap">LDAP</option>
            </select>
        </div>

        <div :class="type === 'local' ? 'col-3' : 'col-5'" class="position-relative">
            <input v-model="login" @blur="onBlurText('login')" :class="['form-control', { 'is-invalid': errors.login }]"
                placeholder="Значение" />

            <transition name="fade">
                <div v-if="errors.login" class="invalid-feedback position-absolute start-10 w-100 mt-0  d-block">
                    {{ errors.login }}
                </div>
            </transition>
        </div>

        <div v-if="type === 'local'" class="col-2 position-relative">
            <div class="input-group">
                <input v-model="passwordLocal" @blur="onBlurText('password')"
                    :class="['form-control', { 'is-invalid': errors.password }]" :maxlength="100" placeholder="Пароль"
                    :type="passwordVisible ? 'text' : 'password'" />
                <button class="btn btn-outline-secondary" @click="togglePassword" type="button"
                    :title="passwordVisible ? 'Скрыть' : 'Показать'">
                    <i :class="passwordVisible ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
                </button>
            </div>

            <transition name="fade">
                <div v-if="errors.password" class="invalid-feedback position-absolute start-10 w-100 mt-0 d-block">
                    {{ errors.password }} asd
                </div>
            </transition>
        </div>

        <div class="col-1">
            <button class="btn " @click="onDelete" title="Удалить">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Account, Label } from '@/types';

interface Errors {
    labels?: string | null;
    login?: string | null;
    password?: string | null;
}

const props = defineProps<{
    account: Account
}>();

const emit = defineEmits<{
    (e: 'delete', id: string): void;
    (e: 'save', updated: Account): void;
}>();

const labelsRaw = ref<string>(props.account.labels.map(l => l.text).join('; '));
const type = ref(props.account.type);
const login = ref(props.account.login ?? '');
const passwordLocal = ref(props.account.password ?? '');
const passwordVisible = ref(false);
const errors = ref<Errors>({});

function parseLabels(input: string): Label[] {
    return input
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(s => ({ text: s }));
}

function validateField(field: 'labels' | 'login' | 'password') {
    if (field === 'labels') {
        if ((labelsRaw.value ?? '').length > 50) {
            errors.value.labels = 'Максимум 50 символов';
            return false;
        } else {
            errors.value.labels = null;
            return true;
        }
    }
    if (field === 'login') {
        const val = login.value.trim();
        if (!val) {
            errors.value.login = 'Логин обязателен';
            return false;
        }
        if (val.length > 100) {
            errors.value.login = 'Максимум 100 символов';
            return false;
        }
        errors.value.login = null;
        return true;
    }
    if (field === 'password') {
        if (type.value === 'ldap') {
            errors.value.password = null;
            return true;
        }
        const val = passwordLocal.value ?? '';
        if (!val) {
            errors.value.password = 'Пароль обязателен';
            return false;
        }
        if (val.length > 100) {
            errors.value.password = 'Максимум 100 символов';
            return false;
        }
        errors.value.password = null;
        return true;
    }
    return true;
}

function onBlurText(field: 'labels' | 'login' | 'password') {
    const ok = validateField(field);
    if (ok) save();
}

function onTypeChange() {
    if (type.value === 'ldap') {
        passwordLocal.value = '';
    }
    validateField('password');
    save();
}

function save() {
    const vLogin = validateField('login');
    const vPassword = validateField('password');
    const vLabels = validateField('labels');

    if (!vLogin || !vPassword || !vLabels) return;

    const updated: Account = {
        id: props.account.id,
        labels: parseLabels(labelsRaw.value),
        type: type.value as Account['type'],
        login: login.value.trim(),
        password: type.value === 'ldap' ? null : String(passwordLocal.value),
    };
    emit('save', updated);
}

function onDelete() {
    emit('delete', props.account.id);
}

function togglePassword() {
    passwordVisible.value = !passwordVisible.value;
}

watch(
    () => props.account,
    (next) => {
        labelsRaw.value = next.labels.map(l => l.text).join('; ');
        type.value = next.type;
        login.value = next.login ?? '';
        passwordLocal.value = next.password ?? '';
    },
    { deep: true }
);
</script>


<style scoped></style>
