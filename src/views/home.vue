<template>
  <div class="home-container">
    <div id="three-container"></div>
    <div id="gui-container"></div>
    
    <canvas id="chart-container"></canvas>
  </div>
</template>

<script>
import * as THREE from 'three';
import { GUI } from 'lil-gui';
import Chart from 'chart.js';

export default {
  name: 'Home',
  data() {
    return {
      scene: null,
      camera: null,
      renderer: null,
      clock: new THREE.Clock(),
      gui: null,
      chart: null,
      // 物理世界
      physicsWorld: {
        polyhedrons: [],
        membranes: [],
        gravity: new THREE.Vector3(0, -9.8, 0),
        viscosity: 0.01,
        timeScale: 1.0
      },
      // 交互控制
      controls: null,
      raycaster: new THREE.Raycaster(),
      mouse: new THREE.Vector2(),
      draggedObject: null,
      isDragging: false
    };
  },
  mounted() {
    this.initScene();
    this.initPhysics();
    this.initGUI();
    this.initChart();
    this.setupEventListeners();
    this.animate();
  },
  beforeDestroy() {
    this.cleanup();
  },
  methods: {
    initScene() {
      // 创建场景
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x1a1a2e);
      this.scene.fog = new THREE.Fog(0x1a1a2e, 10, 100);

      // 创建相机
      this.camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      this.camera.position.set(0, 5, 15);
      this.camera.lookAt(0, 0, 0);

      // 创建渲染器
      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      document.getElementById('three-container').appendChild(this.renderer.domElement);

      // 添加光照
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      this.scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
      directionalLight.position.set(5, 10, 5);
      directionalLight.castShadow = true;
      directionalLight.shadow.mapSize.width = 2048;
      directionalLight.shadow.mapSize.height = 2048;
      directionalLight.shadow.camera.near = 0.5;
      directionalLight.shadow.camera.far = 50;
      directionalLight.shadow.camera.left = -15;
      directionalLight.shadow.camera.right = 15;
      directionalLight.shadow.camera.top = 15;
      directionalLight.shadow.camera.bottom = -15;
      this.scene.add(directionalLight);

      // 添加地面
      const groundGeometry = new THREE.PlaneGeometry(50, 50);
      const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a3e, roughness: 0.8, metalness: 0.2 });
      const ground = new THREE.Mesh(groundGeometry, groundMaterial);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      this.scene.add(ground);

      // 添加边界
      const boundaryGeometry = new THREE.BoxGeometry(30, 30, 30, 1, 1, 1);
      const boundaryMaterial = new THREE.MeshBasicMaterial({ color: 0x3a3a4e, wireframe: true });
      const boundary = new THREE.Mesh(boundaryGeometry, boundaryMaterial);
      this.scene.add(boundary);
    },
    initPhysics() {
      // 生成初始多面体 (8-15个)
      const polyhedronCount = Math.floor(Math.random() * 8) + 8;
      for (let i = 0; i < polyhedronCount; i++) {
        this.generatePolyhedron();
      }

      // 生成柔性膜 (1-2张)
      const membraneCount = Math.floor(Math.random() * 2) + 1;
      for (let i = 0; i < membraneCount; i++) {
        this.generateMembrane();
      }
    },
    generatePolyhedron() {
      // 随机选择多面体类型
      const polyhedronTypes = ['tetrahedron', 'cube', 'octahedron', 'dodecahedron', 'icosahedron'];
      const type = polyhedronTypes[Math.floor(Math.random() * polyhedronTypes.length)];
      const radius = 0.5 + Math.random() * 1.5;
      const geometry = this.createPolyhedronGeometry(type, radius);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5),
        roughness: 0.3,
        metalness: 0.7,
        emissive: new THREE.Color().setHSL(Math.random(), 0.5, 0.3),
        emissiveIntensity: 0.1
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // 随机位置 (避免重叠)
      let position = this.getRandomPosition(radius);
      mesh.position.copy(position);

      // 随机速度
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      );

      // 物理属性
      const polyhedron = {
        mesh: mesh,
        type: type,
        radius: radius,
        mass: Math.pow(radius, 3) * 4 / 3 * Math.PI * 10, // 密度10
        velocity: velocity,
        angularVelocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5
        ),
        quaternion: new THREE.Quaternion(),
        restitution: 0.5 + Math.random() * 0.5,
        friction: 0.1,
        locked: false,
        wear: 0 // 磨损程度
      };

      this.physicsWorld.polyhedrons.push(polyhedron);
      this.scene.add(mesh);
    },
    createPolyhedronGeometry(type, radius) {
      switch (type) {
        case 'tetrahedron':
          return new THREE.TetrahedronGeometry(radius, 0);
        case 'cube':
          return new THREE.BoxGeometry(radius * 2, radius * 2, radius * 2);
        case 'octahedron':
          return new THREE.OctahedronGeometry(radius, 0);
        case 'dodecahedron':
          return new THREE.DodecahedronGeometry(radius, 0);
        case 'icosahedron':
          return new THREE.IcosahedronGeometry(radius, 0);
        default:
          return new THREE.TetrahedronGeometry(radius, 0);
      }
    },
    getRandomPosition(radius) {
      const boundary = 12;
      let position;
      let attempts = 0;

      do {
        position = new THREE.Vector3(
          (Math.random() - 0.5) * boundary * 2,
          radius + Math.random() * (boundary - radius * 2),
          (Math.random() - 0.5) * boundary * 2
        );
        attempts++;
      } while (this.checkOverlap(position, radius) && attempts < 100);

      return position;
    },
    checkOverlap(position, radius) {
      for (const polyhedron of this.physicsWorld.polyhedrons) {
        const distance = position.distanceTo(polyhedron.mesh.position);
        if (distance < radius + polyhedron.radius) {
          return true;
        }
      }
      return false;
    },
    generateMembrane() {
      // 创建柔性膜 (使用平面网格模拟)
      const width = 10;
      const height = 10;
      const segments = 20;
      const geometry = new THREE.PlaneGeometry(width, height, segments, segments);
      const material = new THREE.MeshStandardMaterial({
        color: 0x4a90e2,
        side: THREE.DoubleSide,
        roughness: 0.5,
        metalness: 0.3,
        transparent: true,
        opacity: 0.8
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(0, 5, 0);
      mesh.rotation.x = -Math.PI / 2;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // 保存原始顶点位置用于形变计算
      const originalVertices = [];
      for (let i = 0; i < geometry.vertices.length; i++) {
        originalVertices.push(geometry.vertices[i].clone());
      }

      // 膜的物理属性
      const membrane = {
        mesh: mesh,
        width: width,
        height: height,
        segments: segments,
        originalVertices: originalVertices,
        stiffness: 0.5 + Math.random() * 0.5,
        damping: 0.1,
        vertices: geometry.vertices.map(v => v.clone()),
        velocities: geometry.vertices.map(() => new THREE.Vector3(0, 0, 0))
      };

      this.physicsWorld.membranes.push(membrane);
      this.scene.add(mesh);
    },
    initGUI() {
      const guiContainer = document.getElementById('gui-container');
      this.gui = new GUI({ container: guiContainer });
      this.gui.title('物理参数控制');
      this.gui.open();

      // 环境参数
      const environmentFolder = this.gui.addFolder('环境参数');
      environmentFolder.add(this.physicsWorld.gravity, 'x', -20, 20).name('重力 X');
      environmentFolder.add(this.physicsWorld.gravity, 'y', -20, 20).name('重力 Y');
      environmentFolder.add(this.physicsWorld.gravity, 'z', -20, 20).name('重力 Z');
      environmentFolder.add(this.physicsWorld, 'viscosity', 0, 0.1).name('粘性系数');
      environmentFolder.add(this.physicsWorld, 'timeScale', 0.1, 1.0).name('时间缩放');
      environmentFolder.open();

      // 控制
      const controlsFolder = this.gui.addFolder('控制');
      controlsFolder.add(this, 'generatePolyhedron').name('生成多面体');
      controlsFolder.add(this, 'generateMembrane').name('生成柔性膜');
      controlsFolder.add(this, 'clearAll').name('清空所有');
      controlsFolder.open();

      // 批量操作
      const batchFolder = this.gui.addFolder('批量操作');
      batchFolder.add(this, 'batchSetMass').name('设置所有质量');
      batchFolder.add(this, 'batchSetRestitution').name('设置所有弹性');
      batchFolder.add(this, 'batchSetFriction').name('设置所有摩擦');
      batchFolder.add(this, 'batchLockObjects').name('锁定所有对象');
      batchFolder.add(this, 'batchUnlockObjects').name('解锁所有对象');
      batchFolder.open();
    },
    initChart() {
      const ctx = document.getElementById('chart-container').getContext('2d');
      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [],
          datasets: [
            {
              label: '总动量',
              data: [],
              borderColor: 'rgba(54, 162, 235, 1)',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              fill: true,
              lineTension: 0.1
            },
            {
              label: '总动能',
              data: [],
              borderColor: 'rgba(255, 99, 132, 1)',
              backgroundColor: 'rgba(255, 99, 132, 0.2)',
              fill: true,
              lineTension: 0.1
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [{ beginAtZero: true }],
            xAxes: [{ display: false }]
          },
          animation: { duration: 0 }
        }
      });
    },
    setupEventListeners() {
      window.addEventListener('resize', this.onWindowResize);
      this.renderer.domElement.addEventListener('mousemove', this.onMouseMove);
      this.renderer.domElement.addEventListener('mousedown', this.onMouseDown);
      this.renderer.domElement.addEventListener('mouseup', this.onMouseUp);
      this.renderer.domElement.addEventListener('wheel', this.onWheel);
    },
    onWindowResize() {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    },
    onMouseMove(event) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging && this.draggedObject) {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        const dragPoint = new THREE.Vector3();
        this.raycaster.ray.intersectPlane(dragPlane, dragPoint);
        if (dragPoint) {
          this.draggedObject.mesh.position.copy(dragPoint);
          this.draggedObject.velocity.set(0, 0, 0);
        }
      }
    },
    onMouseDown(event) {
      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.scene.children.filter(child => child.type === 'Mesh'));

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object;
        const polyhedron = this.physicsWorld.polyhedrons.find(p => p.mesh === clickedMesh);
        if (polyhedron) {
          this.isDragging = true;
          this.draggedObject = polyhedron;
        } else {
          // 检查是否点击了柔性膜
          const membrane = this.physicsWorld.membranes.find(m => m.mesh === clickedMesh);
          if (membrane) {
            this.applyPressureToMembrane(membrane, intersects[0]);
          }
        }
      }
    },
    onMouseUp(event) {
      this.isDragging = false;
      this.draggedObject = null;
    },
    onWheel(event) {
      const zoomSpeed = 0.1;
      const direction = event.deltaY > 0 ? 1 : -1;
      this.camera.position.add(this.camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(direction * zoomSpeed));
      this.camera.lookAt(0, 0, 0);
    },
    applyPressureToMembrane(membrane, intersect) {
      const geometry = membrane.mesh.geometry;
      const face = intersect.face;
      const pressureForce = new THREE.Vector3(0, -5, 0); // 向下的压力
      const pressureRadius = 2; // 压力影响范围

      // 对点击的面的三个顶点施加压力
      const vertexIndices = [face.a, face.b, face.c];
      for (const index of vertexIndices) {
        membrane.velocities[index].add(pressureForce);
      }

      // 对附近的顶点施加较小的压力，创建更真实的凹陷效果
      const clickedVertex = geometry.vertices[face.a].clone();
      for (let i = 0; i < geometry.vertices.length; i++) {
        if (!vertexIndices.includes(i)) {
          const distance = geometry.vertices[i].distanceTo(clickedVertex);
          if (distance < pressureRadius) {
            const falloff = 1 - distance / pressureRadius;
            membrane.velocities[i].add(pressureForce.clone().multiplyScalar(falloff));
          }
        }
      }
    },
    updatePhysics(deltaTime) {
      deltaTime *= this.physicsWorld.timeScale;
      const dt = Math.min(deltaTime, 0.016); // 限制最大时间步长

      // 更新多面体
      for (const polyhedron of this.physicsWorld.polyhedrons) {
        if (polyhedron.locked) continue;

        // 应用重力
        const gravityForce = this.physicsWorld.gravity.clone().multiplyScalar(polyhedron.mass);
        const acceleration = gravityForce.divideScalar(polyhedron.mass);
        polyhedron.velocity.add(acceleration.multiplyScalar(dt));

        // 应用粘性阻力
        const dragForce = polyhedron.velocity.clone().multiplyScalar(-0.5 * this.physicsWorld.viscosity * Math.PI * Math.pow(polyhedron.radius, 2) * polyhedron.velocity.length());
        const dragAcceleration = dragForce.divideScalar(polyhedron.mass);
        polyhedron.velocity.add(dragAcceleration.multiplyScalar(dt));

        // 更新位置
        polyhedron.mesh.position.add(polyhedron.velocity.clone().multiplyScalar(dt));

        // 更新旋转
        const angularAcceleration = new THREE.Vector3(0, 0, 0); // 简化处理
        polyhedron.angularVelocity.add(angularAcceleration.multiplyScalar(dt));
        const rotationQuaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(
          polyhedron.angularVelocity.x * dt,
          polyhedron.angularVelocity.y * dt,
          polyhedron.angularVelocity.z * dt
        ));
        polyhedron.quaternion.multiplyQuaternions(rotationQuaternion, polyhedron.quaternion);
        polyhedron.mesh.quaternion.copy(polyhedron.quaternion);

        // 边界碰撞
        this.handleBoundaryCollision(polyhedron);
      }

      // 更新柔性膜
      for (const membrane of this.physicsWorld.membranes) {
        this.updateMembrane(membrane, dt);
      }

      // 碰撞检测
      this.checkCollisions(dt);

      // 更新统计数据
      this.updateStats();
    },
    handleBoundaryCollision(polyhedron) {
      const boundary = 15;
      const restitution = polyhedron.restitution;

      // X轴边界
      if (polyhedron.mesh.position.x - polyhedron.radius < -boundary) {
        polyhedron.mesh.position.x = -boundary + polyhedron.radius;
        polyhedron.velocity.x *= -restitution;
        polyhedron.angularVelocity.y += (Math.random() - 0.5) * 0.1;
      } else if (polyhedron.mesh.position.x + polyhedron.radius > boundary) {
        polyhedron.mesh.position.x = boundary - polyhedron.radius;
        polyhedron.velocity.x *= -restitution;
        polyhedron.angularVelocity.y += (Math.random() - 0.5) * 0.1;
      }

      // Y轴边界
      if (polyhedron.mesh.position.y - polyhedron.radius < 0) {
        polyhedron.mesh.position.y = polyhedron.radius;
        polyhedron.velocity.y *= -restitution;
        polyhedron.angularVelocity.x += (Math.random() - 0.5) * 0.1;
      } else if (polyhedron.mesh.position.y + polyhedron.radius > boundary) {
        polyhedron.mesh.position.y = boundary - polyhedron.radius;
        polyhedron.velocity.y *= -restitution;
        polyhedron.angularVelocity.x += (Math.random() - 0.5) * 0.1;
      }

      // Z轴边界
      if (polyhedron.mesh.position.z - polyhedron.radius < -boundary) {
        polyhedron.mesh.position.z = -boundary + polyhedron.radius;
        polyhedron.velocity.z *= -restitution;
        polyhedron.angularVelocity.x += (Math.random() - 0.5) * 0.1;
      } else if (polyhedron.mesh.position.z + polyhedron.radius > boundary) {
        polyhedron.mesh.position.z = boundary - polyhedron.radius;
        polyhedron.velocity.z *= -restitution;
        polyhedron.angularVelocity.x += (Math.random() - 0.5) * 0.1;
      }
    },
    updateMembrane(membrane, dt) {
      const geometry = membrane.mesh.geometry;
      const stiffness = membrane.stiffness;
      const damping = membrane.damping;

      // 计算每个顶点的力
      for (let i = 0; i < geometry.vertices.length; i++) {
        const vertex = geometry.vertices[i];
        const originalVertex = membrane.originalVertices[i];
        const velocity = membrane.velocities[i];

        // 恢复力 (弹簧力)
        const springForce = originalVertex.clone().sub(vertex).multiplyScalar(stiffness);

        // 阻尼力
        const dampingForce = velocity.clone().multiplyScalar(-damping);

        // 总力
        const totalForce = springForce.add(dampingForce);

        // 应用力
        const acceleration = totalForce.multiplyScalar(dt);
        velocity.add(acceleration);
        vertex.add(velocity.clone().multiplyScalar(dt));
      }

      // 更新膜的几何形状
      geometry.verticesNeedUpdate = true;
      geometry.computeVertexNormals();
    },
    checkCollisions(dt) {
      // 多面体之间的碰撞
      for (let i = 0; i < this.physicsWorld.polyhedrons.length; i++) {
        for (let j = i + 1; j < this.physicsWorld.polyhedrons.length; j++) {
          const poly1 = this.physicsWorld.polyhedrons[i];
          const poly2 = this.physicsWorld.polyhedrons[j];
          this.handlePolyhedronCollision(poly1, poly2, dt);
        }
      }

      // 多面体与膜的碰撞
      for (const polyhedron of this.physicsWorld.polyhedrons) {
        for (const membrane of this.physicsWorld.membranes) {
          this.handleMembraneCollision(polyhedron, membrane, dt);
        }
      }
    },
    handlePolyhedronCollision(poly1, poly2, dt) {
      const distance = poly1.mesh.position.distanceTo(poly2.mesh.position);
      const minDistance = poly1.radius + poly2.radius;

      if (distance < minDistance) {
        // 分离轴定理 (简化版)
        const collisionNormal = poly2.mesh.position.clone().sub(poly1.mesh.position).normalize();

        // 分离球体
        const overlap = minDistance - distance;
        const separation = collisionNormal.clone().multiplyScalar(overlap / 2);
        poly1.mesh.position.sub(separation);
        poly2.mesh.position.add(separation);

        // 计算相对速度
        const relativeVelocity = poly2.velocity.clone().sub(poly1.velocity);
        const velocityAlongNormal = relativeVelocity.dot(collisionNormal);

        // 如果正在分离，不处理
        if (velocityAlongNormal > 0) return;

        // 计算碰撞恢复系数
        const restitution = Math.min(poly1.restitution, poly2.restitution);

        // 计算冲量
        const inverseMass1 = poly1.mass === 0 ? 0 : 1 / poly1.mass;
        const inverseMass2 = poly2.mass === 0 ? 0 : 1 / poly2.mass;
        const impulseScalar = -(1 + restitution) * velocityAlongNormal / (inverseMass1 + inverseMass2);
        const impulse = collisionNormal.clone().multiplyScalar(impulseScalar);

        // 应用冲量
        poly1.velocity.sub(impulse.clone().multiplyScalar(inverseMass1));
        poly2.velocity.add(impulse.clone().multiplyScalar(inverseMass2));

        // 磨损计算
        poly1.wear += overlap * 0.01;
        poly2.wear += overlap * 0.01;
      }
    },
    handleMembraneCollision(polyhedron, membrane, dt) {
      const geometry = membrane.mesh.geometry;
      const membranePosition = membrane.mesh.position;

      // 检查多面体是否与膜相交
      const polyPosition = polyhedron.mesh.position.clone();
      const membraneLocalPos = polyPosition.clone().sub(membranePosition);

      // 简化的碰撞检测 (仅检查Y轴位置)
      if (Math.abs(membraneLocalPos.y) < polyhedron.radius) {
        // 找到最近的顶点
        let closestVertexIndex = -1;
        let minDistance = Infinity;

        for (let i = 0; i < geometry.vertices.length; i++) {
          const vertex = geometry.vertices[i].clone().add(membranePosition);
          const distance = vertex.distanceTo(polyPosition);
          if (distance < minDistance) {
            minDistance = distance;
            closestVertexIndex = i;
          }
        }

        if (closestVertexIndex !== -1 && minDistance < polyhedron.radius) {
          // 施加力到膜的顶点
          const vertex = geometry.vertices[closestVertexIndex];
          const forceDirection = polyPosition.clone().sub(vertex.clone().add(membranePosition)).normalize();
          const force = forceDirection.multiplyScalar(polyhedron.mass * 0.1);

          // 应用力到膜的顶点
          membrane.velocities[closestVertexIndex].add(force.multiplyScalar(dt));

          // 多面体的碰撞响应
          const restitution = polyhedron.restitution;
          polyhedron.velocity.y *= -restitution;
        }
      }
    },
    updateStats() {
      let totalMomentum = 0;
      let totalKineticEnergy = 0;

      for (const polyhedron of this.physicsWorld.polyhedrons) {
        const momentum = polyhedron.velocity.clone().multiplyScalar(polyhedron.mass).length();
        const kineticEnergy = 0.5 * polyhedron.mass * polyhedron.velocity.lengthSq();
        totalMomentum += momentum;
        totalKineticEnergy += kineticEnergy;
      }

      // 更新图表
      if (this.chart) {
        this.chart.data.labels.push(Date.now());
        this.chart.data.datasets[0].data.push(totalMomentum);
        this.chart.data.datasets[1].data.push(totalKineticEnergy);

        // 保持图表数据在100个点以内
        if (this.chart.data.labels.length > 100) {
          this.chart.data.labels.shift();
          this.chart.data.datasets[0].data.shift();
          this.chart.data.datasets[1].data.shift();
        }

        this.chart.update('none');
      }
    },
    clearAll() {
      // 移除所有多面体
      for (const polyhedron of this.physicsWorld.polyhedrons) {
        this.scene.remove(polyhedron.mesh);
        polyhedron.mesh.geometry.dispose();
        polyhedron.mesh.material.dispose();
      }
      this.physicsWorld.polyhedrons = [];

      // 移除所有膜
      for (const membrane of this.physicsWorld.membranes) {
        this.scene.remove(membrane.mesh);
        membrane.mesh.geometry.dispose();
        membrane.mesh.material.dispose();
      }
      this.physicsWorld.membranes = [];
    },
    animate() {
      requestAnimationFrame(this.animate);

      const deltaTime = this.clock.getDelta();
      this.updatePhysics(deltaTime);
      this.renderer.render(this.scene, this.camera);
    },
    cleanup() {
      this.clearAll();
      if (this.gui) this.gui.destroy();
      if (this.chart) this.chart.destroy();
      window.removeEventListener('resize', this.onWindowResize);
      this.renderer.domElement.removeEventListener('mousemove', this.onMouseMove);
      this.renderer.domElement.removeEventListener('mousedown', this.onMouseDown);
      this.renderer.domElement.removeEventListener('mouseup', this.onMouseUp);
      this.renderer.domElement.removeEventListener('wheel', this.onWheel);
      this.renderer.dispose();
    }
  }
};
</script>

<style scoped>
.home-container {
  margin: 0;
  padding: 0;
  overflow: hidden;
  width: 100vw;
  height: 100vh;
  position: relative;
}

#three-container {
  width: 100%;
  height: 100%;
}

#gui-container {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 100;
}

#chart-container {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 300px;
  height: 150px;
  z-index: 100;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 5px;
}
</style>