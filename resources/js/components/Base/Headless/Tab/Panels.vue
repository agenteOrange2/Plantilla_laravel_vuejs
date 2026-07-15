<script setup lang="ts">
import { TabPanels as HeadlessTabPanels } from '@headlessui/vue';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PanelsProps extends /* @vue-ignore */ ExtractProps<
    typeof HeadlessTabPanels
> {}

defineProps<PanelsProps>();
</script>

<template>
    <HeadlessTabPanels as="div">
        <slot></slot>
    </HeadlessTabPanels>
</template>
