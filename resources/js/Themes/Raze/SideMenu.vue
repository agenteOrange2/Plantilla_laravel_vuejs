<script setup lang="ts">
import '@/assets/css/vendors/simplebar.css';
import '@/assets/css/themes/raze.css';
import SimpleBar from 'simplebar';
import { watch, reactive, ref, computed, onMounted, provide } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ActivitiesPanel from '@/components/ActivitiesPanel';
import Breadcrumb from '@/components/Base/Breadcrumb';
import { Menu } from '@/components/Base/Headless';
import Lucide from '@/components/Base/Lucide';
import NotificationsPanel from '@/components/NotificationsPanel';
import { forceActiveMenu, nestedMenu, linkTo, enter, leave } from './side-menu';
import type { ProvideForceActiveMenu, Route, FormattedMenu } from './side-menu';
import QuickSearch from '@/components/QuickSearch';
import SwitchAccount from '@/components/SwitchAccount';
import users from '@/fakers/users';
import { useCompactMenuStore } from '@/stores/compact-menu';
import { useMenuStore } from '@/stores/menu';

const compactMenu = useCompactMenuStore();
const setCompactMenu = (val: boolean) => {
    compactMenu.setCompactMenu(val);
};
const quickSearch = ref(false);
const setQuickSearch = (value: boolean) => {
    quickSearch.value = value;
};

const switchAccount = ref(false);
const setSwitchAccount = (value: boolean) => {
    switchAccount.value = value;
};

const notificationsPanel = ref(false);
const setNotificationsPanel = (value: boolean) => {
    notificationsPanel.value = value;
};

const activitiesPanel = ref(false);
const setActivitiesPanel = (value: boolean) => {
    activitiesPanel.value = value;
};

const compactMenuOnHover = ref(false);
const activeMobileMenu = ref(false);
const route: Route = useRoute();
const router = useRouter();
const formattedMenu = reactive<Array<FormattedMenu | string>>([]);
const setFormattedMenu = (
    computedFormattedMenu: Array<FormattedMenu | string>,
) => {
    Object.assign(formattedMenu, computedFormattedMenu);
};
const menuStore = useMenuStore();
const menu = computed(() => nestedMenu(menuStore.value, route));

provide<ProvideForceActiveMenu>('forceActiveMenu', (pageName: string) => {
    forceActiveMenu(route, pageName);
    setFormattedMenu(menu.value);
});

const scrollableRef = ref<HTMLDivElement>();

const toggleCompactMenu = (event: MouseEvent) => {
    event.preventDefault();
    setCompactMenu(!compactMenu.value);
};

const compactLayout = () => {
    if (window.innerWidth <= 1600) {
        setCompactMenu(true);
    }
};

const requestFullscreen = () => {
    const el = document.documentElement;
    if (el.requestFullscreen) {
        el.requestFullscreen();
    }
};

watch(menu, () => {
    setFormattedMenu(menu.value);
});

watch(
    computed(() => route.path),
    () => {
        delete route.forceActiveMenu;
    },
);

onMounted(() => {
    if (scrollableRef.value) {
        new SimpleBar(scrollableRef.value);
    }

    setFormattedMenu(menu.value);

    compactLayout();

    window.onresize = () => {
        compactLayout();
    };
});
</script>

<template>
    <div
        :class="[
            'raze',
            'before:fixed before:top-0 before:h-screen before:w-full before:bg-linear-to-b before:from-slate-100 before:to-slate-50 before:content-[\'\']',
        ]"
    >
        <div
            :class="[
                'side-menu group fixed top-0 left-0 z-50 shadow-xl transition-[margin] duration-300 xl:ml-0 xl:shadow-none',
                'after:fixed after:inset-0 after:bg-black/80 after:content-[\'\'] after:xl:hidden',
                { 'side-menu--collapsed': compactMenu.value },
                { 'side-menu--on-hover': compactMenuOnHover },
                { 'ml-0 after:block': activeMobileMenu },
                { '-ml-[275px] after:hidden': !activeMobileMenu },
            ]"
        >
            <div
                :class="[
                    'fixed z-50 ml-[275px] h-10 w-10 items-center justify-center xl:hidden',
                    { flex: activeMobileMenu },
                    { hidden: !activeMobileMenu },
                ]"
            >
                <a
                    href=""
                    @click="
                        (event) => {
                            event.preventDefault();
                            activeMobileMenu = false;
                        }
                    "
                    class="mt-5 ml-5"
                >
                    <Lucide icon="X" class="h-8 w-8 text-white" />
                </a>
            </div>
            <div
                :class="[
                    'relative z-20 flex h-screen w-[275px] flex-col overflow-hidden bg-linear-to-b from-theme-1 to-theme-2 transition-[width] duration-300 xl:rounded-[0_1.2rem_1.2rem_0/0_1.7rem_1.7rem_0] group-[.side-menu--collapsed]:xl:w-[91px] group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-[275px] group-[.side-menu--collapsed.side-menu--on-hover]:xl:shadow-[6px_0_12px_-4px_#0000000f]',
                    'after:absolute after:inset-0 after:-mr-4 after:bg-texture-white after:bg-contain after:bg-fixed after:bg-[center_-20rem] after:bg-no-repeat after:content-[\'\']',
                ]"
                @mouseover="
                    (event) => {
                        event.preventDefault();
                        compactMenuOnHover = true;
                    }
                "
                @mouseleave="
                    (event) => {
                        event.preventDefault();
                        compactMenuOnHover = false;
                    }
                "
            >
                <div
                    class="relative z-10 hidden h-[65px] w-[275px] flex-none items-center overflow-hidden px-5 duration-300 xl:flex group-[.side-menu--collapsed]:xl:w-[91px] group-[.side-menu--collapsed.side-menu--on-hover]:xl:w-[275px]"
                >
                    <a
                        href=""
                        class="flex items-center transition-[margin] duration-300 group-[.side-menu--collapsed]:xl:ml-2 group-[.side-menu--collapsed.side-menu--on-hover]:xl:ml-0"
                    >
                        <div
                            class="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/[0.08] transition-transform ease-in-out group-[.side-menu--collapsed.side-menu--on-hover]:xl:-rotate-180"
                        >
                            <div
                                class="relative h-[16px] w-[16px] -rotate-45 [&_div]:bg-white"
                            >
                                <div
                                    class="absolute inset-y-0 left-0 my-auto h-[75%] w-[21%] rounded-full opacity-50"
                                ></div>
                                <div
                                    class="absolute inset-0 m-auto h-[120%] w-[21%] rounded-full"
                                ></div>
                                <div
                                    class="absolute inset-y-0 right-0 my-auto h-[75%] w-[21%] rounded-full opacity-50"
                                ></div>
                            </div>
                        </div>
                        <div
                            class="ml-3.5 font-medium text-white transition-opacity group-[.side-menu--collapsed]:xl:opacity-0 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100"
                        >
                            RAZE
                        </div>
                    </a>
                    <a
                        href=""
                        @click="toggleCompactMenu"
                        class="ml-auto hidden h-[20px] w-[20px] items-center justify-center rounded-full border border-white/40 text-white transition-[opacity,transform] hover:bg-white/5 3xl:flex group-[.side-menu--collapsed]:xl:rotate-180 group-[.side-menu--collapsed]:xl:opacity-0 group-[.side-menu--collapsed.side-menu--on-hover]:xl:opacity-100"
                    >
                        <Lucide
                            icon="ArrowLeft"
                            class="h-3.5 w-3.5 stroke-[1.3]"
                        />
                    </a>
                </div>
                <div
                    ref="scrollableRef"
                    :class="[
                        'z-20 h-full w-full overflow-x-hidden overflow-y-auto px-5 pb-3 [-webkit-mask-image:-webkit-linear-gradient(top,rgba(0,0,0,0),black_30px)] [&:-webkit-scrollbar]:w-0 [&:-webkit-scrollbar]:bg-transparent',
                        '[&_.simplebar-content]:p-0 [&_.simplebar-track.simplebar-vertical]:mr-0.5 [&_.simplebar-track.simplebar-vertical]:w-[10px] [&_.simplebar-track.simplebar-vertical_.simplebar-scrollbar]:before:bg-slate-400/30',
                    ]"
                >
                    <ul class="scrollable">
                        <!-- BEGIN: First Child -->
                        <template v-for="(menu, menuKey) in formattedMenu">
                            <li
                                v-if="typeof menu === 'string'"
                                class="side-menu__divider"
                                :key="'divider-' + menuKey"
                            >
                                {{ menu }}
                            </li>
                            <li v-else :key="menuKey">
                                <a
                                    href=""
                                    :class="[
                                        'side-menu__link',
                                        {
                                            'side-menu__link--active':
                                                menu.active,
                                        },
                                        {
                                            'side-menu__link--active-dropdown':
                                                menu.activeDropdown,
                                        },
                                    ]"
                                    @click="
                                        (event: MouseEvent) => {
                                            event.preventDefault();
                                            linkTo(menu, router);
                                            setFormattedMenu([
                                                ...formattedMenu,
                                            ]);
                                        }
                                    "
                                >
                                    <Lucide
                                        :icon="menu.icon"
                                        class="side-menu__link__icon"
                                    />
                                    <div class="side-menu__link__title">
                                        {{ menu.title }}
                                    </div>
                                    <div
                                        v-if="menu.badge"
                                        class="side-menu__link__badge"
                                    >
                                        {{ menu.badge }}
                                    </div>
                                    <Lucide
                                        v-if="menu.subMenu"
                                        icon="ChevronDown"
                                        class="side-menu__link__chevron"
                                    />
                                </a>
                                <!-- BEGIN: Second Child -->
                                <Transition @enter="enter" @leave="leave">
                                    <ul
                                        v-if="
                                            menu.subMenu && menu.activeDropdown
                                        "
                                    >
                                        <li
                                            v-for="(
                                                subMenu, subMenuKey
                                            ) in menu.subMenu"
                                            :key="subMenuKey"
                                        >
                                            <a
                                                href=""
                                                :class="[
                                                    'side-menu__link',
                                                    {
                                                        'side-menu__link--active':
                                                            subMenu.active,
                                                    },
                                                    {
                                                        'side-menu__link--active-dropdown':
                                                            subMenu.activeDropdown,
                                                    },
                                                ]"
                                                @click="
                                                    (event: MouseEvent) => {
                                                        event.preventDefault();
                                                        linkTo(subMenu, router);
                                                        setFormattedMenu([
                                                            ...formattedMenu,
                                                        ]);
                                                    }
                                                "
                                            >
                                                <Lucide
                                                    :icon="subMenu.icon"
                                                    class="side-menu__link__icon"
                                                />
                                                <div
                                                    class="side-menu__link__title"
                                                >
                                                    {{ subMenu.title }}
                                                </div>
                                                <div
                                                    v-if="subMenu.badge"
                                                    class="side-menu__link__badge"
                                                >
                                                    {{ subMenu.badge }}
                                                </div>
                                                <Lucide
                                                    v-if="subMenu.subMenu"
                                                    icon="ChevronDown"
                                                    class="side-menu__link__chevron"
                                                />
                                            </a>
                                            <!-- BEGIN: Third Child -->
                                            <Transition
                                                @enter="enter"
                                                @leave="leave"
                                            >
                                                <ul
                                                    v-if="
                                                        subMenu.subMenu &&
                                                        subMenu.activeDropdown
                                                    "
                                                >
                                                    <li
                                                        v-for="(
                                                            lastSubMenu,
                                                            lastSubMenuKey
                                                        ) in subMenu.subMenu"
                                                        :key="lastSubMenuKey"
                                                    >
                                                        <a
                                                            href=""
                                                            :class="[
                                                                'side-menu__link',
                                                                {
                                                                    'side-menu__link--active':
                                                                        lastSubMenu.active,
                                                                },
                                                                {
                                                                    'side-menu__link--active-dropdown':
                                                                        lastSubMenu.activeDropdown,
                                                                },
                                                            ]"
                                                            @click="
                                                                (
                                                                    event: MouseEvent,
                                                                ) => {
                                                                    event.preventDefault();
                                                                    linkTo(
                                                                        lastSubMenu,
                                                                        router,
                                                                    );
                                                                    setFormattedMenu(
                                                                        [
                                                                            ...formattedMenu,
                                                                        ],
                                                                    );
                                                                }
                                                            "
                                                        >
                                                            <Lucide
                                                                :icon="
                                                                    lastSubMenu.icon
                                                                "
                                                                class="side-menu__link__icon"
                                                            />
                                                            <div
                                                                class="side-menu__link__title"
                                                            >
                                                                {{
                                                                    lastSubMenu.title
                                                                }}
                                                            </div>
                                                            <div
                                                                v-if="
                                                                    lastSubMenu.badge
                                                                "
                                                                class="side-menu__link__badge"
                                                            >
                                                                {{
                                                                    lastSubMenu.badge
                                                                }}
                                                            </div>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </Transition>
                                            <!-- END: Third Child -->
                                        </li>
                                    </ul>
                                </Transition>
                                <!-- END: Second Child -->
                            </li>
                        </template>
                        <!-- END: First Child -->
                    </ul>
                </div>
            </div>
            <div
                :class="[
                    'fixed inset-x-0 top-0 mt-3.5 h-[65px] transition-[margin] duration-100 xl:ml-[275px] group-[.side-menu--collapsed]:xl:ml-[90px]',
                    'before:absolute before:inset-x-0 before:top-0 before:mx-5 before:-mt-[15px] before:h-[20px] before:backdrop-blur before:content-[\'\']',
                ]"
            >
                <div
                    class="box absolute inset-x-0 mx-5 h-full before:absolute before:inset-x-4 before:top-0 before:z-[-1] before:mx-auto before:mt-3 before:h-full before:rounded-lg before:border before:border-slate-200 before:bg-slate-50 before:shadow-sm before:content-[''] before:dark:border-darkmode-500/60 before:dark:bg-darkmode-600/70"
                >
                    <div class="flex h-full w-full items-center px-5">
                        <div class="flex items-center gap-1 xl:hidden">
                            <a
                                href=""
                                @click="
                                    (event) => {
                                        event.preventDefault();
                                        activeMobileMenu = true;
                                    }
                                "
                                class="rounded-full p-2 hover:bg-slate-100"
                            >
                                <Lucide
                                    icon="AlignJustify"
                                    class="h-[18px] w-[18px]"
                                />
                            </a>
                            <a
                                href=""
                                class="rounded-full p-2 hover:bg-slate-100"
                                @click="
                                    (event) => {
                                        event.preventDefault();
                                        quickSearch = true;
                                    }
                                "
                            >
                                <Lucide
                                    icon="Search"
                                    class="h-[18px] w-[18px]"
                                />
                            </a>
                        </div>
                        <!-- BEGIN: Breadcrumb -->
                        <Breadcrumb class="hidden flex-1 xl:block">
                            <Breadcrumb.Link to="/">App</Breadcrumb.Link>
                            <Breadcrumb.Link to="/">Dashboards</Breadcrumb.Link>
                            <Breadcrumb.Link to="/" :active="true">
                                Analytics
                            </Breadcrumb.Link>
                        </Breadcrumb>
                        <!-- END: Breadcrumb -->
                        <!-- BEGIN: Search -->
                        <div
                            class="relative hidden flex-1 justify-center xl:flex"
                            @click="
                                (event) => {
                                    event.preventDefault();
                                    quickSearch = true;
                                }
                            "
                        >
                            <div
                                class="flex w-[350px] cursor-pointer items-center rounded-[0.5rem] border bg-slate-50 px-3.5 py-2 text-slate-400 transition-colors hover:bg-slate-100"
                            >
                                <Lucide
                                    icon="Search"
                                    class="h-[18px] w-[18px]"
                                />
                                <div class="mr-auto ml-2.5">
                                    Quick search...
                                </div>
                                <div>⌘K</div>
                            </div>
                        </div>
                        <QuickSearch
                            :quickSearch="quickSearch"
                            :setQuickSearch="setQuickSearch"
                        />
                        <!-- END: Search -->
                        <!-- BEGIN: Notification & User Menu -->
                        <div class="flex flex-1 items-center">
                            <div class="ml-auto flex items-center gap-1">
                                <a
                                    href=""
                                    class="rounded-full p-2 hover:bg-slate-100"
                                    @click="
                                        (e) => {
                                            e.preventDefault();
                                            activitiesPanel = true;
                                        }
                                    "
                                >
                                    <Lucide
                                        icon="LayoutGrid"
                                        class="h-[18px] w-[18px]"
                                    />
                                </a>
                                <!-- <a href="" class="p-2 rounded-full hover:bg-slate-100">
                    <Lucide icon="Moon" class="w-[18px] h-[18px]" />
                  </a> -->
                                <a
                                    href=""
                                    class="rounded-full p-2 hover:bg-slate-100"
                                    @click="
                                        (e) => {
                                            e.preventDefault();
                                            requestFullscreen();
                                        }
                                    "
                                >
                                    <Lucide
                                        icon="Expand"
                                        class="h-[18px] w-[18px]"
                                    />
                                </a>
                                <a
                                    href=""
                                    class="rounded-full p-2 hover:bg-slate-100"
                                    @click="
                                        (e) => {
                                            e.preventDefault();
                                            notificationsPanel = true;
                                        }
                                    "
                                >
                                    <Lucide
                                        icon="Bell"
                                        class="h-[18px] w-[18px]"
                                    />
                                </a>
                            </div>
                            <Menu class="ml-5">
                                <Menu.Button
                                    class="image-fit h-[36px] w-[36px] overflow-hidden rounded-full border-[3px] border-slate-200/70"
                                >
                                    <img
                                        alt="Tailwise - Admin Dashboard Template"
                                        :src="users.fakeUsers()[0].photo"
                                    />
                                </Menu.Button>
                                <Menu.Items class="mt-1 w-56">
                                    <Menu.Item
                                        @click="
                                            () => {
                                                switchAccount = true;
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="ToggleLeft"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Switch Account
                                    </Menu.Item>
                                    <Menu.Divider />
                                    <Menu.Item
                                        @click="
                                            () => {
                                                router.push({
                                                    name: 'settings',
                                                    query: {
                                                        page: 'connected-services',
                                                    },
                                                });
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="Settings"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Connected Services
                                    </Menu.Item>
                                    <Menu.Item
                                        @click="
                                            () => {
                                                router.push({
                                                    name: 'settings',
                                                    query: {
                                                        page: 'email-settings',
                                                    },
                                                });
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="Inbox"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Email Settings
                                    </Menu.Item>
                                    <Menu.Item
                                        @click="
                                            () => {
                                                router.push({
                                                    name: 'settings',
                                                    query: { page: 'security' },
                                                });
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="Lock"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Reset Password
                                    </Menu.Item>
                                    <Menu.Divider />
                                    <Menu.Item
                                        @click="
                                            () => {
                                                router.push({
                                                    name: 'settings',
                                                });
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="Users"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Profile Info
                                    </Menu.Item>
                                    <Menu.Item
                                        @click="
                                            () => {
                                                router.push({
                                                    name: 'settings',
                                                    query: { page: 'security' },
                                                });
                                            }
                                        "
                                    >
                                        <Lucide
                                            icon="Power"
                                            class="mr-2 h-4 w-4"
                                        />
                                        Logout
                                    </Menu.Item>
                                </Menu.Items>
                            </Menu>
                        </div>
                        <ActivitiesPanel
                            :activitiesPanel="activitiesPanel"
                            :setActivitiesPanel="setActivitiesPanel"
                        />
                        <NotificationsPanel
                            :notificationsPanel="notificationsPanel"
                            :setNotificationsPanel="setNotificationsPanel"
                        />
                        <SwitchAccount
                            :switchAccount="switchAccount"
                            :setSwitchAccount="setSwitchAccount"
                        />
                        <!-- END: Notification & User Menu -->
                    </div>
                </div>
            </div>
        </div>
        <div
            :class="[
                'relative z-20 px-5 pt-[56px] pb-16 transition-[margin,width] duration-100',
                { 'xl:ml-[275px]': !compactMenu.value },
                { 'xl:ml-[91px]': compactMenu.value },
            ]"
        >
            <div class="container mt-[65px]">
                <RouterView />
            </div>
        </div>
    </div>
</template>
