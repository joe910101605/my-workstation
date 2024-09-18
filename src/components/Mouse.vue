<script setup lang="ts">
defineProps<{
}>()

import { watch } from 'vue';
import { computed, ref,onMounted  } from 'vue';

const checkedButtons = ref<number[]>([]);

function handleMouseDown(event:any){
	checkedButtons.value=[...checkedButtons.value,event.button];			
}

function handleMouseUp(event:any){
	checkedButtons.value = checkedButtons.value.filter(keyCode => keyCode !== event.button);
}

onMounted (function () {
	window.addEventListener('mousedown', handleMouseDown);
	window.addEventListener('mouseup', handleMouseUp);
})
watch(checkedButtons, (newValue, oldValue) => {
	// console.log(newValue);
})
</script>

<template>
  		<div class="mouse">
			<div class="body">
				<div class="buttons">
					<div :class="`left ${checkedButtons.includes(0) ? 'active' : ''}`"></div>
					<div :class="`wheel ${checkedButtons.includes(1) ? 'active' : ''}`"></div>
					<div :class="`right ${checkedButtons.includes(2) ? 'active' : ''}`"></div>
				</div>
				<div></div>
			</div>
		</div>
</template>

<style scoped>
    	html{
			margin: 0;
			padding: 0;
			font-size: 18px;
		}
		.mouse{
			--positionX:20%;
			--positionY:20%;
			font-size: 12px;			
			perspective:100rem;
			margin-left: var(--positionX);
            margin-top: var(--positionY);
		}
		.mouse .body{
			width: 6rem;
			height: 8rem;
			background-color: #464545;
			border-radius: 2.5rem 2.5rem 3.5rem 3.5rem;
			box-shadow: -1rem 1rem 0.5rem #000;
		}
		.mouse .body .buttons{
			display: flex;
		}
		.mouse .body .left{
			width: 2.2rem;
			height: 3rem;
			background-color: #646464;
			border-radius: 2rem 0.1rem 0.1rem 0.1rem;
			border: 1px solid  #fff;
/* 			
			left: 0.5rem;
			top: 0.5rem; */
		}
		.mouse .body .wheel{
			width: 1.7em;
			height: 2rem;
			background-color: #646464;
			margin:0.1rem;
			border: 1px solid  #fff;
		}
		.mouse .body .right{
			width: 2.2rem;
			height: 3rem;
			background-color: #646464;
			border: 1px solid  #fff;
			border-radius: 0.1rem 2rem 0.1rem 0.1rem;
		}
		.mouse .active{
			background-color: #fff !important;
		}
		
</style>