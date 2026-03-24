const canvas = document.querySelector('#webgl');

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
100
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
canvas,
alpha:true,
antialias:true
});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));

/* PARTICLES */
const count = 3000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(count*3);

for(let i=0;i<count;i++){
positions[i*3]=(Math.random()-0.5)*10;
positions[i*3+1]=(Math.random()-0.5)*10;
positions[i*3+2]=(Math.random()-0.5)*10;
}
geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));

const material = new THREE.PointsMaterial({
size:0.015,
color:0xe8ff47,
transparent:true,
opacity:0.8
});

const particles = new THREE.Points(geometry,material);
scene.add(particles);

/* MOUSE */
let mouse={x:0,y:0};
window.addEventListener('mousemove',e=>{
mouse.x=(e.clientX/window.innerWidth)*2-1;
mouse.y=-(e.clientY/window.innerHeight)*2+1;
});

/* ANIMATE */
const clock=new THREE.Clock();

function animate(){
const t=clock.getElapsedTime();

particles.rotation.y=t*0.05;
particles.rotation.x=t*0.02;

camera.position.x+=(mouse.x*2-camera.position.x)*0.05;
camera.position.y+=(mouse.y*2-camera.position.y)*0.05;

renderer.render(scene,camera);
requestAnimationFrame(animate);
}
animate();

/* RESIZE */
window.addEventListener('resize',()=>{
camera.aspect=window.innerWidth/window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth,window.innerHeight);
});
