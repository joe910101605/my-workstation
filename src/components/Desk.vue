<script setup lang="ts">
defineProps<{
}>()

import { computed, ref } from 'vue';

</script>

<template>
  		<div class="desk">
			<div class="legs">
				<div class="deskleg leg-back-left"></div>
				<div class="deskleg leg-back-right"></div>
				<div class="deskleg leg-front-left"></div>
				<div class="deskleg leg-front-right"></div>
			</div>
			
			<div class="desktop"></div>
		</div>
</template>

<style scoped>
    	html{
			margin: 0;
			padding: 0;
			font-size: 18px;
		}
		.desk{
			font-size: 12px;
			width: 100vw;
			height: 100vh;
			/* background-color: #313131; */
			position: relative;
			display: flex;
			justify-content: center;
			align-items: center;						
			perspective:100rem;
		}
		.desk .desktop{
			width: 100rem;
			height: 40rem;
			background-color: #d6d6d6;
			border-radius: 0.5rem;
			position: relative;
			display: flex;
			justify-content: center;
			align-items: center;
			box-shadow: -0.2rem 3rem 2rem #313131;
			transform:rotateX(60deg);
		}

		.desk .legs{
			width: 100rem;
			position: absolute;
			margin-top: 10rem;
			/* display: flex; */
		}

		.desk .deskleg{
			background-color: #d6d6d6;
			border-radius: 0.5rem;
			display: flex;
			justify-content: center;
			align-items: center;
			box-shadow: -0.1rem 2rem 1rem #313131;
			/* transform:rotateX(60deg); */
			position: absolute;
		}
		.desk .leg-back-left{
			width: 4rem;
			height: 12rem;
			left:10rem;

		}
		.desk .leg-back-right{
			width: 4rem;
			height: 12rem;
			left:85rem;
		}
		.desk .leg-front-left{
			width: 5rem;
			height: 25rem;
			left:0rem;
		}
		.desk .leg-front-right{
			width: 5rem;
			height: 25rem;
			left:95rem;

		}
	

		
</style>
