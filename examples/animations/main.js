import * as THREE from 'three';
import { createScene } from '../../scripts/scene.js';
import { createPerspectiveCamera } from '../../scripts/camera.js';
import { createRenderer, attachRenderer, observeResize } from '../../scripts/renderer.js';
import { addAmbientLighting, addDirectionalLight } from '../../scripts/lighting.js';
import { startAnimationLoop } from '../../scripts/animation.js';

const app=document.querySelector('#app'),scene=createScene({background:0x101827});
const camera=createPerspectiveCamera({aspect:app.clientWidth/app.clientHeight,position:[4,3,6]});
const renderer=createRenderer();attachRenderer(renderer,app);observeResize(renderer,camera,app);
addAmbientLighting(scene,{intensity:.8});addDirectionalLight(scene,{intensity:2.2,position:[3,6,4]});
const group=new THREE.Group();scene.add(group);
const colors=[0x4f8cff,0x35c9a5,0xffb454,0xff6f91,0xb48cff];
colors.forEach((color,i)=>{
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(.65,.65,.65),new THREE.MeshStandardMaterial({color,roughness:.4}));
 const angle=i/colors.length*Math.PI*2;
 mesh.position.set(Math.cos(angle)*1.6,0,Math.sin(angle)*1.6);
 group.add(mesh);
});
const center=new THREE.Mesh(new THREE.SphereGeometry(.5,32,24),new THREE.MeshStandardMaterial({color:0xf2d45c}));
group.add(center);
startAnimationLoop(renderer,(dt,time)=>{group.rotation.y+=dt*.55;group.children.forEach((o,i)=>{if(i<colors.length)o.position.y=Math.sin(time*2+i)*.35;});},()=>renderer.render(scene,camera));
