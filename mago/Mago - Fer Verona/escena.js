const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.outputEncoding = THREE.sRGBEncoding; 
renderer.toneMapping = THREE.NoToneMapping; 

const container = document.querySelector('.model-bg');
if (container) {
    container.innerHTML = ''; 
    container.appendChild(renderer.domElement);
}

const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xf5e6b8, 2);
pointLight.position.set(10, 10, 10);
scene.add(pointLight);

const loader = new THREE.GLTFLoader();
let myModel = null;
loader.load('img/ferverona.glb', (gltf) => {
    myModel = gltf.scene;
    myModel.scale.set(100, 100, 100);
    myModel.position.set(0, 0, 0); 
    scene.add(myModel);
}, undefined, (e) => console.error(e));

camera.position.z = 200;

function animate() {
    requestAnimationFrame(animate);
    if (myModel) {
        const time = performance.now() * 0.001; 
        const speed = 1.5; 
        const rotationBase = (-190 + 100) * (Math.PI / 180); 
        const amplitude = Math.PI / 4; 
        myModel.rotation.y = rotationBase + Math.sin(time * speed) * amplitude;
        myModel.rotation.x = 0.2;
        myModel.rotation.z = 0;
    }
    renderer.render(scene, camera);
}

const scroller = document.querySelector('.main-scroller');
const modelContainer = document.querySelector('.model-bg');
scroller.addEventListener('scroll', () => {
    let opacity = 1 - (scroller.scrollTop / (window.innerHeight * 0.6));
    if (opacity < 0) opacity = 0;
    modelContainer.style.opacity = opacity;
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();