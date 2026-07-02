import * as THREE from "three";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.z = 4;

// Renderer
const renderer = new THREE.WebGLRenderer({
antialias:true,
alpha:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

document.getElementById("canvas").appendChild(renderer.domElement);

// Geometry
const geometry = new THREE.IcosahedronGeometry(1.3,1);

// Material
const material = new THREE.MeshStandardMaterial({
color:0x00f5ff,
wireframe:true
});

// Mesh
const sphere = new THREE.Mesh(geometry,material);

scene.add(sphere);

// Lights
const light1 = new THREE.PointLight(0x00ffff,4);

light1.position.set(5,5,5);

scene.add(light1);

const light2 = new THREE.PointLight(0xffffff,2);

light2.position.set(-5,-5,5);

scene.add(light2);

// Mouse Effect
let mouseX=0;
let mouseY=0;

document.addEventListener("mousemove",(e)=>{

mouseX=(e.clientX/window.innerWidth-0.5)*2;
mouseY=(e.clientY/window.innerHeight-0.5)*2;

});

// Animation
function animate(){

requestAnimationFrame(animate);

sphere.rotation.x+=0.004;

sphere.rotation.y+=0.006;

sphere.rotation.y+=mouseX*0.01;

sphere.rotation.x+=mouseY*0.01;

renderer.render(scene,camera);

}

animate();

// Resize

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth,window.innerHeight);

});