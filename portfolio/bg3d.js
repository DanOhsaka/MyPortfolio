/**
 * Tech / CS-inclined 3D background (Three.js)
 * Glossy obsidian circuit-grid backdrop, 3D neural-network node graph,
 * and glossy compute-core polyhedra with wireframe cages, tinted by --tab-accent.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmall = window.matchMedia('(max-width: 768px)').matches;

function accentFromCss() {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--tab-accent').trim();
    return v || '#ef4444';
}

let renderer;
try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
} catch (_) {
    renderer = null;
}

if (renderer) {
    const canvas = renderer.domElement;
    canvas.className = 'bg3d';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    document.documentElement.classList.add('has-bg3d');

    renderer.setClearColor(0x050507, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.032);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 15);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const accent = new THREE.Color(accentFromCss());
    const accentTarget = accent.clone();

    // ----- 1. Glossy obsidian circuit-grid backdrop -----
    const bgUniforms = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uAccent: { value: accent },
        uMouse: { value: new THREE.Vector2(0.5, 0.6) },
        uScroll: { value: 0 }
    };

    const backdrop = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
            uniforms: bgUniforms,
            depthWrite: false,
            depthTest: false,
            vertexShader: /* glsl */`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position.xy, 0.0, 1.0);
                }
            `,
            fragmentShader: /* glsl */`
                precision highp float;
                uniform float uTime;
                uniform vec2 uRes;
                uniform vec3 uAccent;
                uniform vec2 uMouse;
                uniform float uScroll;
                varying vec2 vUv;

                float hash(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
                }

                void main() {
                    float aspect = uRes.x / uRes.y;
                    vec2 uv = vUv;
                    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

                    // Subtle glossy obsidian base gradient
                    vec3 col = mix(vec3(0.012, 0.012, 0.016), vec3(0.028, 0.028, 0.036), 1.0 - length(p) * 0.9);

                    // Scrolling tech grid
                    vec2 gUv = vec2(uv.x * aspect, uv.y + uScroll * 0.00025) * 10.0;
                    vec2 cell = floor(gUv);
                    vec2 f = fract(gUv);

                    float grid = max(
                        smoothstep(0.04, 0.0, min(f.x, 1.0 - f.x)),
                        smoothstep(0.04, 0.0, min(f.y, 1.0 - f.y))
                    );

                    // Traveling data pulse along grid lines
                    float pulse = sin(gUv.x * 0.6 - uTime * 1.4) * sin(gUv.y * 0.6 + uTime * 1.1);
                    pulse = smoothstep(0.55, 1.0, pulse);

                    // Occasional glowing circuit nodes at intersections
                    float nodeHash = hash(cell);
                    float nodeBlink = smoothstep(0.75, 1.0, sin(uTime * 1.8 + nodeHash * 20.0) * 0.5 + 0.5);
                    float corner = smoothstep(0.11, 0.0, length(f));

                    // Glossy specular sheen following cursor
                    vec2 mVec = (uv - uMouse) * vec2(aspect, 1.0);
                    float sheen = exp(-dot(mVec, mVec) * 4.5);

                    col += grid * (0.045 + pulse * 0.12) * uAccent;
                    col += corner * nodeBlink * 0.35 * uAccent;
                    col += sheen * 0.11 * mix(vec3(1.0), uAccent, 0.65);

                    // Vignette so center text stays crisp
                    float vig = smoothstep(1.35, 0.2, length(p));
                    col *= mix(0.45, 1.0, vig);

                    gl_FragColor = vec4(col, 1.0);
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }
            `
        })
    );
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -1;
    scene.add(backdrop);

    // ----- 2. 3D Neural Network / Graph Constellation -----
    const nodeCount = isSmall ? 26 : 48;
    const nodes = [];
    const nodePositions = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
        // Keep nodes mostly around the periphery and depth so hero text stays clean
        const angle = (i / nodeCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const radius = 5.2 + Math.random() * 6.5;
        const x = Math.cos(angle) * radius * 1.35;
        const y = (Math.random() - 0.5) * 11.5;
        const z = -2.5 - Math.random() * 9.0;

        nodes.push({
            home: new THREE.Vector3(x, y, z),
            pos: new THREE.Vector3(x, y, z),
            speed: 0.25 + Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2
        });

        nodePositions[i * 3] = x;
        nodePositions[i * 3 + 1] = y;
        nodePositions[i * 3 + 2] = z;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const pointsMat = new THREE.PointsMaterial({
        color: accent,
        size: 0.14,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const pointCloud = new THREE.Points(pointsGeo, pointsMat);
    scene.add(pointCloud);

    // Pre-allocate line segments for nearby graph edges
    const maxEdges = nodeCount * 4;
    const edgePositions = new Float32Array(maxEdges * 6);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    edgeGeo.setDrawRange(0, 0);
    const edgeMat = new THREE.LineBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    scene.add(edgeLines);

    // ----- 3. Glossy Compute-Core Polyhedra with Wireframe Cages -----
    const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b0b0f,
        metalness: 0.75,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.3
    });
    const wireMat = new THREE.MeshBasicMaterial({
        color: accent,
        wireframe: true,
        transparent: true,
        opacity: 0.35
    });

    const coreSpecs = [
        { geo: new THREE.IcosahedronGeometry(1.15, 0), pos: [-8.2, 3.2, -3.5] },
        { geo: new THREE.OctahedronGeometry(1.05, 0), pos: [8.4, 3.4, -4.5] },
        { geo: new THREE.BoxGeometry(1.35, 1.35, 1.35), pos: [7.6, -3.6, -3.0] },
        { geo: new THREE.DodecahedronGeometry(0.95, 0), pos: [-7.5, -3.5, -2.8] }
    ].slice(0, isSmall ? 2 : 4);

    const cores = coreSpecs.map((spec, i) => {
        const group = new THREE.Group();
        const solid = new THREE.Mesh(spec.geo, coreMat);
        const cage = new THREE.Mesh(spec.geo, wireMat);
        cage.scale.setScalar(1.18);
        group.add(solid, cage);
        group.position.set(...spec.pos);
        group.userData = {
            home: new THREE.Vector3(...spec.pos),
            spin: new THREE.Vector3(0.14 + i * 0.03, 0.22 - i * 0.02, 0.08),
            phase: i * 1.9,
            spread: 1
        };
        scene.add(group);
        return group;
    });

    const keyLight = new THREE.PointLight(accent, 45, 32, 1.5);
    keyLight.position.set(0, 4, 7);
    const fillLight = new THREE.PointLight(0xffffff, 14, 32, 1.5);
    fillLight.position.set(-7, -3, 6);
    scene.add(keyLight, fillLight, new THREE.AmbientLight(0xffffff, 0.18));

    // ----- Interaction -----
    const mouse = new THREE.Vector2(0.5, 0.6);
    const mouseTarget = mouse.clone();
    window.addEventListener('pointermove', (e) => {
        mouseTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    }, { passive: true });

    window.addEventListener('tabaccent', (e) => {
        accentTarget.set(e.detail.color);
        if (reduceMotion) renderOnce();
    });

    function resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (isSmall ? 0.65 : 0.85);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        bgUniforms.uRes.value.set(w, h);

        const spread = Math.max(0.65, Math.min(1, camera.aspect / 1.75));
        cores.forEach((g) => { g.userData.spread = spread; });
        if (reduceMotion) renderOnce();
    }
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const CONNECT_DIST = 4.6;

    function update(t) {
        accent.lerp(accentTarget, 0.07);
        keyLight.color.copy(accent);
        pointsMat.color.copy(accent);
        edgeMat.color.copy(accent);
        wireMat.color.copy(accent);

        mouse.lerp(mouseTarget, 0.05);
        bgUniforms.uTime.value = t;
        bgUniforms.uMouse.value.copy(mouse);
        bgUniforms.uScroll.value = window.scrollY;

        // Subtle camera parallax with mouse
        camera.position.x = (mouse.x - 0.5) * 1.1;
        camera.position.y = (mouse.y - 0.5) * 0.8;
        camera.lookAt(0, 0, -2);

        const scrollShift = window.scrollY * 0.0022;

        // Update neural graph nodes & edges
        const posAttr = pointsGeo.attributes.position;
        for (let i = 0; i < nodeCount; i++) {
            const n = nodes[i];
            const x = n.home.x + Math.sin(t * n.speed + n.phase) * 0.55;
            let y = n.home.y + Math.cos(t * n.speed * 0.8 + n.phase) * 0.55 + ((scrollShift * 0.7) % 12);
            if (y > 6.5) y -= 13;
            const z = n.home.z + Math.sin(t * 0.3 + n.phase) * 0.4;
            n.pos.set(x, y, z);
            posAttr.setXYZ(i, x, y, z);
        }
        posAttr.needsUpdate = true;

        let edgeCount = 0;
        const edgeAttr = edgeGeo.attributes.position;
        for (let i = 0; i < nodeCount && edgeCount < maxEdges; i++) {
            for (let j = i + 1; j < nodeCount && edgeCount < maxEdges; j++) {
                const d = nodes[i].pos.distanceTo(nodes[j].pos);
                if (d < CONNECT_DIST) {
                    const idx = edgeCount * 6;
                    edgePositions[idx] = nodes[i].pos.x;
                    edgePositions[idx + 1] = nodes[i].pos.y;
                    edgePositions[idx + 2] = nodes[i].pos.z;
                    edgePositions[idx + 3] = nodes[j].pos.x;
                    edgePositions[idx + 4] = nodes[j].pos.y;
                    edgePositions[idx + 5] = nodes[j].pos.z;
                    edgeCount++;
                }
            }
        }
        edgeGeo.setDrawRange(0, edgeCount * 2);
        edgeAttr.needsUpdate = true;

        // Update glossy compute cores
        cores.forEach((g) => {
            const d = g.userData;
            g.rotation.x = t * d.spin.x + d.phase;
            g.rotation.y = t * d.spin.y + d.phase;
            g.rotation.z = t * d.spin.z;
            g.position.x = d.home.x * d.spread + (mouse.x - 0.5) * 0.6;
            let y = d.home.y + Math.sin(t * 0.65 + d.phase) * 0.35 + ((scrollShift * 0.6) % 12);
            if (y > 6.5) y -= 13;
            g.position.y = y;
        });

        keyLight.position.x = (mouse.x - 0.5) * 12;
        keyLight.position.y = (mouse.y - 0.5) * 8 + 1;
    }

    function renderOnce() {
        accent.copy(accentTarget);
        update(3);
        renderer.render(scene, camera);
    }

    resize();

    if (reduceMotion) {
        renderOnce();
    } else {
        renderer.setAnimationLoop(() => {
            update(clock.getElapsedTime());
            renderer.render(scene, camera);
        });
    }
}
