
<script setup lang="ts">
import Monitor from '../components/Monitor.vue';
import Keyboard from '../components/Keyboard.vue';
import Desk from '@/components/Desk.vue';
import Mouse from '@/components/Mouse.vue';
import System from '@/components/System.vue';
import { h, onMounted, ref } from 'vue';
import SystemDeskopItem from '@/components/SystemDeskopItem.vue';
import IconChrome from '@/components/icons/IconChrome.vue';
import IconNotepad from '@/components/icons/IconNotepad.vue';
import browserContent from '@/components/app/BrowserContent.vue';
import notebook from '@/components/Notebook.vue';
import cup from '@/components/Cup.vue';
import electricFan from '@/components/ElectricFan.vue';
import popMenu from '@/components/PopMenu.vue';
import phone from '@/components/Phone.vue';
import type { sys } from 'typescript';
import PhoneTable from '@/components/PhoneTable.vue';
import MonitorTable from '@/components/MonitorTable.vue';
import Spliter from '@/components/Spliter.vue';
import Bookshelf from '@/components/Bookshelf.vue';
import Book from '@/components/Book.vue';
import Cabinet from '@/components/Cabinet.vue';
const system = ref({} as object);
const fullScreen = ref(false);
function keyChange(keys: number[]) {
  // console.log(keys);
}

onMounted(() => {
  system.value = h(System, {fontSize: '0.5rem'});
  
  window.addEventListener('keydown', (e) => {
    console.log(e.key);
    if (e.key === 'Escape') {
      fullScreen.value = !fullScreen.value;
    }      
  })
});
const fontSizeGlobal = ref(0);

    function handleResize() {
			
			// 设置根元素的字体大小
      const fontSize=window.innerWidth / 100;
			fontSizeGlobal.value=fontSize;
			document.documentElement.style.setProperty('font-size', fontSize+'px');

		}
    
		window.onresize = handleResize;
		handleResize();

    const switchesTypes = {
      all: {
        value:true,
        name: '全部'
      },
      monitor: {
        value:true,
        name: '显示器'
      },
      monitorTable:{
        value:true,
        name: '显示器支架'
      },
      notebook: {
        value:true,
        name: '笔记本'
      },
      phone: {
        value:true,
        name: '手机'
      },
      phoneTable: {
        value:true,
        name: '手机支架'
      },
      keyboard: {
        value:true,
        name: '键盘'
      },
      cup: {
        value:true,
        name: '水杯'
      },
      fan: {
        value:true,
        name: '风扇'
      },
      spliter: {
        value:true,
        name: '分隔线'
      },
      desk: {
        value:true,
        name: '桌子'
      },
      bookshelf: {
        value:true,
        name: '书架'
      }
    };
    
    type SwitchesType = typeof switchesTypes;
    const switches=ref<SwitchesType>(switchesTypes);
        
    function handleSwitches(key:keyof SwitchesType) {
      switches.value[key].value = !switches.value[key].value;
      if(key === 'all') {
        for(const k of Object.keys(switches.value) as Array<keyof SwitchesType>) {
          if (k !== 'all') {
            switches.value[k].value = switches.value.all.value;
          }
        }
      }
      
    }
</script>
<template>
  <div class="pc" oncontextmenu="return false">
   
    <template  v-if="!fullScreen">
        
        <div class="selector">
          <template v-for="(s, key) in switches" :key="key" >            
            <div :class="`selector-item ${s.value ? 'active' : ''}`" @click="handleSwitches(key)"><span></span>{{s.name  }}</div>
          </template>
        </div>
        <div style="position: absolute;margin-top: -18.5em">
          <Spliter v-if="switches.spliter.value"/>
        </div>
        <div style="position:absolute ;margin-top: 25em;margin-left: -34em;">
          <Cabinet/>
        </div>
        <div style="position: absolute;">
          <Desk  v-if="switches.desk.value"></Desk>
        </div>
        
        <div v-if="switches.bookshelf.value" style="position: absolute;scale: 0.4;margin-left: -56em;margin-top:-5em;">;">
          <Bookshelf></Bookshelf>
        </div>
        <div v-if="switches.notebook.value" style="position: absolute;left: 4em;scale: 0.5;transform: rotateZ(-10deg);">
          <notebook v-if="system" :system-content="system"></notebook>                      
        </div>
        <div style="position: absolute;left: 12em;margin-top: 5em; ">
          <div  v-if="switches.phoneTable.value" style="position: absolute; scale: 0.56;">
            <PhoneTable/>
          </div>
          <div  v-if="switches.phone.value" style="position: absolute;margin-top: -4.65em;margin-left: 1em; scale: 0.4;
          transform:rotate3d(1, 0, 0, 40deg) rotate3d(0, 1, 0, 5deg)  rotate3d(0, 0, 1, -18deg)
          ">
            <phone :isPower="false" bgColor="#333"/>
          </div>
        </div>
        <div style="position: relative;margin-left: 14em; display: flex;align-items: flex-end; ">
            <div style="display:flex;flex-direction: column;align-items:center;justify-content: center;">
              <div v-if="switches.monitorTable.value" style="position:absolute;top:25em;scale: 0.8;">
                <monitorTable/>
              </div>
              <div v-if="switches.monitor.value"  style="margin-bottom:6em">
                <Monitor v-if="system" :system-content="system"></Monitor>
              </div>
            </div>
            <cup  v-if="switches.cup.value" />
            <electricFan  v-if="switches.fan.value" ></electricFan>
        </div>        
        <div v-if="switches.keyboard.value"  style="
          transform: rotateX(65deg);scale: 0.5;
          display: flex;
          margin-left: 15em;
          margin-top: -8em;
        ">
          <Keyboard   @change="keyChange" :full="true"></Keyboard>
          
          <div  style="width: 30em;
                      height: 20em;
                      background-color: #3d3c3c;
                      border-radius: 1.5em;
                      margin-left: 4em;
                      /* transform: rotateX('angle'); */
        ">
            <Mouse></Mouse>
          </div>
        </div>     
        
    </template>
    <template v-else>
      <System fontSize="1.5rem"></System>
    </template>
    <!-- <Bookshelf></Bookshelf> -->
    <!-- <Book></Book> -->
    
    
  </div>
</template>

<style>
/* @media (min-width: 1024px) { */
  .pc {
    
			user-select: none;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background: black; */
    /* transform-style: preserve-3d; */
		perspective:110em;
    position: relative;
    font-size: 1rem;    
    
    /* transform: rotate3d(1, 0, 0, 60deg); */
  }
/* } */
.pc .selector {
  position: absolute;
  bottom: 1em;
  left: 0;
  width: 100%;
  height: 1em;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  z-index: 999;
  font-size: 1rem;
  background-color: white;
  padding: 1em;
  
}
.pc .selector-item {
  display: flex;
  flex-direction: row;
  line-height: 1em;
  margin: 0 0.2em;
  font-size: 1rem;
  cursor: pointer;
  user-select: none;
  transition: all 0.3s;
}
.pc .selector-item:hover {
  transform: scale(1.1);
  font-size: 1.1rem;
}
.pc .selector-item span {
  width: 1em;
  height: 1em;
  background-color: #333;
}
.pc .active span {
  background-color: #02f40a;
}
</style>
