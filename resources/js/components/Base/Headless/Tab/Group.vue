<script setup lang="ts">
import { TabGroup as HeadlessTabGroup } from '@headlessui/vue';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GroupProps extends /* @vue-ignore */ ExtractProps<
    typeof HeadlessTabGroup
> {}

defineProps<GroupProps>();
</script>

<template>
    <HeadlessTabGroup as="div">
        <slot></slot>
    </HeadlessTabGroup>
</template>
