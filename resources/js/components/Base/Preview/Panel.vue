<script setup lang="ts">
import { inject, computed } from 'vue';
import type { HTMLAttributes } from 'vue';
import type { ProvidePreview } from './Preview.vue';

export interface PanelProps extends /* @vue-ignore */ HTMLAttributes {
    type?: 'preview' | 'source';
}

const { type = 'preview' } = defineProps<PanelProps>();

const preview = inject<ProvidePreview>(
    'preview',
    computed(() => true),
);
</script>

<template>
    <div
        v-if="(type == 'preview' && preview) || (type == 'source' && !preview)"
    >
        <slot></slot>
    </div>
</template>
