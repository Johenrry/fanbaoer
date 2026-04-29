<template>
    <view class="l-liquid" :class="classes" :style="[styles]">
        <view class="l-liquid__inner" :style="[innerStyle]">
            <view class="l-liquid__waves" :style="[wavesStyle]">
                <view class="wave" :style="[waveStyle]"></view>
                <view class="wave two" :style="[waveStyle]"></view>
            </view>
        </view>
        <view class="l-liquid__value">
            <slot></slot>
        </view>
    </view>
</template>

<script lang="ts">
import { computed, ref, watch, defineComponent } from 'vue';
import LiquidProps from './props';

const name = 'l-liquid';

export default defineComponent({
    name,
    props: LiquidProps,
    emits: ['update:current'],
    
    setup(props, { emit }) {
        const current = ref(props.percent);

        const classes = computed(() => ({
            [name + '--outline']: props.outline
        }));

        const styles = computed(() => ({
            width: props.size,
            height: props.size,
            'border-radius': props.radius
        }));

        const innerStyle = computed(() => ({
            'border-radius': props.radius
        }));

        const wavesStyle = computed(() => ({
            '--l-liquid-percent': current.value * -1 + '%'
        }));

        const waveStyle = computed(() => ({
            background: props.waveColor
        }));

        watch(() => props.percent, (newVal) => {
            current.value = newVal;
            emit('update:current', current.value);
        });

        return {
            classes,
            styles,
            innerStyle,
            wavesStyle,
            waveStyle,
            current
        };
    }
});
</script>

<style lang="scss">
@import './index';
</style>
