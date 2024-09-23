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
		<svg width="0" height="0">  
			<defs>  
				<mask id="myMask"  x="0" y="0" width="210" height="220">  
				<rect width="210" height="220" fill="white" />  
				<rect x="10"  y="10" width="10" height="60" fill="black" />  
				<rect x="30"  y="10" width="10" height="60" fill="black" />  
				<rect x="50"  y="10" width="10" height="60" fill="black" />  
				<rect x="70"  y="10" width="10" height="60" fill="black" />  
				<rect x="90"  y="10" width="10" height="60" fill="black" />  
				<rect x="110" y="10" width="10" height="60" fill="black" />  
				<rect x="130" y="10" width="10" height="60" fill="black" />  
				<rect x="150" y="10" width="10" height="60" fill="black" />  
				<rect x="170" y="10" width="10" height="60" fill="black" />  
				<rect x="190" y="10" width="10" height="60" fill="black" />  
				
				
				<rect x="10"  y="80" width="10" height="60" fill="black" />  
				<rect x="30"  y="80" width="10" height="60" fill="black" />  
				<rect x="50"  y="80" width="10" height="60" fill="black" />  
				<rect x="70"  y="80" width="10" height="60" fill="black" />  
				<rect x="90"  y="80" width="10" height="60" fill="black" />  
				<rect x="110" y="80" width="10" height="60" fill="black" />  
				<rect x="130" y="80" width="10" height="60" fill="black" />  
				<rect x="150" y="80" width="10" height="60" fill="black" />  
				<rect x="170" y="80" width="10" height="60" fill="black" />  
				<rect x="190" y="80" width="10" height="60" fill="black" />  
				
				<rect x="10"  y="150" width="10" height="60" fill="black" />  
				<rect x="30"  y="150" width="10" height="60" fill="black" />  
				<rect x="50"  y="150" width="10" height="60" fill="black" />  
				<rect x="70"  y="150" width="10" height="60" fill="black" />  
				<rect x="90"  y="150" width="10" height="60" fill="black" />  
				<rect x="110" y="150" width="10" height="60" fill="black" />  
				<rect x="130" y="150" width="10" height="60" fill="black" />  
				<rect x="150" y="150" width="10" height="60" fill="black" />  
				<rect x="170" y="150" width="10" height="60" fill="black" />  
				<rect x="190" y="150" width="10" height="60" fill="black" />  
				</mask>  
			</defs>  
		</svg>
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

		-webkit-clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
  		clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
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
		
		/* -webkit-mask-image: url(#myMask); */
       /* mask-image: url(#myMask);
	   mask-position: 100% 100%; */
	   
		-webkit-clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
  		clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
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
		-webkit-clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
  		clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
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
		-webkit-clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
  		clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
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
		-webkit-clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
  		clip-path: polygon(0 50%, 70% 0, 100% 0,100% 100%,  0 100%);  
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