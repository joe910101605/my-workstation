<script setup lang="ts">
defineProps<{
}>()

import { watch } from 'vue';
import { computed, ref,onMounted  } from 'vue';
import dayjs from 'dayjs';
import WindowsIcon from './WindowsIcon.vue';

const emit = defineEmits<{
	(e: 'startFinish', keyCodes: number[]): void
}>();

onMounted(() => {
	setTimeout(() => {
		emit('startFinish', [13]);
	}, 2000);
})

</script>

<template>
  		<div class="system-starting">			
				<WindowsIcon direction="left"/>
		</div>
</template>

<style scoped>
    	html{
			margin: 0;
			padding: 0;
			font-size: 18px;
		}
		.system-starting{
			width: 100%;
			height: 100%;
			background-color: #000;		
			
		}
		
</style>