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
			<div class="box">
				<div class="back"></div>
				<div class="bottom"></div>			
				<div class="left"></div>
				<div class="spliter1"></div>
				<div class="spliter2"></div>
				<div class="spliter3"></div>
				<div class="right"></div>
				<div class="front"></div>
			</div>			
		</div>
</template>

<style scoped>
	.bookshelf{
		position: relative;
		width: 43em;
		height: 25em;
		/* background-color: #1a1212; */		
		/* box-shadow: 0 0 10px rgba(0,0,0,0.3); */
		overflow: hidden;
		
		
	}
	.bookshelf .box{
	    width: 100em;
		height: 25em;
		perspective:130em;
	}
	.bookshelf .box .left{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
		top: 0;
	}
	.bookshelf .box .spliter1{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
		margin-left: 10em;
		top: 0;
	}
	.bookshelf .box .spliter2{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
		margin-left: 20em;
		top: 0;		
	}
	.bookshelf .box .spliter3{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg);
		margin-left: 30em;
		top: 0;		
	}
	.bookshelf .box .right{
		position:absolute;
		width: 30em;
		height: 25em;
		background-color: #474747;
		transform-origin: 0 0;
		transform: rotate3d(0,1,0,90deg) ;
		margin-left: 40em;
		top: 0;
	}
	.bookshelf .box .bottom{
		width: 40em;
		height: 30em;
		background-color: #515151;
		border-radius: 20px;
		position: absolute;
		bottom: 0;
		transform-origin: 100% 100%;
		transform: rotate3d(1,0,0,90deg);
	}
	.bookshelf .box .back{
		width: 40em;
		height: 25em;
		background-color: #767272;
		/* border-radius: 20px; */
		transform: translateZ(-30em);
		
	}
	.bookshelf .box .front{
		width: 40em;
		height: 8em;
		background-color: #515151;
		
		position: absolute;
		bottom: 0;
		/* transform-origin: 100% 100%; */
		/* transform: rotate3d(1,0,0,90deg); */
	}
	
	
</style>