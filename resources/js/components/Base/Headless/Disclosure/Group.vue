<script lang="ts">
type Variant = 'default' | 'boxed';

export interface GroupProps {
    as?: string | object;
    selectedIndex?: number;
    variant?: Variant;
}
</script>

<script setup lang="ts">
import { ref, provide, useSlots, computed } from 'vue';
import type { ComputedRef } from 'vue';

export type ProvideGroup = ComputedRef<{
    selectedIndex?: number;
    setSelectedIndex: (value: number) => void;
    variant?: Variant;
}>;

const slots = useSlots();

const {
    as = 'div',
    selectedIndex = 0,
    variant = 'default',
} = defineProps<GroupProps>();

const active = ref(selectedIndex);
const setActive = (value: number) => {
    active.value = value;
};

provide<ProvideGroup>(
    'group',
    computed(() => {
        return {
            selectedIndex: active.value,
            setSelectedIndex: setActive,
            variant: variant,
        };
    }),
);
</script>

<template>
    <component :is="as">
        <component
            v-for="(item, key) in slots.default && slots.default()"
            :is="item"
            :key="key"
            :index="key"
        />
    </component>
</template>
