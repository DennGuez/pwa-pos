<script setup lang="ts">
import { useRoute, RouterView } from "vue-router";
import { computed, defineAsyncComponent } from "vue";

const route = useRoute();

const layoutComponent = computed(() => {
    const layoutName = route.meta.layout || "AppLayoutDefault";
    return defineAsyncComponent(() => import(`@/layouts/${layoutName}.vue`));
});
</script>

<template>
    <component :is="layoutComponent">
        <RouterView />
    </component>
</template>
