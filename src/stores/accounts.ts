import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Account } from '@/types';

const STORAGE_KEY = 'saasoft_accounts_v1';

export const useAccountsStore = defineStore('accounts', () => {
    const accounts = ref<Account[]>([]);

    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw) as Account[];
            if (Array.isArray(parsed)) accounts.value = parsed;
        } catch (e) {
            console.warn('Не удалось загрузить accounts из localStorage', e);
        }
    }

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value));
    }

    function addEmpty() {
        const id = String(Date.now());
        const acc: Account = {
            id,
            labels: [],
            type: 'local',
            login: '',
            password: '',
        };
        accounts.value.push(acc);
        save();
        return id;
    }

    function remove(id: string) {
        accounts.value = accounts.value.filter(a => a.id !== id);
        save();
    }

    function update(updated: Account) {
        const idx = accounts.value.findIndex(a => a.id === updated.id);
        if (idx === -1) {
            accounts.value.push(updated);
        } else {
            accounts.value[idx] = { ...updated };
        }
        save();
    }

    load();

    return {
        accounts,
        load,
        save,
        addEmpty,
        remove,
        update,
    };
});
