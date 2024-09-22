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
			<div class="spliter1"></div>
			<div class="spliter2"></div>
			<div class="spliter3"></div>
			<div class="right"></div>
			<div class="bottom"></div>
			<div class="back"></div>
		</div>
</template>

<style scoped>
	.bookshelf{
		position: relative;
		width: 40em;
		height: 25em;
		/* background-color: #1a1212; */
		border-radius: 20px;
		box-shadow: 0 0 10px rgba(0,0,0,0.3);
		overflow: hidden;
		perspective:110em;
	}
	.bookshelf .left{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
	}
	.bookshelf .spliter1{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #515151;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
		margin-left: 10em;
	}
	.bookshelf .spliter2{
		position:absolute;
		
	}
	.bookshelf .right{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg) ;
		margin-left: 40em;
	}
	.bookshelf .bottom{
		width: 40em;
		height: 30em;
		background-color: #515151;
		border-radius: 20px;
		position: absolute;
		bottom: 0;
		transform-origin: 100% 100%;
		transform: rotate3d(1,0,0,80deg);
	}
	.bookshelf .back{
		width: 40em;
		height: 20em;
		background-color: #767272;
		border-radius: 20px;
		transform: translateZ(-30em);
		
	}
	
	
</style>