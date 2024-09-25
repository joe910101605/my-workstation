<script setup lang="ts">
import dayjs from 'dayjs';
import { ref } from 'vue';
import 'dayjs/locale/zh-cn';
import Phone from './Phone.vue';


defineProps<{
}>()

</script>

<template>
  		<div class="cabinet-drawer">		
        <div class="front"></div>
        <div class="back"></div>
        <div class="left"></div>
        <div class="right"></div>
        <div class="bottom"></div>
      </div>
</template>

<style scoped>
.cabinet-drawer {
  --width:10em;
  --height:5em;
  --deep:20em;
  --colorFront:rgb(129, 129, 128);
  --colorBack:rgb(129, 129, 128);
  --colorLeft:rgb(129, 129, 128);
  --colorRight:rgb(129, 129, 128);
  --colorUp:rgb(129, 129, 128) ;
  --colorBottom:rgb(129, 129, 128);
  
  transform-style: preserve-3d;
  perspective:110em;
  /* transform: rotate3d(1, 0, 0, -20deg) rotate3d(0, 1, 0, -30deg); */
  /* transform: rotate3d(1, 0, 0, -20deg) ; */
  /* animation: rotate 3s linear infinite; */
  transform: translate3d(4em, 2.2em, 0em);
    position: absolute;
    /* top:10.5em; */
    /* transform-origin: 50% 50%; */
    
  }
  @keyframes rotate {
      0% {        
          transform: rotate3d(1, 1, 1, 0deg);
      }
      100% {        
          transform: rotate3d(1, 1, 1, 360deg);
      }
  }
  .cabinet-drawer div{
    box-shadow: inset 0 0 2em 0.8em #00000050;
    /* border-radius: 0.1em; */
  }
.cabinet-drawer .bottom {
  width: var(--width);
  height: var(--deep);
  background-color: var(--colorBottom);
  /* position:absolute; */
  transform: rotate3d(1, 0, 0, 90deg) translate3d(0,0,calc(var(--height) * -1));  
  transform-origin: 0 0;
  box-shadow: inset 0 0 0.1em 0.1em #00000050;  
}
.cabinet-drawer .front {  
  width: calc(var(--width) * 1.2);
  height: var(--height);
  position:absolute;
  background-color: var(--colorFront);
  transform: translate3d(0 , 0 ,calc(var(--deep)*1)) translateX(calc(var(--width) * -0.1));    
  
}

.cabinet-drawer .back {  
  width: var(--width);
  height: var(--height);
  position:absolute;
  background-color: var(--colorBack);
  box-shadow: inset 0 0 0.1em 0.1em #00000050;
}

.cabinet-drawer .left {    
  width: var(--deep);
  height: var(--height);
  position:absolute;  
  background-color: var(--colorLeft);
  transform: rotate3d(0, 1, 0, 90deg)translate3d( calc(var(--deep) * -1),0 ,0);
  transform-origin: 0 0;
  /*  */
}

.cabinet-drawer .right {    
  width: var(--deep);
  height: var(--height);
  position:absolute;  
  background-color: var(--colorRight);
  transform: rotate3d(0, 1, 0, 90deg)translate3d( calc(var(--deep) * -1),0 ,calc(var(--width) * 1));
  transform-origin: 0 0;
  /*  */
}

</style>