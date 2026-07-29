Esta skill ativa quando a tarefa envolve construir elementos 3D, cenas WebGL,
visualizações interativas ou qualquer material gráfico que precise do
[three.js](https://github.com/mrdoob/three.js) (v0.185.0, licença MIT).

## O que está disponível

A biblioteca já está vendorizada neste repositório — não é necessário clonar
ou baixar nada da internet:

- `skills/assets/threejs/three.module.js` — núcleo do three.js (ES module).
- `skills/assets/threejs/OrbitControls.js` — controle de câmera orbital
  (import extra usado com frequência em cenas 3D interativas).
- `skills/assets/threejs/LICENSE` — licença MIT original do three.js.

Ambos os arquivos usam import ESM puro (`import * as THREE from 'three'`),
então uma página HTML que os use precisa de um *import map* apontando o
especificador `"three"` para o arquivo local.

## Como usar em uma página HTML autocontida

```html
<script type="importmap">
{
  "imports": {
    "three": "./three.module.js",
    "three/addons/controls/OrbitControls.js": "./OrbitControls.js"
  }
}
</script>
<script type="module">
  import * as THREE from 'three';
  import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  document.body.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  camera.position.z = 5;

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
</script>
```

Se o conteúdo 3D for publicado como Artifact (via ferramenta `Artifact`), os
artifacts precisam ser autocontidos (sem CDN externo) — inline o conteúdo dos
arquivos vendorizados diretamente no HTML (ex.: como `data:` URI ou dentro de
uma tag `<script type="module">`) em vez de referenciar `unpkg.com` ou
`cdn.jsdelivr.net`.

## Atualizando a versão vendorizada

Para atualizar o three.js vendorizado, clone o repositório oficial com
profundidade rasa, copie apenas os arquivos de build/exemplo necessários
(nunca o histórico completo) e substitua os arquivos em
`skills/assets/threejs/`:

```bash
git clone --depth=1 https://github.com/mrdoob/three.js.git /tmp/three.js
cp /tmp/three.js/build/three.module.js skills/assets/threejs/
cp /tmp/three.js/examples/jsm/controls/OrbitControls.js skills/assets/threejs/
cp /tmp/three.js/LICENSE skills/assets/threejs/
rm -rf /tmp/three.js
```
