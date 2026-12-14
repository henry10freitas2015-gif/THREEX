import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { createProceduralCharacter, animateWalk } from '../../scripts/skeleton.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app=document.querySelector('#app'),scene=createScene({background:0x151b2a});
const camera=createPerspectiveCamera({aspect:app.clientWidth/app.clientHeight,position:[3.5,2.8,6]});
const renderer=createRenderer();attachRenderer(renderer,app);observeResize(renderer,camera,app);
addAmbientLighting(scene,{intensity:.85});addDirectionalLight(scene,{intensity:2.4,position:[4,7,5]});
const character=createProceduralCharacter({color:0x4f8cff});scene.add(character);
scene.add(new THREE.GridHelper(10,10,0x61738c,0x34445c));
startAnimationLoop(renderer,(dt,time)=>{animateWalk(character,time);character.rotation.y=Math.sin(time*.4)*.2;},()=>renderer.render(scene,camera));
