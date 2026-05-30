/**
 * MOD: VILLAGE ERA V3
 * Descrição: Villagers com IA realista, fuga de Creepers para casas e Creepers hostis contra Aldeões!
 */

(function() {
    console.log("⚒️ [Mod Village Era] Injetando IA Avançada de Sobrevivência...");

    const MOB_ID_VILLAGER = 'villager';
    const ITEM_ID_SPAWN_EGG_VILLAGER = 200;

    if (typeof ITEMS !== 'undefined') {
        ITEMS.SPAWN_EGG_VILLAGER = ITEM_ID_SPAWN_EGG_VILLAGER;
    }

    // 1. Texturas Procedurais
    if (typeof MOB_TEX_COLORS !== 'undefined') {
        MOB_TEX_COLORS['O'] = '#5c3a21'; // Sobretudo marrom escuro
        MOB_TEX_COLORS['o'] = '#c68b59'; // Pele do aldeão
    }

    const TEX_VILLAGER_FACE = [
        "oooooooooooooooo", "oooooooooooooooo", "oooooooooooooooo", "oooooooooooooooo",
        "oooooooooooooooo", "ooobbbbbbbbbbooo", "ooogbbboooobbgoo", "oooooooooooooooo",
        "oooooobbbboooooo", "oooooobbbboooooo", "oooooobbbboooooo", "oooooooobboooooo",
        "oooooooooooooooo", "oooooooooooooooo", "oooooooooooooooo", "oooooooooooooooo"
    ];

    const TEX_VILLAGER_BODY = [
        "OOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOO",
        "OOOooooooooooOOO", "OOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOO"
    ];

    const TEX_VILLAGER_EGG = [
        "################", "######OOOO######", "#####OooooO#####", "####OoOoOooO####",
        "###OoOOoooOO###", "###OoOooOOoO###", "###OoOOoOooO###", "###OoOooOOoO###",
        "####OooOooO####", "#####OoooO#####", "######OOO#######", "################",
        "################", "################", "################", "################"
    ];

    // Cache e registro de texturas
    if (typeof MobTextures !== 'undefined') {
        const originalGet = MobTextures.get.bind(MobTextures);
        MobTextures.get = function(type, part = 'body') {
            if (type === MOB_ID_VILLAGER) {
                const key = `${type}:${part}`;
                if (this.cache[key]) return this.cache[key];
                let pattern = part === 'face' ? TEX_VILLAGER_FACE : TEX_VILLAGER_BODY;
                this.cache[key] = makePatternTexture(pattern, 2);
                return this.cache[key];
            }
            return originalGet(type, part);
        };
    }

    // Renderizar o ovo no Atlas de Texturas
    if (typeof textureCanvas !== 'undefined' && typeof drawPattern !== 'undefined') {
        drawPattern(textureCanvas.getContext('2d'), 0 * 16, 4 * 16, TEX_VILLAGER_EGG);
        if (typeof UV_MAP !== 'undefined') {
            UV_MAP[ITEM_ID_SPAWN_EGG_VILLAGER] = { side: [0, 4] };
        }
        if (typeof chunkMaterials !== 'undefined' && chunkMaterials[0].map) {
            chunkMaterials[0].map.needsUpdate = true;
        }
    }

    // 2. Classe e Inteligência Artificial do Villager
    if (typeof BaseMob !== 'undefined') {
        class VillagerMob extends BaseMob {
            constructor(pos) {
                super(MOB_ID_VILLAGER, pos);
                this.hp = 20;
                this.fleeing = false;
                this.sheltering = false;
                this.targetHouseBlock = null;
            }

            createMesh() {
                const group = super.createMesh();
                group.children = [];

                const bodyTex = MobTextures.get(this.type, 'body');
                const faceTex = MobTextures.get(this.type, 'face');
                const matBody = new THREE.MeshLambertMaterial({ map: bodyTex, transparent: true, alphaTest: 0.5 });
                const matFace = new THREE.MeshLambertMaterial({ map: faceTex, transparent: true, alphaTest: 0.5 });

                const addBox = (w, h, d, x, y, z, useFaceFront = false) => {
                    const g = new THREE.BoxGeometry(w, h, d);
                    const mats = useFaceFront ? [matBody, matBody, matBody, matBody, matFace, matBody] : matBody;
                    const m = new THREE.Mesh(g, mats);
                    m.position.set(x, y, z);
                    group.add(m);
                    return m;
                };

                this._body = addBox(0.5, 1.1, 0.4, 0, 0.9, 0);
                this._head = addBox(0.5, 0.5, 0.5, 0, 1.7, 0, true);
                this._legs = [];
                this._legs.push(addBox(0.2, 0.6, 0.2, -0.12, 0.3, 0));
                this._legs.push(addBox(0.2, 0.6, 0.2,  0.12, 0.3, 0));

                group.traverse(o => { o.castShadow = false; o.receiveShadow = false; });
                return group;
            }

            update(dt, playerPos) {
                if (!this.alive) return;

                let moveDir = new THREE.Vector3(0, 0, 0);
                let speed = 0.8;

                let nearestCreeper = null;
                let minDist = 12;

                if (Engine.mobs && Engine.mobs.mobs) {
                    Engine.mobs.mobs.forEach(m => {
                        if (m.type === 'creeper' && m.alive) {
                            let d = this.pos.distanceTo(m.pos);
                            if (d < minDist) { minDist = d; nearestCreeper = m; }
                        }
                    });
                }

                if (nearestCreeper) {
                    this.fleeing = true;
                    speed = 2.3;
                    moveDir.copy(this.pos).sub(nearestCreeper.pos).setY(0).normalize();

                    if (!this.sheltering || Math.random() < 0.05) {
                        this.findNearestStructure();
                    }
                } else {
                    this.fleeing = false;
                }

                if (this.fleeing && this.targetHouseBlock) {
                    let distToHouse = this.pos.distanceTo(this.targetHouseBlock);
                    if (distToHouse > 1.5) {
                        moveDir.copy(this.targetHouseBlock).sub(this.pos).setY(0).normalize();
                        this.sheltering = true;
                    } else {
                        this.sheltering = false;
                        moveDir.set(0, 0, 0);
                    }
                }

                if (!this.fleeing) {
                    this.sheltering = false;
                    this.targetHouseBlock = null;
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 4.0;
                        if (Math.random() < 0.4) {
                            this.wanderDir.set(0, 0, 0);
                        } else {
                            let a = Math.random() * Math.PI * 2;
                            this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                        }
                    }
                    moveDir.copy(this.wanderDir);
                }

                let desiredVelocity = moveDir.multiplyScalar(speed);
                if (desiredVelocity.lengthSq() > 0) {
                    this.yaw = Math.atan2(desiredVelocity.x, desiredVelocity.z);
                }

                this.tryMove(Engine.world, desiredVelocity, dt);
                super.update(dt, playerPos);
            }

            findNearestStructure() {
                if (typeof BLOCKS === 'undefined' || !Engine.world) return;
                let radius = 10;
                let px = Math.floor(this.pos.x);
                let py = Math.floor(this.pos.y);
                let pz = Math.floor(this.pos.z);
                let bestDist = Infinity;

                for (let x = -radius; x <= radius; x++) {
                    for (let y = -3; y <= 4; y++) {
                        for (let z = -radius; z <= radius; z++) {
                            let bId = Engine.world.getBlock(px + x, py + y, pz + z);
                            if (bId === BLOCKS.COBBLE || bId === BLOCKS.PLANKS || bId === BLOCKS.BRICKS ||
                                bId === BLOCKS.GLASS || bId === BLOCKS.WOOD) {
                                let d = x * x + y * y + z * z;
                                if (d < bestDist) {
                                    bestDist = d;
                                    this.targetHouseBlock = new THREE.Vector3(px + x + 0.5, py + y + 1, pz + z + 0.5);
                                }
                            }
                        }
                    }
                }
            }
        }
        window.VillagerMob = VillagerMob;
    }

    // 3. Atualizar IA do Creeper para explodir e caçar Villagers também
    setTimeout(() => {
        if (typeof CreeperMob !== 'undefined' && !window._villageEraCreeperProtoPatched) {
            window._villageEraCreeperProtoPatched = true;
            const originalUpdate = CreeperMob.prototype.update;
            CreeperMob.prototype.update = function(dt, playerPos) {
                let targetPos = playerPos;
                let targetDist = this.pos.distanceTo(playerPos);
                let targetingVillager = false;

                if (Engine.mobs && Engine.mobs.mobs) {
                    Engine.mobs.mobs.forEach(v => {
                        if (v.type === MOB_ID_VILLAGER && v.alive) {
                            let d = this.pos.distanceTo(v.pos);
                            if (d < targetDist) {
                                targetDist = d;
                                targetPos = v.pos;
                                targetingVillager = true;
                            }
                        }
                    });
                }

                if (targetingVillager && targetDist < 2.0) {
                    this.fuse = (this.fuse || 0) + dt;
                    if (this.fuse >= 1.5) {
                        if (Engine.mobs && Engine.mobs.mobs) {
                            Engine.mobs.mobs.forEach(entidade => {
                                if (entidade !== this && entidade.alive && this.pos.distanceTo(entidade.pos) < 4.0) {
                                    if (typeof entidade.takeHit === 'function') {
                                        entidade.takeHit(this.pos, 30);
                                    } else {
                                        entidade.hp -= 30;
                                        if (entidade.hp <= 0) entidade.alive = false;
                                    }
                                }
                            });
                        }
                        this.explode();
                        console.log("💥 Um Creeper explodiu caçando um Villager!");
                        return;
                    }
                } else if (targetingVillager) {
                    this.fuse = Math.max(0, (this.fuse || 0) - dt);
                }

                originalUpdate.call(this, dt, targetPos);
            };
        }
    }, 2000);

    // 4. Clique direito com ovo em blocos sólidos
    setTimeout(() => {
        if (typeof Engine !== 'undefined' && !window._villageEraSpawnPatched) {
            window._villageEraSpawnPatched = true;
            const originalContinuous = Engine.handleContinuousActions.bind(Engine);
            Engine.handleContinuousActions = function() {
                if (this.mouseState.right) {
                    let now = performance.now();
                    if (now - this.lastActionTime >= this.ACTION_DELAY) {
                        let slot = typeof currentSlot !== 'undefined' ? currentSlot : 0;
                        let slotItem = gameState.inventory[slot];

                        if (slotItem && slotItem.id === ITEM_ID_SPAWN_EGG_VILLAGER) {
                            let rayPos = new THREE.Vector3();
                            let rayDir = new THREE.Vector3();
                            this.camera.getWorldPosition(rayPos);
                            this.camera.getWorldDirection(rayDir);

                            let step = 0.05;
                            let maxDist = 6.0;
                            let spawnTarget = null;
                            for (let dist = 0; dist < maxDist; dist += step) {
                                let curr = rayPos.clone().add(rayDir.clone().multiplyScalar(dist));
                                let bx = Math.floor(curr.x), by = Math.floor(curr.y), bz = Math.floor(curr.z);
                                let blockId = this.world.getBlock(bx, by, bz);

                                if (blockId !== BLOCKS.AIR && blockId < 100) {
                                    spawnTarget = new THREE.Vector3(bx + 0.5, by + 1.0, bz + 0.5);
                                    break;
                                }
                            }

                            if (spawnTarget && window.VillagerMob && this.mobs) {
                                const novoVillager = new window.VillagerMob(spawnTarget);
                                Engine.scene.add(novoVillager.mesh);
                                this.mobs.mobs.push(novoVillager);

                                if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                                    slotItem.count--;
                                    if (slotItem.count <= 0) {
                                        slotItem.id = BLOCKS.AIR;
                                        slotItem.count = 0;
                                    }
                                    if (typeof UI !== 'undefined') UI.renderInventory();
                                }
                                this.lastActionTime = now;
                                return;
                            }
                        }
                    }
                }
                originalContinuous();
            };
        }
    }, 1500);

    // 5. Ovo na hotbar ao entrar no mapa
    setTimeout(() => {
        if (typeof gameState !== 'undefined' && gameState.inventory && typeof BLOCKS !== 'undefined') {
            let jaTem = gameState.inventory.some(slot => slot.id === ITEM_ID_SPAWN_EGG_VILLAGER);
            if (!jaTem) {
                for (let i = 0; i < 9; i++) {
                    if (gameState.inventory[i].id === BLOCKS.AIR || gameState.inventory[i].count === 0) {
                        gameState.inventory[i] = { id: ITEM_ID_SPAWN_EGG_VILLAGER, count: 64 };
                        if (typeof UI !== 'undefined') UI.renderInventory();
                        console.log("🎒 [Mod Village Era] Ovo de Spawn adicionado na sua Hotbar!");
                        break;
                    }
                }
            }
        }
    }, 1800);

})();
