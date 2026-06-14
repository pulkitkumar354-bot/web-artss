
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const canvas = document.querySelector("#canvas");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x06071c);

const camera = new THREE.PerspectiveCamera(
	45,
	window.innerWidth / window.innerHeight,
	0.1,
	1000
);

const renderer = new THREE.WebGLRenderer({
	canvas,
	antialias: true,
	alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
scene.add(ambientLight);

const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x3a4253, 1.5);
scene.add(hemisphereLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2.2);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

const fillLight = new THREE.DirectionalLight(0xfff2dd, 0.9);
fillLight.position.set(-4, 3, -5);
scene.add(fillLight);



const loader = new GLTFLoader();
loader.load(
    "./text/room2.glb",
    (gltf) => {
        const model = gltf.scene;
        scene.add(model);

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z);
        const fitHeightDistance = maxDim / (2 * Math.tan((Math.PI * camera.fov) / 360));
        const fitWidthDistance = fitHeightDistance / camera.aspect;
        const distance = Math.max(fitHeightDistance, fitWidthDistance) * 1.35;

        camera.position.set(260, 900, 700);
        camera.lookAt(center); // 👈 add this
        camera.near = Math.max(distance / 100, 0.01);
        camera.far = distance * 100;
        camera.updateProjectionMatrix();
        model.position.set(0, 50, 0);
		gsap.fromTo(camera.position,
            { x: 260, y: 900, z: 700},   // from
            {
               x: 600, y: 900, z: 350,     // to (your original position)
                ease: "none",
                scrollTrigger: {
                    trigger: "body",
                    start: "top top",
                    end: "10% top",
                    scrub: 1,
                    
                },
                onUpdate: () => camera.lookAt(center),
            }
        );
        gsap.fromTo(camera.position,
            {x: 600, y: 900, z: 350},   // from
            {
               x: 0, y: 900, z: 600,     // to (your original position)
                ease: "none",
                scrollTrigger: {
                    trigger: "body",
                    start: "30% top",
                    end: "40% top",
                    scrub: 1,
                    
                },
                onUpdate: () => camera.lookAt(center),
            }
        );
        gsap.fromTo(camera.position,
            {x: 0, y: 900, z: 600},   // from
            {
               x: 600, y: 1100, z: 500,     // to (your original position)
                ease: "none",
                scrollTrigger: {
                    trigger: "body",
                    start: "42% top",
                    end: "bottom bottom",
                    scrub: 1,
                    
                },
                onUpdate: () => camera.lookAt(center),
            }
        );
    },
    undefined,
    (error) => console.error("Failed to load model", error)
);


window.addEventListener("resize", () => {
	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});


function animate() {
	requestAnimationFrame(animate);
	
	renderer.render(scene, camera);
}

animate();

gsap.from(".hero", {
x: -200,
  opacity: 0,
  duration: 3,
  ease: "power3.out"
});

gsap.from(".text-foot", {
x: 200,
  opacity: 0,
  duration: 3,
  ease: "power3.out"
});

gsap.from(".head-text", {
y: -200,
  opacity: 0,
  duration: 2,
  ease: "power3.out"
});


// Add this instead
gsap.fromTo(".feature-card",
    // FROM
    { y: 0, opacity: 5},
    // TO
    {
        y: 0,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".features",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,       // 👈 makes it reverse on scroll up
              // remove after testing
        }
    }
);

gsap.fromTo(".hero",
    // FROM
    { y: -400, opacity: 2},
    // TO
    {
        y: 0,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
            trigger: ".features",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,       // 👈 makes it reverse on scroll up
              // remove after testing
        }
    }
);

gsap.fromTo(".text-foot",
    // FROM
    { y: -400, opacity: 2},
    // TO
    {
        y: 0,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
            trigger: ".features",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,       // 👈 makes it reverse on scroll up
              // remove after testing
        }
    }
);

gsap.fromTo(".scroll-section ,.proj-main",{
    opacity:0,
    x:-2000,
},
    {
        opacity:1,
        delay:2,
        x:0,
        scrollTrigger:{
            trigger:".projects",
            start:"top top",
            end:"top 30%",
            scrub:1,
        }
    }
)

gsap.fromTo(".scroll-third",{
    opacity:0,
},
       {
        opacity:1,
        scrollTrigger:{
           trigger: ".scroll-third",
           start:"top 30%",
           end:"40% top"
        }
       }
)