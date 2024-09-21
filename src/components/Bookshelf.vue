<script setup lang="ts">
import dayjs from 'dayjs';
import { ref } from 'vue';
import 'dayjs/locale/zh-cn';
import Phone from './Phone.vue';


defineProps<{
}>()

</script>

<template>
  		<div class="bookshelf">
			
			<div class="left"></div>
			<div class="right"></div>
			<div class="bottom"></div>
			<div class="back"></div>
		</div>
</template>

<style scoped>
	.bookshelf{
		position: relative;
		width: 100%;
		height: 100%;
		background-color: #fff;
		border-radius: 20px;
		box-shadow: 0 0 10px rgba(0,0,0,0.3);
		overflow: hidden;
	}
	.bookshelf .left{
		position: absolute;
		top: 0;
		left: 0;
		width: 20px;
		height: 100%;
		background-color: #f5f5f5;
	}
	.bookshelf .right{
		position: absolute;
		top: 0;
		right: 0;
		width: 20px;
		height: 100%;
		background-color: #f5f5f5;
	}
	.bookshelf .bottom{
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 20px;
		background-color: #f5f5f5;
	}
	.bookshelf .back{
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: #f5f5f5;
		transform: rotateY(180deg);
	}
	
	
</style>