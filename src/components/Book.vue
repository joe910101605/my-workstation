<script setup lang="ts">
import dayjs from 'dayjs';
import { ref } from 'vue';
import 'dayjs/locale/zh-cn';
import Phone from './Phone.vue';


defineProps<{
}>()

</script>

<template>
  		<div class="book">		
			<div class="up"></div>			
			<div class="front">
        <div class="text">java编程思想</div>
      </div>
			<div class="right"></div>
		</div>
</template>

<style scoped>
.book {
  /* position: relative;
  width: 200px;
  height: 300px; */
   /* transform-style: preserve-3d; */
  /*transform: rotateX(20deg) rotateY(30deg);
  transition: transform 0.5s;
  margin: 0 auto;
  margin-top: 100px; */
		perspective:110em;
}
.book .up {
  width: 1.5em;
  height: 8em;
  background-color: rgb(233, 232, 232);
  position:absolute;
  top: 0;
  left: 0;
  transform: rotate3d(1, 0, 0, 80deg)rotate3d(0,0, 1, 12deg);
  margin-top: -4.6em;
}
.book .front {  
  width: 1.9em;
  height: 8em;
  position:absolute;
  top: 0;
  left: 0;
  background-color: rgb(216, 216, 216);
  margin-left: -0.8em;
}
.book .front .text {  
  font-size: 0.8em;
  writing-mode: vertical-rl;
  padding: 2em 0.2em;
}

.book .right {    
  width: 8em;
  height: 8em;
  position:absolute;
  top: 0;
  left: 0;
  background-color: rgb(146, 146, 146);
  transform: rotate3d(0, 1, 0, 80deg)rotate3d(0,0, 1, -8deg);
  margin-left: -2.3em;
  margin-top: -0.7em;
}

</style>