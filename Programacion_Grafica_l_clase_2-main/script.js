
const escena = new THREE.Scene();
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);


const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;


const geometría = new THREE.PlaneGeometry(200, 100); 
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const cubo = new THREE.Mesh(geometría, material);
cubo.position.x = 200;
escena.add(cubo);

const geometríaC = new THREE.CircleGeometry(80, 90); 
const materialM = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
const circulo = new THREE.Mesh(geometríaC, materialM);
circulo.position.x = -170;
escena.add(circulo);

const geometriaD = new THREE.RingGeometry(60, 80, 60)
const materiaD = new THREE.MeshBasicMaterial({ color: 0xffff00, wireframe: true });
const anillo = new THREE.Mesh(geometriaD, materiaD);
anillo.position.x = 0;
escena.add(anillo);

function animacion() {
    requestAnimationFrame(animacion);
    cubo.rotation.z += 0.10;  
    renderizador.render(escena, camara);
    circulo.rotation.z += 0.10
    anillo.rotation.z += 0.01
}

animacion();

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});