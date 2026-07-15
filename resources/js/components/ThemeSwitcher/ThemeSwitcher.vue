<script setup lang="ts">
import { ref } from 'vue';
import { Slideover } from '@/components/Base/Headless';
import Lucide from '@/components/Base/Lucide';
import { useColorSchemeStore, colorSchemes } from '@/stores/color-scheme';
import type { ColorSchemes } from '@/stores/color-scheme';
import { useThemeStore, themes } from '@/stores/theme';
import type { Themes } from '@/stores/theme';

const themeSwitcherSlideover = ref(false);
const setThemeSwitcherSlideover = (value: boolean) => {
    themeSwitcherSlideover.value = value;
};

const themeStore = useThemeStore();
const switchTheme = (theme: Themes['name']) => {
    useThemeStore().setTheme(theme);
};

const setColorSchemeClass = () => {
    const el = document.querySelectorAll('html')[0];
    el.setAttribute('class', useColorSchemeStore().colorScheme);
};
const colorSchemeStore = useColorSchemeStore();
const switchColorScheme = (colorScheme: ColorSchemes) => {
    useColorSchemeStore().setColorScheme(colorScheme);
    setColorSchemeClass();
};
setColorSchemeClass();

const imageAssets = import.meta.glob<{
    default: string;
}>('/src/assets/images/themes/*.{jpg,jpeg,png,svg}', { eager: true });
</script>

<template>
    <div>
        <Slideover
            :open="themeSwitcherSlideover"
            @close="
                () => {
                    setThemeSwitcherSlideover(false);
                }
            "
        >
            <Slideover.Panel>
                <a
                    href=""
                    class="absolute inset-y-0 right-auto left-0 my-auto -ml-[60px] flex h-8 w-8 items-center justify-center rounded-full border border-white/90 bg-white/5 text-white/90 transition-all hover:scale-105 hover:rotate-180 hover:bg-white/10 focus:outline-none sm:-ml-[105px] sm:h-14 sm:w-14"
                    @click="
                        (event: MouseEvent) => {
                            event.preventDefault();
                            setThemeSwitcherSlideover(false);
                        }
                    "
                >
                    <Lucide class="h-3 w-3 stroke-[1] sm:h-8 sm:w-8" icon="X" />
                </a>
                <Slideover.Description class="p-0">
                    <div class="flex flex-col">
                        <div class="px-8 pt-6 pb-8">
                            <div class="text-base font-medium">Templates</div>
                            <div class="mt-0.5 text-slate-500">
                                Choose your templates
                            </div>
                            <div
                                class="mt-5 grid grid-cols-2 gap-x-5 gap-y-3.5"
                            >
                                <div
                                    v-for="(theme, themeKey) in themes"
                                    :key="themeKey"
                                >
                                    <div
                                        @click="() => switchTheme(theme.name)"
                                        :class="[
                                            'box h-28 cursor-pointer bg-slate-50 p-1',
                                            {
                                                'border-2 border-theme-1/60':
                                                    themeStore.theme ==
                                                    theme.name,
                                            },
                                        ]"
                                    >
                                        <div
                                            class="h-full w-full overflow-hidden rounded-md"
                                        >
                                            <template
                                                v-if="
                                                    imageAssets[
                                                        `/src/assets/images/themes/${theme.name}.png`
                                                    ] !== undefined
                                                "
                                            >
                                                <img
                                                    class="h-full w-full"
                                                    :src="
                                                        imageAssets[
                                                            `/src/assets/images/themes/${theme.name}.png`
                                                        ].default
                                                    "
                                                />
                                            </template>
                                        </div>
                                    </div>
                                    <div
                                        class="mt-2.5 text-center text-xs capitalize"
                                    >
                                        {{ theme.name }}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="border-b border-dashed"></div>
                        <div class="px-8 pt-6 pb-8">
                            <div class="text-base font-medium">
                                Color Schemes
                            </div>
                            <div class="mt-0.5 text-slate-500">
                                Choose your color schemes
                            </div>
                            <div
                                class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:grid-cols-4"
                            >
                                <div
                                    v-for="colorScheme in colorSchemes"
                                    :key="colorScheme"
                                >
                                    <div
                                        @click="
                                            (event: MouseEvent) => {
                                                event.preventDefault();
                                                switchColorScheme(colorScheme);
                                            }
                                        "
                                        :class="[
                                            'box h-12 cursor-pointer rounded-full border-slate-300/80 bg-slate-50 p-1',
                                            {
                                                'border-2 border-theme-1/60':
                                                    colorSchemeStore.value ==
                                                    colorScheme,
                                            },
                                        ]"
                                    >
                                        <div
                                            class="h-full overflow-hidden rounded-full"
                                        >
                                            <div
                                                class="-mx-2 flex h-full items-center gap-1"
                                            >
                                                <div
                                                    :class="[
                                                        'h-[140%] w-1/2 rotate-12 bg-theme-1',
                                                        colorScheme,
                                                    ]"
                                                ></div>
                                                <div
                                                    :class="[
                                                        'h-[140%] w-1/2 rotate-12 bg-theme-2',
                                                        colorScheme,
                                                    ]"
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slideover.Description>
            </Slideover.Panel>
        </Slideover>
        <div
            class="fixed right-0 bottom-0 z-50 mr-5 mb-5 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-theme-1 text-white shadow-lg"
            @click="
                (event: MouseEvent) => {
                    event.preventDefault();
                    setThemeSwitcherSlideover(true);
                }
            "
        >
            <Lucide class="h-5 w-5 animate-spin" icon="Settings" />
        </div>
    </div>
</template>
