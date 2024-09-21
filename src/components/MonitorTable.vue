<script setup lang="ts">
import dayjs from 'dayjs';
import { ref } from 'vue';
import 'dayjs/locale/zh-cn';


defineProps<{
}>()

</script>

<template>
  		<div class="monitor-table">
			
			<div class="left"></div>
			<div class="right"></div>
			<div class="center"></div>
			<div class="up"></div>
		</div>
</template>

<style scoped>
	.monitor-table{
		width: 40em;
		height: 40em;
		perspective: 100em;
	}
	.monitor-table .up{
		width:40em;
		height: 30em;
		background-color: red;
		transform: rotate3d(1,0,0,70deg);
	}
	.monitor-table .center{
		position: absolute;
		background-color: blue;
		width: 40em;
		height: 30em;
		transform: rotate3d(1,0,0,70deg);
		margin-top: 2em;
	}
	.monitor-table .left{
		position: absolute;
		width:30em;
		height: 15em;
		top:15em;
		margin-left:-15em;
		background-color: green;
		transform: rotate3d(0,1,0,90deg) ;
		
	}
	.monitor-table .right{
		position: absolute;
		width:30em;
		height: 15em;
		right: 0;
		background-color: green;
		transform: rotate3d(0,1,0,90deg);
		background-color: yellow;
	}
	
	
</style>