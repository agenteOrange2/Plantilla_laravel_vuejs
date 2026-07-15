<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import { useThemeStore, getTheme, themes } from '@/stores/theme';
import type { Themes } from '@/stores/theme';

const route = useRoute();

const themeStore = useThemeStore();
const themeComponent = computed(() => getTheme(themeStore.theme).component);
const switchTheme = (theme: Themes['name']) => {
    useThemeStore().setTheme(theme);
};

onMounted(() => {
    const theme = route.query.theme as Themes['name'];
    if (
        route.query.theme !== undefined &&
        themes.map((theme) => theme.name).includes(theme)
    ) {
        switchTheme(theme);
    }
});
</script>

<template>
    <div>
        <ThemeSwitcher />
        <component :is="themeComponent" />
    </div>
</template>
