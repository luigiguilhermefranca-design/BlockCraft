/**
         * ============================================================================
         * 1. CONSTANTES GLOBAIS E DEFINIÇÕES DO JOGO
         * ============================================================================
         */

        const GAME_MODES = {
            SURVIVAL: 'SOBREVIVÊNCIA',
            CREATIVE: 'CRIATIVO'
        };

        const MAX_STACK_SIZE = 64; 

        const CHUNK_SIZE = 16;
        const CHUNK_HEIGHT = 128;
        let RENDER_DISTANCE = 12; 
        const MAX_RENDER_DISTANCE = 90;
        const LOD_START_DISTANCE = 7;
        const FRUSTUM_CONE_HALF_ANGLE_DEG = 60;
        const FRUSTUM_ALWAYS_VISIBLE_NEAR_CHUNKS = 2;
        const TEXTURE_SIZE = 16;
        const ATLAS_SIZE = 512;
        
        /**
         * System Block Definitions 
         */
        const BLOCKS = {
            AIR: 0,
            DIRT: 1,
            GRASS: 2,
            STONE: 3,
            COBBLE: 4,
            WOOD: 5,
            LEAVES: 6,
            PLANKS: 7,
            BRICKS: 8,
            BEDROCK: 9,
            GLASS: 10,
            OAK_DOOR_LOWER: 11,
            OAK_DOOR_UPPER: 12,
            FIRE: 13,
            WATER_STILL: 14,
            WATER_FLOW: 15,
            WATER_WARM: 16,
            SAND: 17,
            GRAVEL: 18,
            CLAY_BLOCK: 19,
            TORCH: 20,
            CRAFTING_TABLE: 21,
            FURNACE: 22,
            DARK_OAK_WOOD: 23,
            DARK_OAK_LEAVES: 24,
            BIRCH_WOOD: 25,
            BIRCH_LEAVES: 26,
            PINE_WOOD: 27,
            PINE_LEAVES: 28,
            BED: 29,
            STONE_STAIRS: 60,
            STONE_SLAB: 61,
            COBBLE_STAIRS: 62,
            COBBLE_SLAB: 63,
            OAK_WOOD_STAIRS: 64,
            OAK_WOOD_SLAB: 65,
            OAK_PLANKS_STAIRS: 66,
            OAK_PLANKS_SLAB: 67,
            BRICKS_STAIRS: 68,
            BRICKS_SLAB: 69,
            GLASS_STAIRS: 70,
            GLASS_SLAB: 71,
            DARK_OAK_STAIRS: 72,
            DARK_OAK_SLAB: 73,
            BIRCH_STAIRS: 74,
            BIRCH_SLAB: 75,
            PINE_STAIRS: 76,
            PINE_SLAB: 77,
            SAND_STAIRS: 78,
            SAND_SLAB: 79,
            GRAVEL_STAIRS: 80,
            GRAVEL_SLAB: 81,
            CLAY_STAIRS: 82,
            CLAY_SLAB: 83,
            COAL_ORE: 50,
            IRON_ORE: 51,
            GOLD_ORE: 52,
            DIAMOND_ORE: 53,
            REDSTONE_ORE: 54,
            COPPER_ORE: 55
        };

        const ITEMS = {
            HELMET_IRON: 101,
            CHEST_IRON: 102,
            LEGS_IRON: 103,
            BOOTS_IRON: 104,
            SHIELD: 105,
            STICK: 106,
            RAW_PORKCHOP: 109,
            SPAWN_EGG_CREEPER: 110,
            SPAWN_EGG_PIG: 111,
            FLINT_STEEL: 112,
            SPAWN_EGG_ZOMBIE: 113,
            SPAWN_EGG_SHEEP: 114,
            SPAWN_EGG_CHICKEN: 115,
            SPAWN_EGG_COW: 116,
            SPAWN_EGG_SPIDER: 117,
            SPAWN_EGG_SKELETON: 118,
            BUCKET: 119,
            TORCH: 120,
            WATER_BUCKET: 121,
            SPAWN_EGG_VILLAGER: 122,
            SPAWN_EGG_VILLAGER_ARCHER: 123,
            SPAWN_EGG_VILLAGER_SWORDSMAN: 124,
            SPAWN_EGG_IRON_GOLEM: 125,
            SPAWN_EGG_PILLAGER: 126,
            SPAWN_EGG_VINDICATOR: 127,
            SPAWN_EGG_EVOKER: 128,
            SPAWN_EGG_VEX: 129,
            SPAWN_EGG_ALLAY: 130,
            IRON_INGOT: 407,
            GOLD_INGOT: 408,
            COPPER_INGOT: 409,
            COOKED_PORKCHOP: 410,
            COAL: 401,
            RAW_IRON: 402,
            RAW_GOLD: 403,
            RAW_COPPER: 404,
            DIAMOND: 405,
            REDSTONE_DUST: 406,
            SWORD_STONE: 301,
            SWORD_IRON: 302,
            SWORD_GOLD: 303,
            SWORD_DIAMOND: 304,
            SWORD_NETHERITE: 305,
            AXE_STONE: 311,
            AXE_IRON: 312,
            AXE_GOLD: 313,
            AXE_DIAMOND: 314,
            AXE_NETHERITE: 315,
            PICKAXE_STONE: 321,
            PICKAXE_IRON: 322,
            PICKAXE_GOLD: 323,
            PICKAXE_DIAMOND: 324,
            PICKAXE_NETHERITE: 325
        };

        const ORE_DROP_MAP = {
            [BLOCKS.COAL_ORE]: ITEMS.COAL,
            [BLOCKS.IRON_ORE]: ITEMS.RAW_IRON,
            [BLOCKS.GOLD_ORE]: ITEMS.RAW_GOLD,
            [BLOCKS.COPPER_ORE]: ITEMS.RAW_COPPER,
            [BLOCKS.DIAMOND_ORE]: ITEMS.DIAMOND,
            [BLOCKS.REDSTONE_ORE]: ITEMS.REDSTONE_DUST
        };

        function isLeafBlock(id) {
            return id === BLOCKS.LEAVES || id === BLOCKS.DARK_OAK_LEAVES || id === BLOCKS.BIRCH_LEAVES || id === BLOCKS.PINE_LEAVES;
        }

        function isWoodBlock(id) {
            return id === BLOCKS.WOOD || id === BLOCKS.DARK_OAK_WOOD || id === BLOCKS.BIRCH_WOOD || id === BLOCKS.PINE_WOOD;
        }

        const SHAPED_BLOCK_BASE = {
            [BLOCKS.COBBLE_STAIRS]: BLOCKS.COBBLE, [BLOCKS.COBBLE_SLAB]: BLOCKS.COBBLE,
            [BLOCKS.OAK_WOOD_STAIRS]: BLOCKS.WOOD, [BLOCKS.OAK_WOOD_SLAB]: BLOCKS.WOOD,
            [BLOCKS.OAK_PLANKS_STAIRS]: BLOCKS.PLANKS, [BLOCKS.OAK_PLANKS_SLAB]: BLOCKS.PLANKS,
            [BLOCKS.BRICKS_STAIRS]: BLOCKS.BRICKS, [BLOCKS.BRICKS_SLAB]: BLOCKS.BRICKS,
            [BLOCKS.GLASS_STAIRS]: BLOCKS.GLASS, [BLOCKS.GLASS_SLAB]: BLOCKS.GLASS,
            [BLOCKS.DARK_OAK_STAIRS]: BLOCKS.DARK_OAK_WOOD, [BLOCKS.DARK_OAK_SLAB]: BLOCKS.DARK_OAK_WOOD,
            [BLOCKS.BIRCH_STAIRS]: BLOCKS.BIRCH_WOOD, [BLOCKS.BIRCH_SLAB]: BLOCKS.BIRCH_WOOD,
            [BLOCKS.PINE_STAIRS]: BLOCKS.PINE_WOOD, [BLOCKS.PINE_SLAB]: BLOCKS.PINE_WOOD
        };

        const STAIR_BLOCKS = new Set([
            BLOCKS.COBBLE_STAIRS, BLOCKS.OAK_WOOD_STAIRS, BLOCKS.OAK_PLANKS_STAIRS,
            BLOCKS.BRICKS_STAIRS, BLOCKS.GLASS_STAIRS, BLOCKS.DARK_OAK_STAIRS, BLOCKS.BIRCH_STAIRS,
            BLOCKS.PINE_STAIRS
        ]);

        const SLAB_BLOCKS = new Set([
            BLOCKS.COBBLE_SLAB, BLOCKS.OAK_WOOD_SLAB, BLOCKS.OAK_PLANKS_SLAB,
            BLOCKS.BRICKS_SLAB, BLOCKS.GLASS_SLAB, BLOCKS.DARK_OAK_SLAB, BLOCKS.BIRCH_SLAB,
            BLOCKS.PINE_SLAB
        ]);

        function shapedBaseBlock(id) {
            return SHAPED_BLOCK_BASE[id] || id;
        }

        const ITEM_COLORS = {
            stone: '#7d7d7d', iron: '#e6e6e6', gold: '#fceb3d', diamond: '#3dede1',
            netherite: '#4a474c', copper: '#e0734f', redstone: '#ff0000',
            coal: '#222222', wood: '#8b5a2b'
        };

        const WEAPONS_STATS = {
            [ITEMS.SWORD_STONE]: { dmg: 6, cd: 1.6, dur: 132, aoe: true, type: 'sword', mat: 'stone' },
            [ITEMS.SWORD_IRON]: { dmg: 7, cd: 1.6, dur: 251, type: 'sword', mat: 'iron' },
            [ITEMS.SWORD_GOLD]: { dmg: 5, cd: 1.6, dur: 33, type: 'sword', mat: 'gold' },
            [ITEMS.SWORD_DIAMOND]: { dmg: 8, cd: 1.6, dur: 1562, type: 'sword', mat: 'diamond' },
            [ITEMS.SWORD_NETHERITE]: { dmg: 9, cd: 1.6, dur: 2032, type: 'sword', mat: 'netherite' },
            [ITEMS.AXE_STONE]: { dmg: 10, cd: 2.0, dur: 131, mineWood: 2.0, type: 'axe', mat: 'stone' },
            [ITEMS.AXE_IRON]: { dmg: 10, cd: 2.3, dur: 150, mineWood: 1.7, type: 'axe', mat: 'iron' },
            [ITEMS.AXE_GOLD]: { dmg: 8, cd: 1.5, dur: 32, mineWood: 1.0, type: 'axe', mat: 'gold' },
            [ITEMS.AXE_DIAMOND]: { dmg: 10, cd: 2.5, dur: 1561, mineWood: 1.5, type: 'axe', mat: 'diamond' },
            [ITEMS.AXE_NETHERITE]: { dmg: 11, cd: 2.6, dur: 2031, mineWood: 1.4, type: 'axe', mat: 'netherite' },
            [ITEMS.PICKAXE_STONE]: { dmg: 5, cd: 3.5, dur: 132, mineStone: 2.6, type: 'pickaxe', mat: 'stone' },
            [ITEMS.PICKAXE_IRON]: { dmg: 6, cd: 3.4, dur: 151, mineStone: 2.4, type: 'pickaxe', mat: 'iron' },
            [ITEMS.PICKAXE_GOLD]: { dmg: 4, cd: 2.1, dur: 33, mineStone: 1.1, type: 'pickaxe', mat: 'gold' },
            [ITEMS.PICKAXE_DIAMOND]: { dmg: 7, cd: 3.3, dur: 1562, mineStone: 2.0, type: 'pickaxe', mat: 'diamond' },
            [ITEMS.PICKAXE_NETHERITE]: { dmg: 8, cd: 3.3, dur: 2032, mineStone: 2.0, type: 'pickaxe', mat: 'netherite' }
        };

        const CRAFTING_TABLE_SLOTS = [46, 47, 48, 49, 50, 51, 52, 53, 54];
        const CRAFTING_TABLE_RESULT_SLOT = 55;
        const FURNACE_INPUT_SLOT = 56;
        const FURNACE_FUEL_SLOT = 57;
        const FURNACE_RESULT_SLOT = 58;

        const FUEL_ITEMS = {
            [ITEMS.COAL]: 4,
            [BLOCKS.WOOD]: 4,
            [BLOCKS.DARK_OAK_WOOD]: 4,
            [BLOCKS.BIRCH_WOOD]: 4,
            [BLOCKS.PINE_WOOD]: 4,
            [BLOCKS.LEAVES]: 4,
            [BLOCKS.DARK_OAK_LEAVES]: 4,
            [BLOCKS.BIRCH_LEAVES]: 4,
            [BLOCKS.PINE_LEAVES]: 4,
            [BLOCKS.PLANKS]: 4
        };

        const SMELTING_RECIPES = {
            [ITEMS.RAW_IRON]: ITEMS.IRON_INGOT,
            [ITEMS.RAW_GOLD]: ITEMS.GOLD_INGOT,
            [ITEMS.RAW_COPPER]: ITEMS.COPPER_INGOT,
            [ITEMS.RAW_PORKCHOP]: ITEMS.COOKED_PORKCHOP
        };

        const CREATIVE_CATEGORIES = [
            {
                id: 'building',
                title: 'Construção',
                icon: '🧱',
                groups: [
                    { title: 'Blocos', items: [BLOCKS.BRICKS, BLOCKS.WOOD, BLOCKS.DARK_OAK_WOOD, BLOCKS.BIRCH_WOOD, BLOCKS.PINE_WOOD, BLOCKS.PLANKS, BLOCKS.OAK_DOOR_LOWER, BLOCKS.GLASS, BLOCKS.CRAFTING_TABLE, BLOCKS.FURNACE, BLOCKS.BED] },
                    {
                        title: 'Escadas e lajes',
                        items: [
                            BLOCKS.COBBLE_STAIRS, BLOCKS.COBBLE_SLAB, BLOCKS.OAK_WOOD_STAIRS, BLOCKS.OAK_WOOD_SLAB,
                            BLOCKS.OAK_PLANKS_STAIRS, BLOCKS.OAK_PLANKS_SLAB,
                            BLOCKS.BRICKS_STAIRS, BLOCKS.BRICKS_SLAB, BLOCKS.GLASS_STAIRS, BLOCKS.GLASS_SLAB,
                            BLOCKS.DARK_OAK_STAIRS, BLOCKS.DARK_OAK_SLAB, BLOCKS.BIRCH_STAIRS, BLOCKS.BIRCH_SLAB,
                            BLOCKS.PINE_STAIRS, BLOCKS.PINE_SLAB
                        ]
                    }
                ]
            },
            {
                id: 'tools',
                title: 'Ferramentas',
                icon: '⚔️',
                groups: [
                    { title: 'Armaduras', items: [ITEMS.HELMET_IRON, ITEMS.CHEST_IRON, ITEMS.LEGS_IRON, ITEMS.BOOTS_IRON, ITEMS.SHIELD] },
                    { title: 'Pedra', items: [ITEMS.SWORD_STONE, ITEMS.AXE_STONE, ITEMS.PICKAXE_STONE] },
                    { title: 'Ferro', items: [ITEMS.SWORD_IRON, ITEMS.AXE_IRON, ITEMS.PICKAXE_IRON] },
                    { title: 'Ouro', items: [ITEMS.SWORD_GOLD, ITEMS.AXE_GOLD, ITEMS.PICKAXE_GOLD] },
                    { title: 'Diamante', items: [ITEMS.SWORD_DIAMOND, ITEMS.AXE_DIAMOND, ITEMS.PICKAXE_DIAMOND] },
                    { title: 'Netherite', items: [ITEMS.SWORD_NETHERITE, ITEMS.AXE_NETHERITE, ITEMS.PICKAXE_NETHERITE] }
                ]
            },
            {
                id: 'utilities',
                title: 'Utilidades',
                icon: '🛏️',
                groups: [
                    { title: 'Itens', items: [ITEMS.BUCKET, ITEMS.WATER_BUCKET, ITEMS.FLINT_STEEL, BLOCKS.TORCH] }
                ]
            },
            {
                id: 'natural',
                title: 'Natural',
                icon: '🌱',
                groups: [
                    {
                        title: 'Blocos naturais',
                        items: [
                            BLOCKS.GRASS, BLOCKS.DIRT, BLOCKS.STONE, BLOCKS.COBBLE, BLOCKS.WOOD, BLOCKS.LEAVES,
                            BLOCKS.DARK_OAK_WOOD, BLOCKS.DARK_OAK_LEAVES, BLOCKS.BIRCH_WOOD, BLOCKS.BIRCH_LEAVES,
                            BLOCKS.PINE_WOOD, BLOCKS.PINE_LEAVES,
                            BLOCKS.SAND, BLOCKS.CLAY_BLOCK, BLOCKS.GRAVEL, BLOCKS.COAL_ORE, BLOCKS.IRON_ORE,
                            BLOCKS.GOLD_ORE, BLOCKS.DIAMOND_ORE, BLOCKS.REDSTONE_ORE, BLOCKS.COPPER_ORE
                        ]
                    },
                    {
                        title: 'Ovos de spawn',
                        items: [
                            ITEMS.SPAWN_EGG_CREEPER, ITEMS.SPAWN_EGG_PIG, ITEMS.SPAWN_EGG_ZOMBIE, ITEMS.SPAWN_EGG_SHEEP,
                            ITEMS.SPAWN_EGG_CHICKEN, ITEMS.SPAWN_EGG_COW, ITEMS.SPAWN_EGG_SPIDER, ITEMS.SPAWN_EGG_SKELETON,
                            ITEMS.SPAWN_EGG_VILLAGER, ITEMS.SPAWN_EGG_VILLAGER_ARCHER, ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN,
                            ITEMS.SPAWN_EGG_IRON_GOLEM, ITEMS.SPAWN_EGG_PILLAGER, ITEMS.SPAWN_EGG_VINDICATOR,
                            ITEMS.SPAWN_EGG_EVOKER, ITEMS.SPAWN_EGG_VEX, ITEMS.SPAWN_EGG_ALLAY
                        ]
                    }
                ]
            }
        ];

        const ITEM_CATEGORIES = {
            [ITEMS.HELMET_IRON]: 'helmet',
            [ITEMS.CHEST_IRON]: 'chest',
            [ITEMS.LEGS_IRON]: 'legs',
            [ITEMS.BOOTS_IRON]: 'boots'
        };

        const DROP_DESPAWN_TIME = 300; // 5 minutos

        /**
         * Retorna cores de partículas dinâmicas baseadas no bloco fraturado.
         */
        function getParticleColorForBlock(blockId) {
            switch(blockId) {
                case BLOCKS.DIRT:
                case BLOCKS.GRASS:
                    return 0x593d29;
                case BLOCKS.STONE:
                case BLOCKS.COBBLE:
                case BLOCKS.BRICKS:
                case BLOCKS.GLASS:
                case BLOCKS.GRAVEL:
                case BLOCKS.COBBLE_STAIRS:
                case BLOCKS.COBBLE_SLAB:
                case BLOCKS.BRICKS_STAIRS:
                case BLOCKS.BRICKS_SLAB:
                case BLOCKS.GLASS_STAIRS:
                case BLOCKS.GLASS_SLAB:
                    return 0x7d7d7d;
                case BLOCKS.CLAY_BLOCK:
                    return 0x8fa4b5;
                case BLOCKS.TORCH:
                case BLOCKS.BED:
                    return 0xffb000;
                case BLOCKS.COAL_ORE:
                    return 0x202020;
                case BLOCKS.IRON_ORE:
                    return 0xd8af93;
                case BLOCKS.GOLD_ORE:
                    return 0xfcee4e;
                case BLOCKS.DIAMOND_ORE:
                    return 0x4eedea;
                case BLOCKS.REDSTONE_ORE:
                    return 0xff0000;
                case BLOCKS.COPPER_ORE:
                    return 0xc95e34;
                case BLOCKS.SAND:
                    return 0xd9c27a;
                case BLOCKS.WATER_STILL:
                case BLOCKS.WATER_FLOW:
                case BLOCKS.WATER_WARM:
                    return 0x4da6ff;
                case BLOCKS.WOOD:
                case BLOCKS.DARK_OAK_WOOD:
                case BLOCKS.BIRCH_WOOD:
                case BLOCKS.PINE_WOOD:
                case BLOCKS.PLANKS:
                case BLOCKS.OAK_DOOR_LOWER:
                case BLOCKS.OAK_DOOR_UPPER:
                case BLOCKS.OAK_WOOD_STAIRS:
                case BLOCKS.OAK_WOOD_SLAB:
                case BLOCKS.OAK_PLANKS_STAIRS:
                case BLOCKS.OAK_PLANKS_SLAB:
                case BLOCKS.DARK_OAK_STAIRS:
                case BLOCKS.DARK_OAK_SLAB:
                case BLOCKS.BIRCH_STAIRS:
                case BLOCKS.BIRCH_SLAB:
                case BLOCKS.PINE_STAIRS:
                case BLOCKS.PINE_SLAB:
                    return 0x735632;
                case BLOCKS.LEAVES:
                case BLOCKS.DARK_OAK_LEAVES:
                case BLOCKS.BIRCH_LEAVES:
                case BLOCKS.PINE_LEAVES:
                    return 0x4b7a36;
                default:
                    return 0xffffff;
            }
        }

        /**
         * Instancia o inventário estático inicial
         */
        function getDefaultInventory() {
            let inv = new Array(59);
            for(let i=0; i<59; i++) {
                inv[i] = { id: BLOCKS.AIR, count: 0 };
            }
            
            inv[0] = { id: BLOCKS.GRASS, count: 64 };
            inv[1] = { id: BLOCKS.DIRT, count: 64 };
            inv[2] = { id: BLOCKS.STONE, count: 64 };
            inv[3] = { id: BLOCKS.COBBLE, count: 64 };
            inv[4] = { id: BLOCKS.WOOD, count: 64 };
            inv[5] = { id: BLOCKS.LEAVES, count: 64 };
            inv[6] = { id: BLOCKS.PLANKS, count: 64 };
            inv[7] = { id: BLOCKS.BRICKS, count: 64 };
            inv[8] = { id: BLOCKS.GLASS, count: 64 };
            
            inv[9] = { id: ITEMS.HELMET_IRON, count: 1 };
            inv[10] = { id: ITEMS.CHEST_IRON, count: 1 };
            inv[11] = { id: ITEMS.LEGS_IRON, count: 1 };
            inv[12] = { id: ITEMS.BOOTS_IRON, count: 1 };
            inv[13] = { id: ITEMS.SHIELD, count: 1 };
            inv[14] = { id: BLOCKS.OAK_DOOR_LOWER, count: 16 };
            inv[15] = { id: ITEMS.FLINT_STEEL, count: 1 };
            inv[16] = { id: ITEMS.SPAWN_EGG_CREEPER, count: 1 };
            inv[17] = { id: ITEMS.SPAWN_EGG_PIG, count: 1 };
            inv[18] = { id: ITEMS.SPAWN_EGG_ZOMBIE, count: 1 };
            inv[19] = { id: ITEMS.SPAWN_EGG_SHEEP, count: 1 };
            inv[20] = { id: ITEMS.SPAWN_EGG_CHICKEN, count: 1 };
            inv[21] = { id: ITEMS.SPAWN_EGG_COW, count: 1 };
            inv[22] = { id: ITEMS.SPAWN_EGG_SPIDER, count: 1 };
            inv[23] = { id: ITEMS.SPAWN_EGG_SKELETON, count: 1 };
            inv[24] = { id: ITEMS.SPAWN_EGG_VILLAGER, count: 1 };
            inv[25] = { id: ITEMS.SPAWN_EGG_VILLAGER_ARCHER, count: 1 };
            inv[26] = { id: ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN, count: 1 };
            inv[27] = { id: ITEMS.SPAWN_EGG_IRON_GOLEM, count: 1 };
            inv[28] = { id: ITEMS.SPAWN_EGG_PILLAGER, count: 1 };
            inv[29] = { id: ITEMS.SPAWN_EGG_VINDICATOR, count: 1 };
            inv[30] = { id: ITEMS.SPAWN_EGG_EVOKER, count: 1 };
            inv[31] = { id: ITEMS.SPAWN_EGG_VEX, count: 1 };
            inv[32] = { id: ITEMS.SPAWN_EGG_ALLAY, count: 1 };
            inv[33] = { id: BLOCKS.DARK_OAK_WOOD, count: 64 };
            inv[34] = { id: BLOCKS.BIRCH_WOOD, count: 64 };
            inv[35] = { id: BLOCKS.PINE_WOOD, count: 64 };
            inv[36] = { id: BLOCKS.OAK_PLANKS_STAIRS, count: 64 };
            inv[37] = { id: BLOCKS.OAK_PLANKS_SLAB, count: 64 };
            inv[38] = { id: BLOCKS.COBBLE_STAIRS, count: 64 };
            inv[39] = { id: BLOCKS.COBBLE_SLAB, count: 64 };

            return inv;
        }

        function getEmptyInventory() {
            let inv = new Array(59);
            for (let i = 0; i < 59; i++) inv[i] = { id: BLOCKS.AIR, count: 0 };
            return inv;
        }

        function normalizeInventory(inv) {
            const normalized = Array.isArray(inv) ? inv.slice(0, 59) : [];
            for (let i = 0; i < 59; i++) {
                if (!normalized[i]) normalized[i] = { id: BLOCKS.AIR, count: 0 };
            }
            return normalized;
        }

        function ensureCreativeSpawnEggs() {
            return;
            if (!gameState.currentWorld || gameState.currentWorld.mode !== GAME_MODES.CREATIVE) return;
            const ensureItem = (itemId, preferredSlot) => {
                for (let i = 0; i < 36; i++) {
                    if (gameState.inventory[i].id === itemId) return;
                }
                const target = (gameState.inventory[preferredSlot].id === BLOCKS.AIR || gameState.inventory[preferredSlot].count === 0)
                    ? preferredSlot
                    : gameState.inventory.findIndex((it, idx) => idx < 36 && (it.id === BLOCKS.AIR || it.count === 0));
                if (target >= 0) {
                    gameState.inventory[target].id = itemId;
                    gameState.inventory[target].count = 1;
                }
            };

            ensureItem(ITEMS.SPAWN_EGG_CREEPER, 16);
            ensureItem(ITEMS.SPAWN_EGG_PIG, 17);
            ensureItem(ITEMS.SPAWN_EGG_ZOMBIE, 18);
            ensureItem(ITEMS.SPAWN_EGG_SHEEP, 19);
            ensureItem(ITEMS.SPAWN_EGG_CHICKEN, 20);
            ensureItem(ITEMS.SPAWN_EGG_COW, 21);
            ensureItem(ITEMS.SPAWN_EGG_SPIDER, 22);
            ensureItem(ITEMS.SPAWN_EGG_SKELETON, 23);
            ensureItem(ITEMS.SPAWN_EGG_PILLAGER, 28);
            ensureItem(ITEMS.SPAWN_EGG_VINDICATOR, 29);
            ensureItem(ITEMS.SPAWN_EGG_EVOKER, 30);
            ensureItem(ITEMS.SPAWN_EGG_VEX, 31);
            ensureItem(ITEMS.SPAWN_EGG_ALLAY, 32);
        }

        function ensureAdvancedCreativeItems() {
            return;
            if (!gameState.currentWorld || gameState.currentWorld.mode !== GAME_MODES.CREATIVE) return;
            const advancedItems = [
                BLOCKS.COAL_ORE, BLOCKS.IRON_ORE, BLOCKS.GOLD_ORE, BLOCKS.DIAMOND_ORE, BLOCKS.REDSTONE_ORE, BLOCKS.COPPER_ORE,
                BLOCKS.DARK_OAK_WOOD, BLOCKS.DARK_OAK_LEAVES, BLOCKS.BIRCH_WOOD, BLOCKS.BIRCH_LEAVES, BLOCKS.PINE_WOOD, BLOCKS.PINE_LEAVES,
                ITEMS.COAL, ITEMS.RAW_IRON, ITEMS.RAW_GOLD, ITEMS.RAW_COPPER, ITEMS.DIAMOND, ITEMS.REDSTONE_DUST,
                ITEMS.SWORD_STONE, ITEMS.SWORD_IRON, ITEMS.SWORD_GOLD, ITEMS.SWORD_DIAMOND, ITEMS.SWORD_NETHERITE,
                ITEMS.AXE_STONE, ITEMS.AXE_IRON, ITEMS.AXE_GOLD, ITEMS.AXE_DIAMOND, ITEMS.AXE_NETHERITE,
                ITEMS.PICKAXE_STONE, ITEMS.PICKAXE_IRON, ITEMS.PICKAXE_GOLD, ITEMS.PICKAXE_DIAMOND, ITEMS.PICKAXE_NETHERITE
            ];

            let slot = 0;
            for (const id of advancedItems) {
                const count = id < 100 || (id >= 401 && id <= 406) ? 64 : 1;
                if (slot >= 36) break;
                gameState.inventory[slot] = { id, count };
                slot++;
            }
        }

        /**
         * ============================================================================
         * Porta de Carvalho (Bloco 2-altura com estado: aberta/direção)
         * ============================================================================
         */
        const DOOR = {
            THICKNESS: 3 / 16, // 3px em uma textura base 16px
            key(x, y, z) { return `${x},${y},${z}`; },
            isDoorBlock(id) { return id === BLOCKS.OAK_DOOR_LOWER || id === BLOCKS.OAK_DOOR_UPPER; },
            lowerYForBlock(id, y) { return (id === BLOCKS.OAK_DOOR_UPPER) ? (y - 1) : y; },
            getState(x, y, z) {
                const k = this.key(x, y, z);
                const st = gameState.blockStates?.[k];
                if (st && typeof st === 'object') {
                    return {
                        open: !!st.open,
                        facing: (typeof st.facing === 'number' ? st.facing : 0) | 0
                    };
                }
                return { open: false, facing: 0 };
            },
            setState(x, y, z, state) {
                if (!gameState.blockStates) gameState.blockStates = {};
                gameState.blockStates[this.key(x, y, z)] = { open: !!state.open, facing: (state.facing | 0) & 3 };
            },
            deleteState(x, y, z) {
                if (!gameState.blockStates) return;
                delete gameState.blockStates[this.key(x, y, z)];
            },
            yawToFacing(yaw) {
                // 0:+Z, 1:+X, 2:-Z, 3:-X
                const q = Math.round(yaw / (Math.PI / 2));
                return ((q % 4) + 4) % 4;
            }
        };
        
        let currentSlot = 0; 

        /**
         * Estado Global do Jogo, agora suportando Vida, Fome e Morte (v0.6.2.0)
         */
        const gameState = {
            inGame: false,
            isPaused: true,
            isInventoryOpen: false,
            currentWorld: null,      
            worldIndex: -1,          
            modifiedBlocks: {},      
            blockStates: {},         // Estados extras (ex: porta aberta/direção)
            seed: 0,
            inventory: getDefaultInventory(),
            openStation: null,
            furnace: { burnTime: 0, maxBurnTime: 0, cookTime: 0 },
            player: {
                health: 20,          // 20 = 10 Corações
                maxHealth: 20,
                hunger: 20,          // 20 = 10 Carnes
                maxHunger: 20,
                hungerExhaustion: 0, // Controla o debuff antes de retirar visualmente um icon
                isDead: false
            },
            settings: {
                particlesEnabled: true
            }                  
        };

        const RECIPES = [
            { pattern: [BLOCKS.WOOD, BLOCKS.AIR, BLOCKS.AIR, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
            { pattern: [BLOCKS.AIR, BLOCKS.WOOD, BLOCKS.AIR, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
            { pattern: [BLOCKS.AIR, BLOCKS.AIR, BLOCKS.WOOD, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
            { pattern: [BLOCKS.AIR, BLOCKS.AIR, BLOCKS.AIR, BLOCKS.WOOD], result: { id: BLOCKS.PLANKS, count: 4 } },
            ...[BLOCKS.DARK_OAK_WOOD, BLOCKS.BIRCH_WOOD, BLOCKS.PINE_WOOD].flatMap(log => ([
                { pattern: [log, BLOCKS.AIR, BLOCKS.AIR, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
                { pattern: [BLOCKS.AIR, log, BLOCKS.AIR, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
                { pattern: [BLOCKS.AIR, BLOCKS.AIR, log, BLOCKS.AIR], result: { id: BLOCKS.PLANKS, count: 4 } },
                { pattern: [BLOCKS.AIR, BLOCKS.AIR, BLOCKS.AIR, log], result: { id: BLOCKS.PLANKS, count: 4 } }
            ])),
            { pattern: [BLOCKS.PLANKS, BLOCKS.PLANKS, BLOCKS.AIR, BLOCKS.AIR], result: { id: ITEMS.STICK, count: 4 } },
            { pattern: [BLOCKS.AIR, BLOCKS.AIR, BLOCKS.PLANKS, BLOCKS.PLANKS], result: { id: ITEMS.STICK, count: 4 } },
            { pattern: [BLOCKS.STONE, BLOCKS.STONE, BLOCKS.STONE, BLOCKS.STONE], result: { id: BLOCKS.BRICKS, count: 4 } },
            { pattern: [BLOCKS.CLAY_BLOCK, BLOCKS.CLAY_BLOCK, BLOCKS.CLAY_BLOCK, BLOCKS.CLAY_BLOCK], result: { id: BLOCKS.BRICKS, count: 4 } },
            { pattern: [BLOCKS.DIRT, BLOCKS.DIRT, BLOCKS.DIRT, BLOCKS.DIRT], result: { id: BLOCKS.COBBLE, count: 2 } },
            { pattern: [BLOCKS.PLANKS, BLOCKS.PLANKS, BLOCKS.PLANKS, BLOCKS.PLANKS], result: { id: BLOCKS.CRAFTING_TABLE, count: 1 } }
        ];

        const WORKBENCH_RECIPES = [
            {
                pattern: [
                    BLOCKS.COBBLE, BLOCKS.COBBLE, BLOCKS.COBBLE,
                    BLOCKS.COBBLE, BLOCKS.AIR, BLOCKS.COBBLE,
                    BLOCKS.COBBLE, BLOCKS.COBBLE, BLOCKS.COBBLE
                ],
                result: { id: BLOCKS.FURNACE, count: 1 }
            }
        ];

        /**
         * ============================================================================
         * 2. ALGORITMOS MATEMÁTICOS DE GERAÇÃO (NOISE & SEED)
         * ============================================================================
         */
        class Mulberry32PRNG {
            constructor(seed) { this.seed = seed; }
            next() {
                let t = this.seed += 0x6D2B79F5;
                t = Math.imul(t ^ t >>> 15, t | 1);
                t ^= t + Math.imul(t ^ t >>> 7, t | 61);
                return ((t ^ t >>> 14) >>> 0) / 4294967296;
            }
        }

        class SeededSimplexNoise {
            constructor(seed) {
                this.rng = new Mulberry32PRNG(seed);
                this.F2 = 0.5 * (Math.sqrt(3.0) - 1.0);
                this.G2 = (3.0 - Math.sqrt(3.0)) / 6.0;
                
                this.p = new Uint8Array(256);
                for (let i = 0; i < 256; i++) {
                    this.p[i] = Math.floor(this.rng.next() * 256);
                }
                
                this.perm = new Uint8Array(512);
                this.permMod12 = new Uint8Array(512);
                for (let i = 0; i < 512; i++) {
                    this.perm[i] = this.p[i & 255];
                    this.permMod12[i] = (this.perm[i] % 12);
                }
            }

            noise2D(xin, yin) {
                let n0, n1, n2; 
                let s = (xin + yin) * this.F2; 
                let i = Math.floor(xin + s);
                let j = Math.floor(yin + s);
                let t = (i + j) * this.G2;
                let X0 = i - t; 
                let Y0 = j - t;
                let x0 = xin - X0; 
                let y0 = yin - Y0;
                
                let i1, j1; 
                if (x0 > y0) { i1 = 1; j1 = 0; } 
                else { i1 = 0; j1 = 1; }
                
                let x1 = x0 - i1 + this.G2; 
                let y1 = y0 - j1 + this.G2;
                let x2 = x0 - 1.0 + 2.0 * this.G2; 
                let y2 = y0 - 1.0 + 2.0 * this.G2;
                
                let ii = i & 255; 
                let jj = j & 255;
                let gi0 = this.permMod12[ii + this.perm[jj]];
                let gi1 = this.permMod12[ii + i1 + this.perm[jj + j1]];
                let gi2 = this.permMod12[ii + 1 + this.perm[jj + 1]];
                
                let t0 = 0.5 - x0 * x0 - y0 * y0;
                if (t0 < 0) { n0 = 0.0; } 
                else {
                    t0 *= t0;
                    let x = (gi0 % 3) - 1.0;
                    let y = Math.floor(gi0 / 3) - 1.0;
                    n0 = t0 * t0 * (x * x0 + y * y0);
                }
                
                let t1 = 0.5 - x1 * x1 - y1 * y1;
                if (t1 < 0) { n1 = 0.0; } 
                else {
                    t1 *= t1;
                    let x = (gi1 % 3) - 1.0;
                    let y = Math.floor(gi1 / 3) - 1.0;
                    n1 = t1 * t1 * (x * x1 + y * y1);
                }
                
                let t2 = 0.5 - x2 * x2 - y2 * y2;
                if (t2 < 0) { n2 = 0.0; } 
                else {
                    t2 *= t2;
                    let x = (gi2 % 3) - 1.0;
                    let y = Math.floor(gi2 / 3) - 1.0;
                    n2 = t2 * t2 * (x * x2 + y * y2);
                }
                
                return 70.0 * (n0 + n1 + n2);
            }
        }

        function coordRandom(x, z, seed) {
            let rng = new Mulberry32PRNG(seed + x * 314159 + z * 271828);
            return rng.next();
        }

        function clamp01(v) { return Math.max(0, Math.min(1, v)); }
        function lerp(a, b, t) { return a + (b - a) * t; }
        function smoothstep(edge0, edge1, x) {
            const t = clamp01((x - edge0) / (edge1 - edge0));
            return t * t * (3 - 2 * t);
        }

        /**
         * ============================================================================
         * 3. GERADOR PROCEDURAL DE TEXTURAS E MATERIAIS
         * ============================================================================
         * Adicionados slots na malha (Atlas) para ícones dinâmicos de HUD.
         */
        const textureCanvas = document.createElement('canvas');
        textureCanvas.width = ATLAS_SIZE;
        textureCanvas.height = ATLAS_SIZE;
        const ctx = textureCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = false; 
        ctx.clearRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);

        /**
         * @constant {Object} PALETTE
         * Hex mappings expandido para conter vermelhos de Vida e marrons de Fome.
         */
        const PALETTE = {
            '#': 'rgba(0,0,0,0)',       
            'd': '#866043', 'D': '#593d29', 'l': '#9b7451', 
            'g': '#5e9d34', 'G': '#4b7a36', 'L': '#74c443', 
            'S': '#7d7d7d', 's': '#5e5e5e', 'H': '#9d9d9d', 
            'C': '#3b3b3b', 'c': '#6a6a6a', 'h': '#8a8a8a', 
            'W': '#3a2515', 'w': '#23140a', 'v': '#4a3320', 
            'T': '#9c7b4f', 't': '#735632', 'P': '#a88454', 
            'p': '#8f6b40', 'n': '#50381b', 'N': '#3b2711', 
            'B': '#9c4a36', 'b': '#632c1e', 'M': '#c0c0c0', 
            'E': '#3a5c22', 'e': '#4b782b', 'K': '#1a1a1a', 
            'k': '#333333', 'x': '#4d4d4d',
            '1': 'rgba(255, 255, 255, 0.90)', 
            '2': 'rgba(255, 255, 255, 0.50)', 
            '3': 'rgba(200, 230, 255, 0.20)',
            'i': '#d8d8d8', 'I': '#a0a0a0', 
            'O': '#634b33', 'o': '#866b4e',
            
            // Novas cores de UI (Sangue e Alimento)
            'r': '#ff0000', 'R': '#7a0000', 'q': '#ffcccc', 'b': '#000000',
            'm': '#d16a3b', 'u': '#904221', 'U': '#5e250f',
            'a': '#4da6ff', 'A': '#7fd6ff', 'Y': '#f7d03d',
            'O': '#ff9a2f', 'y': '#8fd65b', 'F': '#2f6b2f',
            'j': '#1b5e20', 'J': '#0d3d12', 'Q': '#b3e5fc', '=': '#81d4fa',
            'V': '#212121', 'v': '#424242', 'X': '#c62828', 'z': '#558b2f'
        };

        const TEX_DIRT = [
            "ldDddldDddlDddld", "dldDddlddDddldDd", "ddldDddldDddlDdd", "DddldDddlddDddld",
            "dDddldDddldDddlD", "lddDddldDddldDdd", "dldDddlDddldDddl", "ddlddDddldDddldD",
            "DddldDddldDddlDd", "dDddlddDddldDddl", "ldDddldDddlDddld", "dlddDddldDddldDd",
            "ddldDddldDddlDdd", "DddlddDddldDddld", "dDddldDddldDddlD", "ldDddlddDddldDdd"
        ];
        const TEX_UNKNOWN = [
            "DddddddddddddddD",
            "d1111dddddd1111d",
            "d1dd11dddd11dd1d",
            "d1ddd11dd11ddd1d",
            "dddddd1111dddddd",
            "ddddddd11ddddddd",
            "ddddddd11ddddddd",
            "dddddddddddddddd",
            "ddddddd11ddddddd",
            "ddddddd11ddddddd",
            "d1ddd11dd11ddd1d",
            "d1dd11dddd11dd1d",
            "d1111dddddd1111d",
            "DddddddddddddddD",
            "DddddddddddddddD",
            "DddddddddddddddD"
        ]; // Textura de terra com '?' estilizado       
        const TEX_GRASS_TOP = [
            "LgGggLgGggLgGggL", "gLgGggLgGggLgGgg", "ggLgGggLgGggLgGg", "GggLgGggLgGggLgG",
            "gGggLgGggLgGggLg", "LgGggLgGggLgGggL", "gLgGggLgGggLgGgg", "ggLgGggLgGggLgGg",
            "GggLgGggLgGggLgG", "gGggLgGggLgGggLg", "LgGggLgGggLgGggL", "gLgGggLgGggLgGgg",
            "ggLgGggLgGggLgGg", "GggLgGggLgGggLgG", "gGggLgGggLgGggLg", "LgGggLgGggLgGggL"
        ];
        
        const TEX_GRASS_SIDE = [
            "LgLgLgLgLgLgLgLg", "gGgGgGgGgGgGgGgG", "GgLgGgLgGgLgGgLg", "dgGddGgddGgddGgd",
            "ddddddGddddddGdd", "ldDddldDddlDddld", "dldDddlDddldDddl", "ddlddDddldDddldD",
            "DddldDddldDddlDd", "dDddlddDddldDddl", "ldDddldDddlDddld", "dlddDddldDddldDd",
            "ddldDddldDddlDdd", "DddlddDddldDddld", "dDddldDddldDddlD", "ldDddlddDddldDdd"
        ];
        
        const TEX_STONE = [
            "SHSSsSHSsSSHsHSS", "sSHSsSHSHSsSSsSH", "HSSsSHSsSHSsSHSs", "SSHsSSHsHSSsSHSH",
            "SHSsHSSsSHSsSSHs", "sSHSHSsSSHsSHSSs", "HSSsSHSsSHSHSsSH", "SSHsSHSSsHSSsSHs",
            "SHSsSSHsHSSsSHSH", "sSHSHSsSHSsSSHsH", "HSSsSHSsSHSHSsSH", "SSHsHSSsSSHsSHSs",
            "SHSsSHSHSsHSSsSH", "sSHSsSSHsSHSsSHs", "HSSsSHSsHSSsSHSH", "SSHsSHSsSSHsSHSs"
        ];
        
        const TEX_COBBLE = [
            "CccccccCccccccCc", "chhhhhCchhhhhCch", "chccccCchccccCch", "ccccccCccccccCcc",
            "CccccCccCccccCcc", "chhhCchhhCchhhCc", "chccCchccCchccCc", "ccccCccccCccccCc",
            "cCccccccCccccccC", "CchhhhhCchhhhhCc", "CchccccCchccccCc", "CccccccCccccccCc",
            "cccCccccCccccCcc", "hhCchhhCchhhCchh", "ccCchccCchccCchc", "ccCccccCccccCccc"
        ];
        
        const TEX_WOOD_SIDE = [
            "WvwWvwWvwWvwWvwW", "vWwvwWwvwWwvwWwv", "wWvWwvwWvWwvwWvW", "WvwWvwWvwWvwWvwW",
            "wWvWwvwWvWwvwWvW", "vWwvwWwvwWwvwWwv", "WvwWvwWvwWvwWvwW", "vWwvwWwvwWwvwWwv",
            "wWvWwvwWvWwvwWvW", "WvwWvwWvwWvwWvwW", "wWvWwvwWvWwvwWvW", "vWwvwWwvwWwvwWwv",
            "WvwWvwWvwWvwWvwW", "vWwvwWwvwWwvwWwv", "wWvWwvwWvWwvwWvW", "WvwWvwWvwWvwWvwW"
        ];
        
        const TEX_WOOD_TOP = [
            "vwWwWwWwWwWwWwWv", "wTTTTTTTTTTTTTTw", "WTttttttttttttTW", "wTtTTTTTTTTTTtTw",
            "WTtTttttttttTtTW", "wTtTtTTTTTTtTtTw", "WTtTtTttttTtTtTW", "wTtTtTtTTtTtTtTw",
            "WTtTtTtTTtTtTtTW", "wTtTtTttttTtTtTw", "WTtTtTTTTTTtTtTW", "wTtTttttttttTtTw",
            "WTtTTTTTTTTTTtTW", "wTttttttttttttTw", "wTTTTTTTTTTTTTTw", "vwWwWwWwWwWwWwWv"
        ];
        
        const TEX_PLANKS = [
            "PPPPPPPPPPPPPPPP", "PPpPPpPPpPPpPPpP", "PPPPPPPPPPPPPPPn", "NNNNNNNNNNNNNNNN",
            "PPPPPPPPPPPPPPPP", "pPPpPPpPPpPPpPPp", "nPPPPPPPPPPPPPPP", "NNNNNNNNNNNNNNNN",
            "PPPPPPPPPPPPPPPP", "PPpPPpPPpPPpPPpP", "PPPPPPPPPPPPPPPn", "NNNNNNNNNNNNNNNN",
            "PPPPPPPPPPPPPPPP", "pPPpPPpPPpPPpPPp", "nPPPPPPPPPPPPPPP", "NNNNNNNNNNNNNNNN"
        ];
        
        const TEX_BRICKS = [
            "MMMMMMMMMMMMMMMM", "MBBBBBBMbbbbbbbb", "MbbbbbbMBBBBBBBM", "MBBBBBBMbbbbbbbb",
            "MMMMMMMMMMMMMMMM", "BBBMbbbbbbbbMBBB", "bbbMBBBBBBBMbbbb", "BBBMbbbbbbbbMBBB",
            "MMMMMMMMMMMMMMMM", "MBBBBBBMbbbbbbbb", "MbbbbbbMBBBBBBBM", "MBBBBBBMbbbbbbbb",
            "MMMMMMMMMMMMMMMM", "BBBMbbbbbbbbMBBB", "bbbMBBBBBBBMbbbb", "BBBMbbbbbbbbMBBB"
        ];
        
        const TEX_LEAVES = [
            "Ee#EeEe#EeEe#EeE", "eEeEe#EeEe#EeEe#", "#EeEeEeEeEeEeEeE", "EeEe#EeEe#EeEe#E",
            "eEeEeEeEeEeEeEeE", "Ee#EeEe#EeEe#EeE", "eEeEeEeEeEeEeEe#", "#EeEe#EeEe#EeEeE",
            "EeEeEeEeEeEeEeEe", "eEe#EeEe#EeEe#Ee", "EeEeEeEeEeEeEeEe", "#EeEe#EeEe#EeEe#",
            "EeEeEeEeEeEeEeEe", "eEe#EeEe#EeEe#Ee", "EeEeEeEeEeEeEeEe", "e#EeEe#EeEe#EeEe"
        ];
        
        const TEX_BEDROCK = [
            "KkxKkxKkxKkxKkxK", "kxKkxKkxKkxKkxKk", "xKkxKkxKkxKkxKkx", "KkxKkxKkxKkxKkxK",
            "kxKkxKkxKkxKkxKk", "xKkxKkxKkxKkxKkx", "KkxKkxKkxKkxKkxK", "kxKkxKkxKkxKkxKk",
            "xKkxKkxKkxKkxKkx", "KkxKkxKkxKkxKkxK", "kxKkxKkxKkxKkxKk", "xKkxKkxKkxKkxKkx",
            "KkxKkxKkxKkxKkxK", "kxKkxKkxKkxKkxKk", "xKkxKkxKkxKkxKkx", "KkxKkxKkxKkxKkxK"
        ];
        
        const TEX_GLASS = [
            "1111111111111111", "1333222333333331", "1332333333333321", "1323333333333231",
            "1233333333332331", "1333333333333331", "1333333333333331", "1333333333333331",
            "1333333333333331", "1333333333333331", "1333333333333331", "1333333333333331",
            "1233333333332331", "1323333333323331", "1332223333233331", "1111111111111111"
        ];

        const TEX_FIRE = [
            "tttttttttttttttt",
            "tttttttttttttttt",
            "tttttttttYtttttt",
            "tttttYtttYtttttt",
            "tttttYttYYYttttt",
            "ttttYYYtYOYttttt",
            "tttYYYYYOOYttttt",
            "tttYOOYYOOYttttt",
            "ttYYOOOOOOYYtttt",
            "ttYOOOOOOOOYtttt",
            "ttYOROOOOROYtttt",
            "tYYORROORROYtttt",
            "tYOORRRRRROYtttt",
            "tYORRRRRRRRROYtt",
            "tYORRRRRRRRROYtt",
            "tOORRRRRRRRROOtt"
        ];

        const TEX_WATER_STILL = [
            "aaaaaaaaaaaaaaaa","aaAaaaaaaaaAaaaa","aAwaaaaaaaAwaaaa","aaAaaaaaaaaAaaaa",
            "aaaaaaaaaaaaaaaa","aaaaaaaaaaaaaaaa","aaaaaAaaaaaaaaAa","aaaaAwaaaaaaaAwa",
            "aaaaaAaaaaaaaaAa","aaaaaaaaaaaaaaaa","aaaaaaaaaaaaaaaa","aaAaaaaaaaaAaaaa",
            "aAwaaaaaaaAwaaaa","aaAaaaaaaaaAaaaa","aaaaaaaaaaaaaaaa","aaaaaaaaaaaaaaaa"
        ];

        const TEX_WATER_FLOW = [
            "aaAaaawaaaAaaawa","aaAaaawaaaAaaawa","awaaaAaaawaaaAaa","awaaaAaaawaaaAaa",
            "waaaAaaawaaaAaaa","waaaAaaawaaaAaaa","aaaAaaawaaaAaaaw","aaaAaaawaaaAaaaw",
            "aaAaaawaaaAaaawa","aaAaaawaaaAaaawa","awaaaAaaawaaaAaa","awaaaAaaawaaaAaa",
            "waaaAaaawaaaAaaa","waaaAaaawaaaAaaa","aaaAaaawaaaAaaaw","aaaAaaawaaaAaaaw"
        ];

        const TEX_WATER_WARM = [
            "TTTTTTTTTTTTTTTT","TTTTtTTTTTTTTtTT","TtTTTTTTtTTTTTTT","TTTTTTTTTTTTTTTT",
            "TTtTTTTTTtTTTTTT","TTTTTTtTTTTTTtTT","TTTTTTTTTTTTTTTT","TtTTTTTTTTTTTTTT",
            "TTTTTTtTTTTTTTTt","TTTTTTTTTTTTTTTT","TTtTTTTTTTTTtTTT","TTTTTTTTtTTTTTTT",
            "TTTTtTTTTTTTTTTT","TTTTTTTTTTtTTTTT","TtTTTTTTTTTTTTTT","TTTTTTTTTTTTTTTT"
        ];

        const TEX_SAND = [
            "sssssssswssssSss","ssSsssssssssssws","ssssswssssSsssss","wssssssssssssSss",
            "ssssSsssswssssss","sswsssssssssSsss","ssssssssSssssssw","sSssswssssssssss",
            "sssssssssssSssss","ssswsssSssssssws","ssssssssssssSsss","wsssSssssswsssss",
            "sssssswssssssssS","ssSsssssssswssss","ssssssssSsssssss","swssssssssssSsss"
        ];

        const TEX_GRAVEL = [
            "gGgwgGgggwgGGggw","wgggGgwwgGgggGgg","ggGgggGgGgwgggGg","gGwwgGggGggwgGgg",
            "GggggGgwggGgGggw","ggGgwgggGgggGgGg","gGgGggGgwwgGggGg","wwgGgGgggggGggwg",
            "gGgggwgGgGgwwgGg","GgGggGggggGgGggg","gggGgGgwgGgggGgw","wgGgggggGgGgggGg",
            "gGgwwgGgGgggGgGg","ggGgGggggwwgGggg","gGgggggGgGggGgww","wwgGgGgwgggGggGg"
        ];

        const TEX_CLAY_BLOCK = [
            "ccccCccccccCcccc","CcccccccCccccccc","ccccccCccccccccC","cccCccccccCccccc",
            "cccccccccCcccccc","cCccccCccccccccC","cccccccccccccCcc","cccccCccccCccccc",
            "Cccccccccccccccc","cccccccCcccccCcc","ccccCccccccccccc","CccccccccCccccCc",
            "ccccccCccccccccc","cccCcccccccCcccc","cccccccccCcccccc","cCcccccccccccCcc"
        ];

        const TEX_FLINT_STEEL = [
            "tttttttttttttttt","ttttttSSSttttttt","tttttSsssStttttt","tttttSsttsSttttt",
            "tttttSstttSttttt","ttttSsstttSttttt","ttttSsstttSttttt","ttttSsttttSttttt",
            "ttttSsttttSttttt","ttttSssttMMmtttt","tttttSssMmmmMMtt","tttttSstMmmmmMtt",
            "ttttttSStMmmmMMt","ttttttttMMmmMttt","tttttttttMMMtttt","tttttttttttttttt"
        ];
        
        const TEX_HELMET = [
            "################", "###iiiiiiiiii###", "##iIIIIIIIIIIi##", "##IIIIIIIIIIII##",
            "##IIIIIIIIIIII##", "##IIII####IIII##", "##IIII####IIII##", "##IIII####IIII##",
            "################", "################", "################", "################",
            "################", "################", "################", "################"
        ];
        
        const TEX_CHEST = [
            "################", "##IIII####IIII##", "##IIII####IIII##", "##IIIIIIIIIIII##",
            "###IIIIIIIIII###", "###IIIIIIIIII###", "###IIIIIIIIII###", "###IIIIIIIIII###",
            "###IIIIIIIIII###", "###IIIIIIIIII###", "###IIIIIIIIII###", "###IIIIIIIIII###",
            "################", "################", "################", "################"
        ];
        
        const TEX_LEGS = [
            "################", "###IIIIIIIIII###", "###IIIIIIIIII###", "###IIIIIIIIII###",
            "###IIII##IIII###", "###IIII##IIII###", "###IIII##IIII###", "###IIII##IIII###",
            "###IIII##IIII###", "###IIII##IIII###", "###IIII##IIII###", "################",
            "################", "################", "################", "################"
        ];
        
        const TEX_BOOTS = [
            "################", "################", "################", "################",
            "################", "################", "################", "###IIII##IIII###",
            "###IIII##IIII###", "###IIII##IIII###", "###iIIi##iIIi###", "###iiii##iiii###",
            "################", "################", "################", "################"
        ];
        
        const TEX_SHIELD = [
            "################", "#####oOOOo######", "####oOOOOOo#####", "####OOOOOOO#####",
            "####OOOOOOO#####", "####OOOOOOO#####", "####oOOOOOo#####", "#####oOOOo######",
            "######oOo#######", "#######o########", "################", "################",
            "################", "################", "################", "################"
        ];

        const TEX_DOOR_TOP = [
            "tttttttttttttttt",
            "tP###PttP###PpPt",
            "tP###PttP###PpPt",
            "tP###PttP###PpPt",
            "tP###PttP###PpPt",
            "tP###PttP###PpPt",
            "tP###PttP###PpPt",
            "tttttttttttttttt",
            "tPPppppppPPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPPppppppPPPPpPt",
            "tttttttttttttttt"
        ];

        const TEX_DOOR_BOTTOM = [
            "tttttttttttttttt",
            "tPPppppppPPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tPPppppppPPPPpPt",
            "tttttttttttttttt",
            "tPPppppppPPPPpPt",
            "tPppppppppPPPpPt",
            "tPpppppppIIIPpPt",
            "tPpppppppIIIPpPt",
            "tPppppppppPPPpPt",
            "tPppppppppPPPpPt",
            "tttttttttttttttt"
        ];

        const TEX_DOOR_SIDE = [
            "tttttttttttttttt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tppppppppppppppt",
            "tttttttttttttttt"
        ];

        // Texturas Exclusivas do Sistema de Sobrevivência (Vida)
        const TEX_HEART_FULL = [
            "################", "##bb####bb######", "#bqqb##bqqb#####", "bqrqbbbqrqb#####",
            "bqrrqqqrrqb#####", "bqrrrrrrrqb#####", "#bqrrrrrqb######", "##bqrrrqb#######",
            "###bqrqb########", "####bqb#########", "#####b##########", "################",
            "################", "################", "################", "################"
        ];
        
        const TEX_HEART_HALF = [
            "################", "##bb####bb######", "#bqqb##b##b#####", "bqrqbbb#b#b#####",
            "bqrrqqq#b#b#####", "bqrrrrr#b#b#####", "#bqrrrr#b#######", "##bqrrr#b#######",
            "###bqrq#b#######", "####bqb#b#######", "#####b#b########", "######b#########",
            "################", "################", "################", "################"
        ];
        
        const TEX_HEART_EMPTY = [
            "################", "##bb####bb######", "#b##b##b##b#####", "b#b#bbb#b#b#####",
            "b#b###b#b#b#####", "b#b#####b#b#####", "#b#b#####b######", "##b#b####b######",
            "###b#b###b######", "####b#b##b######", "#####b#b#b######", "######b#b#######",
            "#######b########", "################", "################", "################"
        ];

        // Texturas Exclusivas do Sistema de Sobrevivência (Fome)
        const TEX_MEAT_FULL = [
            "################", "#####bbbbb######", "####b11111b#####", "###b1mmuuub#####",
            "###b1muUuub#####", "###b1muUUub#####", "###buUUuub######", "####buUUub######",
            "#####buub#######", "######bb########", "################", "################",
            "################", "################", "################", "################"
        ];
        
        const TEX_MEAT_HALF = [
            "################", "#####bbbbb######", "####b11#11b#####", "###b1m#uuub#####",
            "###b1m#Uuub#####", "###b1m#UUub#####", "###bu#Uuub######", "####bu#Uub######",
            "#####b#ub#######", "######bb########", "################", "################",
            "################", "################", "################", "################"
        ];
        
        const TEX_MEAT_EMPTY = [
            "################", "#####bbbbb######", "####b##1##b#####", "###b##1##ub#####",
            "###b##1##ub#####", "###b##1##ub#####", "###b##1##ub#####", "####b##1##b#####",
            "#####b###b######", "######bb########", "################", "################",
            "################", "################", "################", "################"
        ];

        const TEX_RAW_PORKCHOP = [
            "################", "################", "#####ppppp######", "####pPPPPpp#####",
            "###ppPPfFFp#####", "###pPPffffp#####", "###pPffffff#####", "####pPfffff#####",
            "#####ppPPP######", "######ppp#######", "################", "################",
            "################", "################", "################", "################"
        ];

        const TEX_SPAWN_EGG_GREEN = [
            "################", "######LLLL######", "#####LggggL#####", "####LgGgGggL####",
            "###LgGGgggGL###", "###LgGggGGgL###", "###LgGGgGggL###", "###LgGggGGgL###",
            "####LggGggL####", "#####LgggL#####", "######LLL#######", "################",
            "################", "################", "################", "################"
        ];

        const TEX_SPAWN_EGG_PINK = [
            "################", "######PPPP######", "#####PppppP#####", "####PpPpPppP####",
            "###PpPPpppPP###", "###PpPppPPpP###", "###PpPPpPppP###", "###PpPppPPpP###",
            "####PppPppP####", "#####PpppP#####", "######PPP#######", "################",
            "################", "################", "################", "################"
        ];

        // Ovos de invocação (atlas linha 3): zumbi, ovelha, galinha, vaca, aranha
        const TEX_SPAWN_EGG_ZOMBIE = [
            "################", "######JJJJ######", "#####JjJJjJ#####", "####JjJJJJjJ####",
            "###JjJJJJJJj###", "###JjJJJJJJj###", "###JjJJJJJJj###", "###jjjjjjjjjj###",
            "####QQQQQQ####", "####QQQQQQ####", "#####QQQQ######", "################",
            "################", "################", "################", "################"
        ];
        const TEX_SPAWN_EGG_SHEEP_WHITE = [
            "################", "######1111######", "#####111111#####", "####11111111####",
            "###1111111111###", "###1111111111###", "###1111111111###", "###1111111111###",
            "####11111111####", "#####111111#####", "######1111######", "################",
            "################", "################", "################", "################"
        ];
        const TEX_SPAWN_EGG_CHICKEN = [
            "################", "######1111######", "#####111111#####", "####11111111####",
            "###1111111111###", "###1111YY1111###", "###1111YY1111###", "###1111111111###",
            "####11111111####", "#####111111#####", "######1111######", "################",
            "################", "################", "################", "################"
        ];
        const TEX_SPAWN_EGG_COW = [
            "################", "######bbbb######", "#####b1111b#####", "####b1b11b1b####",
            "###b11111111b###", "###b1b1111b1b###", "###b11111111b###", "###bbbbbbbbbb###",
            "####bbbbbbbb####", "#####bbbbbb#####", "######bbbb######", "################",
            "################", "################", "################", "################"
        ];
        const TEX_SPAWN_EGG_SPIDER = [
            "################", "######bbbb######", "#####bXbbXb#####", "####bXbbbbXb####",
            "###bXbbbbbbXb###", "###bbbbbbbbbb###", "###bXbbbbbbXb###", "####bXbbbbXb####",
            "#####bXbbXb#####", "######bbbb######", "################", "################",
            "################", "################", "################", "################"
        ];
        const TEX_SPAWN_EGG_SKELETON = [
            "################", "######iiii######", "#####i1111i#####", "####i1I11I1i####",
            "###i11111111i###", "###i11K11K11i###", "###i11111111i###", "###i11IIII11i###",
            "####i1I11I1i####", "#####i1111i#####", "######iiii######", "################",
            "################", "################", "################", "################"
        ];

        /**
         * Renderiza diretamente os pixels na sub-resolução do Grid Canvas
         */
        function drawPattern(ctx, startX, startY, patternArray) {
            for (let y = 0; y < 16; y++) {
                let row = patternArray[y];
                for (let x = 0; x < 16; x++) {
                    let char = row[x];
                    let color = PALETTE[char];
                    if (color && color !== 'rgba(0,0,0,0)') {
                        ctx.fillStyle = color;
                        ctx.fillRect(startX + x, startY + y, 1, 1);
                    }
                }
            }
        }

        function drawOreTile(ctx, tx, ty, oreColor, highlightColor = '#ffffff') {
            drawPattern(ctx, tx * 16, ty * 16, TEX_STONE);
            const spots = [[3, 3], [11, 4], [4, 12], [10, 11], [7, 7], [13, 13]];
            for (const [x, y] of spots) {
                ctx.fillStyle = oreColor;
                ctx.fillRect(tx * 16 + x, ty * 16 + y, 2, 2);
                ctx.fillStyle = '#4f4f4f';
                ctx.fillRect(tx * 16 + x + 1, ty * 16 + y + 2, 1, 1);
                ctx.fillStyle = highlightColor;
                ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
            }
        }

        function drawShapeSprite(ctx, tx, ty, shape, color, highlight) {
            const shapes = {
                raw: [
                    "................", "................", ".....CCCCC......", "...CCLLLLMCC....",
                    "..CLLMMMMMMMC...", ".CLMMMMMMMMMMC..", ".CLMMMMMMMMMMC..", ".CMMMMMMMMMMMC..",
                    "..CMMMMMMMMMC...", "...CCMMMMMCC....", ".....CCCCC......", "................",
                    "................", "................", "................", "................"
                ],
                gem: [
                    "................", ".......C........", "......CLC.......", ".....CLLMC......",
                    "....CLLMMMC.....", "...CLLMMMMMC....", "..CLLMMMMMMMC...", "...CMMMMMMMC....",
                    "....CMMMMMC.....", ".....CMMMC......", "......CMC.......", ".......C........",
                    "................", "................", "................", "................"
                ],
                lump: [
                    "................", "................", "......CCCC......", "....CCLLLMCC....",
                    "...CLLMMMMMC....", "...CLMMMMMMMC...", "...CMMMMMMMMCC..", "..CCMMMMMMMMMC..",
                    "..CMMMMMMMMMCC..", "...CCMMMMMCC....", ".....CCCCC......", "................",
                    "................", "................", "................", "................"
                ],
                dust: [
                    "................", "................", "................", "................",
                    "................", "................", ".......C........", "......CMC.......",
                    ".....CLLMC......", "....CLMMMMCC....", "...CMMMMMMMMC...", "..CMMMMMMMMMMC..",
                    "..CCCCCCCCCCCC..", "................", "................", "................"
                ]
            };
            const template = shapes[shape];
            for (let y = 0; y < 16; y++) {
                for (let x = 0; x < 16; x++) {
                    const ch = template[y][x];
                    if (ch === '.') continue;
                    ctx.fillStyle = ch === 'C' ? '#000000' : (ch === 'L' ? highlight : color);
                    ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
                }
            }
        }

        function drawToolSprite(ctx, tx, ty, type, material) {
            const c = ITEM_COLORS[material];
            const shine = material === 'netherite' ? '#7b7280' : (material === 'stone' ? '#b0b0b0' : '#ffffff');
            const dark = material === 'gold' ? '#b98a12' : (material === 'diamond' ? '#137f89' : '#333333');
            const wood = ITEM_COLORS.wood;
            const px = (x, y, color, outline = true) => {
                if (x < 0 || x > 15 || y < 0 || y > 15) return;
                if (outline) {
                    ctx.fillStyle = '#000000';
                    ctx.fillRect(tx * 16 + x - 1, ty * 16 + y, 3, 1);
                    ctx.fillRect(tx * 16 + x, ty * 16 + y - 1, 1, 3);
                }
                ctx.fillStyle = color;
                ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
            };
            const paint = (x, y, color) => {
                ctx.fillStyle = '#000000';
                ctx.fillRect(tx * 16 + x - 1, ty * 16 + y, 3, 1);
                ctx.fillRect(tx * 16 + x, ty * 16 + y - 1, 1, 3);
                ctx.fillStyle = color;
                ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
            };

            for (let i = 6; i < 15; i++) paint(15 - i, i, wood);
            if (type === 'sword') {
                for (let i = 1; i < 11; i++) {
                    px(14 - i, i, c);
                    if (i > 2 && i < 9) px(15 - i, i, shine, false);
                }
                px(4, 10, dark); px(5, 10, dark); px(6, 10, dark); px(7, 10, dark);
                px(6, 11, wood); px(7, 12, wood); px(8, 13, wood);
            } else if (type === 'axe') {
                [[4,1],[5,1],[6,2],[7,2],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4],[6,4],[3,5],[4,5]].forEach(([x,y]) => px(x,y,c));
                px(5, 2, shine, false); px(6, 3, shine, false); px(4, 6, dark);
            } else {
                for (let x = 2; x < 14; x++) px(x, 2, c);
                px(1, 3, c); px(2, 3, c); px(13, 3, c); px(14, 3, c);
                px(7, 3, shine, false); px(8, 3, shine, false); px(6, 4, dark);
            }
        }

        function drawArmorSprite(ctx, tx, ty, type) {
            const ox = tx * 16, oy = ty * 16;
            const px = (x, y, color) => { ctx.fillStyle = color; ctx.fillRect(ox + x, oy + y, 1, 1); };
            const metal = '#bfc7cf', dark = '#6f7780', shine = '#f6fbff', edge = '#111111';
            const rect = (x, y, w, h, color) => { ctx.fillStyle = color; ctx.fillRect(ox + x, oy + y, w, h); };
            if (type === 'helmet') {
                rect(4, 3, 8, 2, edge); rect(3, 5, 10, 5, edge); rect(4, 4, 8, 5, metal); rect(5, 5, 6, 2, shine); rect(4, 8, 2, 2, dark); rect(10, 8, 2, 2, dark);
            } else if (type === 'chest') {
                rect(3, 3, 10, 11, edge); rect(4, 4, 8, 9, metal); rect(2, 5, 3, 5, dark); rect(11, 5, 3, 5, dark); rect(6, 4, 4, 2, shine); rect(7, 8, 2, 5, dark);
            } else if (type === 'legs') {
                rect(4, 3, 8, 11, edge); rect(5, 4, 6, 9, metal); rect(7, 7, 2, 7, edge); rect(5, 5, 2, 2, shine); rect(9, 5, 2, 2, dark);
            } else if (type === 'boots') {
                rect(3, 8, 10, 5, edge); rect(4, 7, 3, 5, metal); rect(9, 7, 3, 5, metal); rect(3, 12, 4, 2, dark); rect(9, 12, 4, 2, dark); px(5, 8, shine); px(10, 8, shine);
            } else if (type === 'shield') {
                rect(4, 2, 8, 12, edge); rect(5, 3, 6, 9, '#8d6e63'); rect(6, 4, 4, 7, '#b08968'); rect(7, 5, 2, 5, metal); rect(5, 12, 6, 1, dark); px(6, 4, shine); px(9, 4, shine);
            }
        }

        function drawSpawnEggSprite(ctx, tx, ty, base, spot) {
            const ox = tx * 16, oy = ty * 16;
            const shape = [
                "....OOOO....",
                "...OOOOOO...",
                "..OOOOOOOO..",
                ".OOOOOOOOOO.",
                ".OOOOOOOOOO.",
                ".OOOOOOOOOO.",
                "..OOOOOOOO..",
                "...OOOOOO...",
                "....OOOO...."
            ];
            for (let y = 0; y < shape.length; y++) {
                for (let x = 0; x < shape[y].length; x++) {
                    if (shape[y][x] !== 'O') continue;
                    ctx.fillStyle = '#111111';
                    ctx.fillRect(ox + x + 1, oy + y + 2, 1, 1);
                    ctx.fillStyle = ((x * 5 + y * 3) % 7 === 0) ? spot : base;
                    ctx.fillRect(ox + x + 2, oy + y + 2, 1, 1);
                }
            }
            ctx.fillStyle = 'rgba(255,255,255,0.55)';
            ctx.fillRect(ox + 6, oy + 4, 2, 1);
        }

        function drawUtilitySprite(ctx, tx, ty, type) {
            const px = (x, y, color) => {
                ctx.fillStyle = color;
                ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
            };
            if (type === 'bucket') {
                for (let y = 4; y <= 12; y++) {
                    for (let x = 4; x <= 11; x++) {
                        if ((y === 4 && (x < 5 || x > 10)) || (y > 9 && (x < 5 || x > 10))) continue;
                        px(x, y, '#9d9d9d');
                    }
                }
                for (let x = 5; x <= 10; x++) px(x, 3, '#000000');
                for (let y = 4; y <= 12; y++) { px(3, y, '#000000'); px(12, y, '#000000'); }
                for (let x = 5; x <= 10; x++) px(x, 13, '#000000');
                px(6, 6, '#ffffff'); px(7, 6, '#ffffff'); px(8, 7, '#d8d8d8');
            } else if (type === 'torch') {
                for (let i = 5; i <= 13; i++) {
                    px(7, i, '#000000'); px(8, i, '#8b5a2b');
                }
                px(6, 2, '#ffb000'); px(7, 1, '#ffff77'); px(8, 1, '#ff5a00'); px(9, 2, '#ffb000');
                px(7, 2, '#ffdf55'); px(8, 2, '#ffdf55'); px(7, 3, '#ff7a00'); px(8, 3, '#ff7a00');
            }
        }

        function fillTile(ctx, tx, ty, colors) {
            for (let y = 0; y < 16; y++) {
                for (let x = 0; x < 16; x++) {
                    ctx.fillStyle = colors[(x * 3 + y * 5) % colors.length];
                    ctx.fillRect(tx * 16 + x, ty * 16 + y, 1, 1);
                }
            }
        }

        function drawWoodTile(ctx, tx, ty, colors, top = false) {
            fillTile(ctx, tx, ty, colors);
            const ox = tx * 16, oy = ty * 16;
            ctx.fillStyle = colors[colors.length - 1];
            if (top) {
                ctx.strokeStyle = colors[colors.length - 1];
                for (let r = 2; r <= 7; r += 2) ctx.strokeRect(ox + 8 - r, oy + 8 - r, r * 2, r * 2);
            } else {
                for (let x = 2; x < 16; x += 4) ctx.fillRect(ox + x, oy, 1, 16);
                ctx.fillStyle = colors[0];
                for (let y = 3; y < 16; y += 5) ctx.fillRect(ox, oy + y, 16, 1);
            }
        }

        function drawLeavesTile(ctx, tx, ty, colors) {
            const ox = tx * 16, oy = ty * 16;
            for (let y = 0; y < 16; y++) {
                for (let x = 0; x < 16; x++) {
                    if ((x * 7 + y * 11) % 13 === 0) continue;
                    ctx.fillStyle = colors[(x * 5 + y * 3) % colors.length];
                    ctx.fillRect(ox + x, oy + y, 1, 1);
                }
            }
        }

        function drawCraftingTableTile(ctx, tx, ty) {
            fillTile(ctx, tx, ty, ['#8b5a2b', '#7a4a22', '#9a6a35']);
            ctx.fillStyle = '#3b2711';
            for (let i = 2; i < 16; i += 4) ctx.fillRect(tx * 16 + i, ty * 16, 1, 16);
            for (let i = 4; i < 16; i += 5) ctx.fillRect(tx * 16, ty * 16 + i, 16, 1);
            ctx.fillStyle = '#c79a55';
            ctx.fillRect(tx * 16 + 3, ty * 16 + 3, 4, 4);
            ctx.fillRect(tx * 16 + 9, ty * 16 + 9, 4, 4);
        }

        function drawFurnaceTile(ctx, tx, ty) {
            fillTile(ctx, tx, ty, ['#5d5d5d', '#6e6e6e', '#4d4d4d']);
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(tx * 16 + 3, ty * 16 + 3, 10, 6);
            ctx.fillRect(tx * 16 + 4, ty * 16 + 10, 8, 3);
            ctx.fillStyle = '#ff7a00';
            ctx.fillRect(tx * 16 + 6, ty * 16 + 11, 4, 2);
            ctx.fillStyle = '#9d9d9d';
            ctx.fillRect(tx * 16 + 2, ty * 16 + 2, 12, 1);
            ctx.fillRect(tx * 16 + 2, ty * 16 + 13, 12, 1);
        }

        function drawBedTile(ctx, tx, ty) {
            const ox = tx * 16, oy = ty * 16;
            fillTile(ctx, tx, ty, ['#8b5a2b', '#704321', '#9a6332']);
            ctx.fillStyle = '#111111';
            ctx.fillRect(ox + 1, oy + 3, 14, 10);
            ctx.fillStyle = '#c4242f';
            ctx.fillRect(ox + 2, oy + 4, 12, 8);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(ox + 2, oy + 4, 4, 8);
            ctx.fillStyle = '#f0d8d8';
            ctx.fillRect(ox + 3, oy + 5, 2, 6);
            ctx.fillStyle = '#6b3f20';
            ctx.fillRect(ox + 2, oy + 12, 2, 2);
            ctx.fillRect(ox + 12, oy + 12, 2, 2);
        }

        function drawIngotSprite(ctx, tx, ty, color, shine) {
            ctx.fillStyle = '#000000';
            ctx.fillRect(tx * 16 + 3, ty * 16 + 5, 10, 6);
            ctx.fillStyle = color;
            ctx.fillRect(tx * 16 + 4, ty * 16 + 4, 8, 2);
            ctx.fillRect(tx * 16 + 3, ty * 16 + 6, 10, 4);
            ctx.fillRect(tx * 16 + 5, ty * 16 + 10, 6, 2);
            ctx.fillStyle = shine;
            ctx.fillRect(tx * 16 + 5, ty * 16 + 5, 4, 1);
        }

        // Bloco Render Line 0
        drawPattern(ctx, 0 * 16, 0, TEX_DIRT);
        drawPattern(ctx, 1 * 16, 0, TEX_GRASS_TOP);
        drawPattern(ctx, 2 * 16, 0, TEX_GRASS_SIDE);
        drawPattern(ctx, 3 * 16, 0, TEX_STONE);
        drawPattern(ctx, 4 * 16, 0, TEX_COBBLE);
        drawPattern(ctx, 5 * 16, 0, TEX_WOOD_SIDE);
        drawPattern(ctx, 6 * 16, 0, TEX_WOOD_TOP);
        drawPattern(ctx, 7 * 16, 0, TEX_LEAVES);
        fillTile(ctx, 7, 0, ['#4b7a36', '#5e9d34', '#3f6d2c', '#74c443']);
        drawPattern(ctx, 8 * 16, 0, TEX_PLANKS);
        drawPattern(ctx, 9 * 16, 0, TEX_BRICKS);
        drawPattern(ctx, 10 * 16, 0, TEX_BEDROCK);
        drawPattern(ctx, 11 * 16, 0, TEX_GLASS);
        drawPattern(ctx, 12 * 16, 0, TEX_FIRE);
        drawPattern(ctx, 13 * 16, 0, TEX_WATER_STILL);
        drawPattern(ctx, 14 * 16, 0, TEX_WATER_FLOW);
        drawPattern(ctx, 15 * 16, 0, TEX_WATER_WARM);
        drawWoodTile(ctx, 0, 7, ['#2b1a12', '#3a2417', '#1d110b'], false);
        drawWoodTile(ctx, 1, 7, ['#3b2518', '#4a2e1d', '#1d110b'], true);
        drawLeavesTile(ctx, 2, 7, ['#1f3f23', '#2d5b2f', '#17331b']);
        drawWoodTile(ctx, 3, 7, ['#f1dfb2', '#d8c083', '#4a3721'], false);
        drawWoodTile(ctx, 4, 7, ['#ead79b', '#c6a865', '#4a3721'], true);
        drawLeavesTile(ctx, 5, 7, ['#7faa3c', '#95c450', '#5e832d']);
        drawWoodTile(ctx, 6, 7, ['#5b3821', '#704629', '#2f1d11'], false);
        drawWoodTile(ctx, 7, 7, ['#684323', '#855a32', '#2f1d11'], true);
        drawLeavesTile(ctx, 8, 7, ['#244f36', '#2f7047', '#173927']);
        fillTile(ctx, 13, 0, ['rgba(45, 148, 255, 0.64)', 'rgba(96, 190, 255, 0.58)', 'rgba(32, 118, 220, 0.62)']);
        fillTile(ctx, 14, 0, ['rgba(38, 158, 200, 0.62)', 'rgba(70, 190, 180, 0.58)', 'rgba(34, 130, 190, 0.62)']);
        fillTile(ctx, 15, 0, ['rgba(27, 176, 156, 0.62)', 'rgba(58, 210, 184, 0.58)', 'rgba(34, 132, 150, 0.62)']);
        drawPattern(ctx, 12 * 16, 1 * 16, TEX_UNKNOWN); // Ficará no slot [12, 1] da UV_MAP
        // Item Render Line 1
        drawArmorSprite(ctx, 0, 1, 'helmet');
        drawArmorSprite(ctx, 1, 1, 'chest');
        drawArmorSprite(ctx, 2, 1, 'legs');
        drawArmorSprite(ctx, 3, 1, 'boots');
        drawArmorSprite(ctx, 4, 1, 'shield');
        // Porta (3 slots): parte de baixo, parte de cima e lateral (espessura)
        drawPattern(ctx, 5 * 16, 1 * 16, TEX_DOOR_BOTTOM);
        drawPattern(ctx, 6 * 16, 1 * 16, TEX_DOOR_TOP);
        drawPattern(ctx, 7 * 16, 1 * 16, TEX_DOOR_SIDE);
        drawPattern(ctx, 8 * 16, 1 * 16, TEX_SAND);
        drawPattern(ctx, 9 * 16, 1 * 16, TEX_GRAVEL);
        drawPattern(ctx, 10 * 16, 1 * 16, TEX_CLAY_BLOCK);
        fillTile(ctx, 8, 1, ['#d9c27a', '#ead58e', '#cdb36d']);
        fillTile(ctx, 9, 1, ['#444444', '#565656', '#383838']);
        fillTile(ctx, 10, 1, ['#cbd7df', '#dce7ee', '#b8c8d2']);
        drawPattern(ctx, 11 * 16, 1 * 16, TEX_FLINT_STEEL);

        // UI Status Line 2 (Para exportação Base64 nos ícones web)
        drawPattern(ctx, 0 * 16, 2 * 16, TEX_HEART_FULL);
        drawPattern(ctx, 1 * 16, 2 * 16, TEX_HEART_HALF);
        drawPattern(ctx, 2 * 16, 2 * 16, TEX_HEART_EMPTY);
        drawPattern(ctx, 3 * 16, 2 * 16, TEX_MEAT_FULL);
        drawPattern(ctx, 4 * 16, 2 * 16, TEX_MEAT_HALF);
        drawPattern(ctx, 5 * 16, 2 * 16, TEX_MEAT_EMPTY);
        drawPattern(ctx, 6 * 16, 2 * 16, TEX_RAW_PORKCHOP);
        drawPattern(ctx, 7 * 16, 2 * 16, TEX_SPAWN_EGG_GREEN);
        drawPattern(ctx, 8 * 16, 2 * 16, TEX_SPAWN_EGG_PINK);
        drawPattern(ctx, 0 * 16, 3 * 16, TEX_SPAWN_EGG_ZOMBIE);
        drawPattern(ctx, 1 * 16, 3 * 16, TEX_SPAWN_EGG_SHEEP_WHITE);
        drawPattern(ctx, 2 * 16, 3 * 16, TEX_SPAWN_EGG_CHICKEN);
        drawPattern(ctx, 3 * 16, 3 * 16, TEX_SPAWN_EGG_COW);
        drawPattern(ctx, 4 * 16, 3 * 16, TEX_SPAWN_EGG_SPIDER);
        drawPattern(ctx, 5 * 16, 3 * 16, TEX_SPAWN_EGG_SKELETON);
        drawSpawnEggSprite(ctx, 6, 3, '#9b6d42', '#f0c27b');
        drawSpawnEggSprite(ctx, 7, 3, '#7b5a2e', '#5bc0ff');
        drawSpawnEggSprite(ctx, 8, 3, '#71512c', '#d8d8d8');
        drawSpawnEggSprite(ctx, 9, 3, '#cfd6d9', '#7f8a8f');
        drawSpawnEggSprite(ctx, 10, 3, '#5c6268', '#9b1f2c');
        drawSpawnEggSprite(ctx, 11, 3, '#5c6268', '#303236');
        drawSpawnEggSprite(ctx, 12, 3, '#25252b', '#9a2230');
        drawSpawnEggSprite(ctx, 13, 3, '#777b82', '#d8d8d8');
        drawSpawnEggSprite(ctx, 14, 3, '#71b7ff', '#ffffff');

        drawOreTile(ctx, 0, 4, '#111111', '#333333');
        drawOreTile(ctx, 1, 4, '#d8af93', '#f2cfa6');
        drawOreTile(ctx, 2, 4, '#fcee4e', '#ffffaa');
        drawOreTile(ctx, 3, 4, '#4eedea', '#aaffff');
        drawOreTile(ctx, 4, 4, '#ff0000', '#ff5555');
        drawOreTile(ctx, 5, 4, '#c95e34', '#e3845b');

        drawShapeSprite(ctx, 0, 5, 'lump', '#1a1a1a', '#333333');
        drawShapeSprite(ctx, 1, 5, 'raw', '#d8af93', '#f2cfa6');
        drawShapeSprite(ctx, 2, 5, 'raw', '#fcee4e', '#ffffaa');
        drawShapeSprite(ctx, 3, 5, 'raw', '#c95e34', '#e3845b');
        drawShapeSprite(ctx, 4, 5, 'gem', '#4eedea', '#aaffff');
        drawShapeSprite(ctx, 5, 5, 'dust', '#ff0000', '#ff5555');

        const toolMaterials = ['stone', 'iron', 'gold', 'diamond', 'netherite'];
        toolMaterials.forEach((mat, i) => drawToolSprite(ctx, i, 6, 'sword', mat));
        toolMaterials.forEach((mat, i) => drawToolSprite(ctx, i + 5, 6, 'axe', mat));
        toolMaterials.forEach((mat, i) => drawToolSprite(ctx, i + 10, 6, 'pickaxe', mat));
        drawUtilitySprite(ctx, 6, 5, 'bucket');
        drawUtilitySprite(ctx, 7, 5, 'torch');
        drawCraftingTableTile(ctx, 8, 5);
        drawFurnaceTile(ctx, 9, 5);
        drawUtilitySprite(ctx, 10, 5, 'bucket');
        ctx.fillStyle = '#3aa7ff';
        ctx.fillRect(10 * 16 + 5, 5 * 16 + 8, 6, 4);
        drawIngotSprite(ctx, 11, 5, '#d8d8d8', '#ffffff');
        drawIngotSprite(ctx, 12, 5, '#f2d15b', '#ffffaa');
        drawIngotSprite(ctx, 13, 5, '#c95e34', '#e3845b');
        drawShapeSprite(ctx, 14, 5, 'raw', '#c06b3d', '#f2a06a');
        drawBedTile(ctx, 15, 5);

        const atlasTexture = new THREE.CanvasTexture(textureCanvas);
        atlasTexture.magFilter = THREE.NearestFilter; 
        atlasTexture.minFilter = THREE.NearestFilter; 
        atlasTexture.colorSpace = THREE.SRGBColorSpace; 

        function createLodAtlasTexture(srcCanvas, downscaleFactor = 4) {
            const lowResCanvas = document.createElement('canvas');
            lowResCanvas.width = Math.max(1, Math.floor(srcCanvas.width / downscaleFactor));
            lowResCanvas.height = Math.max(1, Math.floor(srcCanvas.height / downscaleFactor));
            const lowCtx = lowResCanvas.getContext('2d');
            lowCtx.imageSmoothingEnabled = true;
            lowCtx.drawImage(srcCanvas, 0, 0, lowResCanvas.width, lowResCanvas.height);

            const upscaleCanvas = document.createElement('canvas');
            upscaleCanvas.width = srcCanvas.width;
            upscaleCanvas.height = srcCanvas.height;
            const upCtx = upscaleCanvas.getContext('2d');
            upCtx.imageSmoothingEnabled = false;
            upCtx.drawImage(lowResCanvas, 0, 0, upscaleCanvas.width, upscaleCanvas.height);

            const lodTexture = new THREE.CanvasTexture(upscaleCanvas);
            lodTexture.magFilter = THREE.NearestFilter;
            lodTexture.minFilter = THREE.NearestFilter;
            lodTexture.colorSpace = THREE.SRGBColorSpace;
            return lodTexture;
        }

        const atlasTextureLod = createLodAtlasTexture(textureCanvas);

        // Materiais Nativos do Chunk Engine
        const opaqueMaterial = new THREE.MeshLambertMaterial({ map: atlasTexture, vertexColors: true, transparent: false, side: THREE.FrontSide });
        const transparentMaterial = new THREE.MeshLambertMaterial({ map: atlasTexture, vertexColors: true, transparent: true, opacity: 1.0, alphaTest: 0.05, side: THREE.DoubleSide, depthWrite: false });
        const glassMaterial = new THREE.MeshLambertMaterial({ map: atlasTexture, vertexColors: true, transparent: true, side: THREE.FrontSide, depthWrite: false });
        const waterMaterial = new THREE.MeshPhongMaterial({
            map: atlasTexture,
            vertexColors: true,
            transparent: true,
            opacity: 0.48,
            alphaTest: 0.02,
            side: THREE.DoubleSide,
            depthWrite: false,
            shininess: 95,
            specular: 0x9fd8ff,
            reflectivity: 0.35
        });

        const chunkMaterials = [opaqueMaterial, transparentMaterial, glassMaterial, waterMaterial];
        const opaqueMaterialLod = new THREE.MeshLambertMaterial({ map: atlasTextureLod, vertexColors: true, transparent: false, side: THREE.FrontSide });
        const transparentMaterialLod = new THREE.MeshLambertMaterial({ map: atlasTextureLod, vertexColors: true, transparent: true, opacity: 1.0, alphaTest: 0.05, side: THREE.DoubleSide, depthWrite: false });
        const glassMaterialLod = new THREE.MeshLambertMaterial({ map: atlasTextureLod, vertexColors: true, transparent: true, side: THREE.FrontSide, depthWrite: false });
        const waterMaterialLod = new THREE.MeshPhongMaterial({
            map: atlasTextureLod,
            vertexColors: true,
            transparent: true,
            opacity: 0.44,
            alphaTest: 0.02,
            side: THREE.DoubleSide,
            depthWrite: false,
            shininess: 70,
            specular: 0x8bc7ff,
            reflectivity: 0.25
        });
        const chunkMaterialsLod = [opaqueMaterialLod, transparentMaterialLod, glassMaterialLod, waterMaterialLod];

        const UV_MAP = {
            [BLOCKS.DIRT]: { top: [0, 0], bottom: [0, 0], side: [0, 0] },
            [BLOCKS.GRASS]: { top: [1, 0], bottom: [0, 0], side: [2, 0] },
            [BLOCKS.STONE]: { top: [3, 0], bottom: [3, 0], side: [3, 0] },
            [BLOCKS.COBBLE]: { top: [4, 0], bottom: [4, 0], side: [4, 0] },
            [BLOCKS.WOOD]: { top: [6, 0], bottom: [6, 0], side: [5, 0] },
            [BLOCKS.LEAVES]: { top: [7, 0], bottom: [7, 0], side: [7, 0] },
            [BLOCKS.PLANKS]: { top: [8, 0], bottom: [8, 0], side: [8, 0] },
            [BLOCKS.DARK_OAK_WOOD]: { top: [1, 7], bottom: [1, 7], side: [0, 7] },
            [BLOCKS.DARK_OAK_LEAVES]: { top: [2, 7], bottom: [2, 7], side: [2, 7] },
            [BLOCKS.BIRCH_WOOD]: { top: [4, 7], bottom: [4, 7], side: [3, 7] },
            [BLOCKS.BIRCH_LEAVES]: { top: [5, 7], bottom: [5, 7], side: [5, 7] },
            [BLOCKS.PINE_WOOD]: { top: [7, 7], bottom: [7, 7], side: [6, 7] },
            [BLOCKS.PINE_LEAVES]: { top: [8, 7], bottom: [8, 7], side: [8, 7] },
            [BLOCKS.BRICKS]: { top: [9, 0], bottom: [9, 0], side: [9, 0] },
            [BLOCKS.BEDROCK]: { top: [10, 0], bottom: [10, 0], side: [10, 0] },
            [BLOCKS.GLASS]: { top: [11, 0], bottom: [11, 0], side: [11, 0] },
            [BLOCKS.FIRE]: { top: [12, 0], bottom: [12, 0], side: [12, 0] },
            [BLOCKS.WATER_STILL]: { top: [13, 0], bottom: [13, 0], side: [13, 0] },
            [BLOCKS.WATER_FLOW]: { top: [14, 0], bottom: [14, 0], side: [14, 0] },
            [BLOCKS.WATER_WARM]: { top: [15, 0], bottom: [15, 0], side: [15, 0] },
            [BLOCKS.OAK_DOOR_LOWER]: { top: [7, 1], bottom: [7, 1], side: [5, 1] },
            [BLOCKS.OAK_DOOR_UPPER]: { top: [7, 1], bottom: [7, 1], side: [6, 1] },
            [BLOCKS.SAND]: { top: [8, 1], bottom: [8, 1], side: [8, 1] },
            [BLOCKS.GRAVEL]: { top: [9, 1], bottom: [9, 1], side: [9, 1] },
            [BLOCKS.CLAY_BLOCK]: { top: [10, 1], bottom: [10, 1], side: [10, 1] },
            [BLOCKS.TORCH]: { top: [7, 5], bottom: [7, 5], side: [7, 5] },
            [BLOCKS.CRAFTING_TABLE]: { top: [8, 5], bottom: [8, 5], side: [8, 5] },
            [BLOCKS.FURNACE]: { top: [9, 5], bottom: [9, 5], side: [9, 5] },
            [BLOCKS.BED]: { top: [15, 5], bottom: [8, 0], side: [15, 5] },
            [BLOCKS.COAL_ORE]: { top: [0, 4], bottom: [0, 4], side: [0, 4] },
            [BLOCKS.IRON_ORE]: { top: [1, 4], bottom: [1, 4], side: [1, 4] },
            [BLOCKS.GOLD_ORE]: { top: [2, 4], bottom: [2, 4], side: [2, 4] },
            [BLOCKS.DIAMOND_ORE]: { top: [3, 4], bottom: [3, 4], side: [3, 4] },
            [BLOCKS.REDSTONE_ORE]: { top: [4, 4], bottom: [4, 4], side: [4, 4] },
            [BLOCKS.COPPER_ORE]: { top: [5, 4], bottom: [5, 4], side: [5, 4] },
            
            [ITEMS.HELMET_IRON]: { side: [0, 1] },
            [ITEMS.CHEST_IRON]: { side: [1, 1] },
            [ITEMS.LEGS_IRON]: { side: [2, 1] },
            [ITEMS.BOOTS_IRON]: { side: [3, 1] },
            [ITEMS.SHIELD]: { side: [4, 1] },
            [ITEMS.FLINT_STEEL]: { side: [11, 1] },
            [ITEMS.RAW_PORKCHOP]: { side: [6, 2] },
            [ITEMS.SPAWN_EGG_CREEPER]: { side: [7, 2] },
            [ITEMS.SPAWN_EGG_PIG]: { side: [8, 2] },
            [ITEMS.SPAWN_EGG_ZOMBIE]: { side: [0, 3] },
            [ITEMS.SPAWN_EGG_SHEEP]: { side: [1, 3] },
            [ITEMS.SPAWN_EGG_CHICKEN]: { side: [2, 3] },
            [ITEMS.SPAWN_EGG_COW]: { side: [3, 3] },
            [ITEMS.SPAWN_EGG_SPIDER]: { side: [4, 3] },
            [ITEMS.SPAWN_EGG_SKELETON]: { side: [5, 3] },
            [ITEMS.SPAWN_EGG_VILLAGER]: { side: [6, 3] },
            [ITEMS.SPAWN_EGG_VILLAGER_ARCHER]: { side: [7, 3] },
            [ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN]: { side: [8, 3] },
            [ITEMS.SPAWN_EGG_IRON_GOLEM]: { side: [9, 3] },
            [ITEMS.SPAWN_EGG_PILLAGER]: { side: [10, 3] },
            [ITEMS.SPAWN_EGG_VINDICATOR]: { side: [11, 3] },
            [ITEMS.SPAWN_EGG_EVOKER]: { side: [12, 3] },
            [ITEMS.SPAWN_EGG_VEX]: { side: [13, 3] },
            [ITEMS.SPAWN_EGG_ALLAY]: { side: [14, 3] },
            [ITEMS.BUCKET]: { side: [6, 5] },
            [ITEMS.TORCH]: { side: [7, 5] },
            [ITEMS.WATER_BUCKET]: { side: [10, 5] },
            [ITEMS.IRON_INGOT]: { side: [11, 5] },
            [ITEMS.GOLD_INGOT]: { side: [12, 5] },
            [ITEMS.COPPER_INGOT]: { side: [13, 5] },
            [ITEMS.COOKED_PORKCHOP]: { side: [14, 5] },
            [ITEMS.COAL]: { side: [0, 5] },
            [ITEMS.RAW_IRON]: { side: [1, 5] },
            [ITEMS.RAW_GOLD]: { side: [2, 5] },
            [ITEMS.RAW_COPPER]: { side: [3, 5] },
            [ITEMS.DIAMOND]: { side: [4, 5] },
            [ITEMS.REDSTONE_DUST]: { side: [5, 5] },
            [ITEMS.SWORD_STONE]: { side: [0, 6] },
            [ITEMS.SWORD_IRON]: { side: [1, 6] },
            [ITEMS.SWORD_GOLD]: { side: [2, 6] },
            [ITEMS.SWORD_DIAMOND]: { side: [3, 6] },
            [ITEMS.SWORD_NETHERITE]: { side: [4, 6] },
            [ITEMS.AXE_STONE]: { side: [5, 6] },
            [ITEMS.AXE_IRON]: { side: [6, 6] },
            [ITEMS.AXE_GOLD]: { side: [7, 6] },
            [ITEMS.AXE_DIAMOND]: { side: [8, 6] },
            [ITEMS.AXE_NETHERITE]: { side: [9, 6] },
            [ITEMS.PICKAXE_STONE]: { side: [10, 6] },
            [ITEMS.PICKAXE_IRON]: { side: [11, 6] },
            [ITEMS.PICKAXE_GOLD]: { side: [12, 6] },
            [ITEMS.PICKAXE_DIAMOND]: { side: [13, 6] },
            [ITEMS.PICKAXE_NETHERITE]: { side: [14, 6] }
        };

        for (const [shapeId, baseId] of Object.entries(SHAPED_BLOCK_BASE)) {
            UV_MAP[Number(shapeId)] = UV_MAP[baseId] || { top: [12, 1], bottom: [12, 1], side: [12, 1] };
        }

        /**
         * ============================================================================
         * 4.X. MOBS (Creeper e Porco) - IA e Modelos 3D
         * ============================================================================
         */
        const TEX_CREEPER_FACE = [
            "Ee#EeEe#EeEe#EeE",
            "eEeEe#EeEe#EeEe#",
            "#EBBBEeEeEBBBEEe",
            "EeBBBEeEe#BBB#Ee",
            "eEeEeEBBBBeeEeEe",
            "Ee#EBBBBBBBB#EeE",
            "eEeEBBBBBBBBeeE#",
            "#EeEBB#Ee#BB#EeE",
            "EeEeBBEeEeBBEEeE",
            "eEe#EeEe#EeEe#Ee",
            "EeEeEeEeEeEeEeEe",
            "#EeEe#EeEe#EeEe#",
            "EeEeEeEeEeEeEeEe",
            "eEe#EeEe#EeEe#Ee",
            "EeEeEeEeEeEeEeEe",
            "e#EeEe#EeEe#EeEe"
        ];

        const TEX_CREEPER_BODY = [
            "gGgGggggGGgGgggg",
            "ggggGgGggggGgGgg",
            "GgGggggGgGggggGg",
            "ggggGGgGggggGGgg",
            "gGgGggggGGgGgggg",
            "ggggGgGggggGgGgg",
            "GgGggggGgGggggGg",
            "ggggGGgGggggGGgg"
        ];

        const TEX_PIG_FACE = [
            "plpppppppppppplp",
            "lppppppPpppppPpp",
            "ppppPPppppPPpppp",
            "ppPppppppppppPpp",
            "pppQQppppppQQppp",
            "pppQwppppppwQppp",
            "pppppppppppppppp",
            "pppppppppppppppp",
            "pppppnnnnnnppppp",
            "ppppnNsssssNnppp",
            "ppppnNsnnnsNnppp",
            "ppppnNsssssNnppp",
            "pppppnnnnnnppppp",
            "ppPppppppppppPpp",
            "pplppppPppppplpp",
            "lpPppppppppppPpl"
        ];

        const TEX_PIG_BODY = [
            "plppppppPppppplp",
            "lppppPpppppPpppp",
            "pppppppplppppppp",
            "ppPpppppppppPppp",
            "pplppppPpppppplp",
            "ppppPppppplppppp",
            "lppppppppppPpppl",
            "pppplppPpppppppp"
        ];

        const TEX_SHEEP_BODY = [
            "OoWOoWOoWOoWOoWO", "oWOoWOoWOoWOoWOo", "WOoWOoWOoWOoWOoW", "OoWOoWOoWOoWOoWO",
            "oWOoWOoWOoWOoWOo", "WOoWOoWOoWOoWOoW", "OoWOoWOoWOoWOoWO", "oWOoWOoWOoWOoWOo"
        ];

        const TEX_COW_BODY = [
            "MMMMMMMMWWWWMMMM", "MMWWWWMMMMMMMMMM", "MMWWWWMMMMWWMMMM", "MMMMMMMMMMWWMMMM",
            "WWWWMMMMMMMMMMMM", "WWWWMMMMMMWWWWMM", "MMMMMMMMMMWWWWMM", "MMMMWWWWMMMMMMMM"
        ];

        const TEX_CHICKEN_BODY = [
            "CCCCCCCCCCCCCCCC", "CCCCCCCCCCCCCCCC", "CCCCccccCCCCcccc", "CCCCccccCCCCcccc",
            "ccccCCCCccccCCCC", "ccccCCCCccccCCCC", "CCCCCCCLLCCCCCCC", "CCCCCCLLLLCCCCCC"
        ];

        const TEX_SHEEP_FACE = [
            "OoWOoWOoWOoWOoWO","oWOoWOoWOoWOoWOo","WOoWOossssoWOoW","OoWOossssssOoWO",
            "oWOossssssssoWOo","WOosQQssssQQsoW","OoosQwsssswQsoO","oWOossssssssoWO",
            "WOoossssssssoOW","OoWOossnnssOoWO","oWOoosnnnsoWOo","WOoWOossssoWOoW",
            "OoWOoWOoWOoWOoWO","oWOoWOoWOoWOoWOo","WOoWOoWOoWOoWOoW","OoWOoWOoWOoWOoWO"
        ];

        const TEX_COW_FACE = [
            "MMMMMMMMMMMMMMMM","MMWWWWMMMMWWWWMM","MMWWWWMMMMWWWWMM","MMWWQwMMMMwQWWMM",
            "MMMQQwMMMMwQQMMM","MMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMM","MMMMnnnnnnnnMMMM",
            "MMMmnssssssnmMMM","MMMmnssnnssnmMMM","MMMMnnnnnnnnMMMM","MMMMMMMMMMMMMMMM",
            "MMWWMMMMMMMMWWMM","MWWMMMMMMMMMMWWM","MMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMM"
        ];

        const TEX_CHICKEN_FACE = [
            "CCCCCCCCCCCCCCCC","CCCCCCCCCCCCCCCC","CCCCCCCRRRCCCCCC","CCCCCCCRRRCCCCCC",
            "CCCCCCCRRRCCCCCC","CCCCCQCCCCQCCCCC","CCCCCHCCCCHCCCCC","CCCCCCCCCCCCCCCC",
            "CCCCCCYYYYCCCCCC","CCCCCCYYYYCCCCCC","CCCCCCYRRYCCCCCC","CCCCCCCCCCCCCCCC",
            "CCCCCCCCCCCCCCCC","CCCCCCCCCCCCCCCC","cccccccccccccccc","cccccccccccccccc"
        ];

        const TEX_MOB_COD = [
            "................", "................", "................", "................",
            "..........MM....", "......mmmmMMm...", "...mmmMMMMMMMmm.", "mmmmbMMMMMMMMMm.",
            "mmmmMMMMMMMMMMm.", "...mmmmMMMMMM...", ".........MMM....", "................",
            "................", "................", "................", "................"
        ];

        const TEX_MOB_SALMON = [
            "................", "................", "................", "................",
            "..........AA....", "......RRRRAAR...", "...RRRAAAAAAARR.", "RRRRAAAAAAAAARR.",
            "RRRbAAAAAAAAARR.", "...RRRRAAAAAA...", ".........AAA....", "................",
            "................", "................", "................", "................"
        ];

        const TEX_ZOMBIE_FACE = [
            "zzzzZZZZZZZZzzzz", "zzzZZZZZZZZZZzzz", "zzZZZZZZZZZZZZzz", "zZZZZzZZZZzZZZZz",
            "zZZzzZZZZZZzzZZz", "ZZZbbZZZZZZbbZZZ", "ZZZbHHZZZZHHbZZZ", "ZZZZbbZZZZbbZZZZ",
            "ZZZZZZzzzzZZZZZZ", "ZZZZZzZZZZzZZZZZ", "ZZZZzHHHHHHzzZZZ", "ZZZZzHhhhhHzZZZZ",
            "ZZZZzzzzzzzzZZZZ", "zZZZZZZZZZZZZZZz", "zzZZZZzzzzZZZZzz", "zzzzzzzzzzzzzzzz"
        ];

        const TEX_ZOMBIE_BODY = [
            "TTTTTTTTTTTTTTTT", "TTTTTttttttTTTTT", "TTTTtTTTTTTtTTTT", "TTTttTTTTTTttTTT",
            "TTTTTTTTTTTTTTTT", "TTTTTttHHttTTTTT", "TTTTtttHHtttTTTT", "TTTttTTTTTTttTTT",
            "BBBBBBBBBBBBBBBB", "BBBBbbbbbbbbBBBB", "BBBBBBBBBBBBBBBB", "BBBbbbbbbbbbbBBB",
            "BBBbbBBBBBBbbBBB", "BBBBbbBBBBbbBBBB", "BBBBbbbbbbbbBBBB", "BBBBBBBBBBBBBBBB"
        ];

        const TEX_ZOMBIE_BODY_2 = [
            "HHHHHHHHHHHHHHHH", "HHHHHHHHHHHHHHHH", "HHHhhhhhhhhhhHHH", "HHHhhhhhhhhhhHHH",
            "HHHHHHHHHHHHHHHH", "HHHhhhhhhhhhhHHH", "HHHhhhhhhhhhhHHH", "HHHHHHHHHHHHHHHH",
            "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN",
            "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN", "NNNNNNNNNNNNNNNN"
        ];

        const TEX_ZOMBIE_BODY_3 = [
            "KKKKKKKKKKKKKKKK", "KKKKKKKKKKKKKKKK", "KKKKKKKKKKKKKKKK", "KKKkkkkkkkkkkKKK",
            "KKKkkkkkkkkkkKKK", "KKKKKKKKKKKKKKKK", "KKKkkkkkkkkkkKKK", "KKKkkkkkkkkkkKKK",
            "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR",
            "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR", "RRRRRRRRRRRRRRRR"
        ];

        const TEX_SKELETON_FACE = [
            "WWWWWWWWWWWWWWWW", "WWWwwWWWWWWwwWWW", "WWwWWWWWWWWWWwWW", "WWWWWWwwWWWWWWWW",
            "WWWWWWWWWWWWWWWW", "WWWbbbWWWWbbbWWW", "WWWbHbWWWWbHbWWW", "WWWbbbWWWWbbbWWW",
            "WWWWWWWbbWWWWWWW", "WWWWWWbbbbWWWWWW", "WWWWWWWWWWWWWWWW", "WWWbbbbbbbbbbWWW",
            "WWWbWWbWWbWWbWWW", "WWWbbbbbbbbbbWWW", "WWWWwwWWWWwwWWWW", "WWWWWWWWWWWWWWWW"
        ];

        const TEX_SKELETON_BODY = [
            "...WWWWWWWWWW...", "..WWWWWWWWWWWW..", "...WWWwwWWWWW...", "....WW..WWWW....",
            "....WW..WWWW....", ".....WWWWWW.....", "....WW....WW....", "....WWWWWWWW....",
            ".....WW..WW.....", "....WW....WW....", "....WWWWWWWW....", ".....WW..WW.....",
            "......WWWW......", "......WWWW......", "......WWWW......", ".......WW......."
        ];

        const TEX_SPIDER_FACE = [
            "ddddDDDDDDDDdddd", "dddDDDDDDDDDDddd", "ddDDDDDDDDDDDDdd", "dDDDDDDDDDDDDDDd",
            "DDDDDDDDDDDDDDDD", "DDDRRDDRRDDRRDDD", "DDDRRRDRRDRRRDDD", "DDDDRRDDDDRRDDDD",
            "DDDDDDDDDDDDDDDD", "DDDDDDddddDDDDDD", "DDDDddddddddDDDD", "DDDddddddddddDDD",
            "DDDDDDDDDDDDDDDD", "dDDDDDDDDDDDDDDd", "ddDDDDDDDDDDDDdd", "dddDDDDDDDDDDddd"
        ];

        const TEX_SPIDER_BODY = [
            "ddddDDDDDDDDdddd", "dddDDdDDDDdDDddd", "ddDDDDDDDDDDDDdd", "dDDDDddddDDDDDDd",
            "DDDDddddddddDDDD", "dDDDDddddDDDDDDd", "ddDDDDDDDDDDDDdd", "dddDDdDDDDdDDddd"
        ];

        const TEX_VILLAGER_FACE = [
            "LLLLLLLLLLLLLLLL", "LLLLLLLLLLLLLLLL", "LLLfffffffffLLLL", "LLfffffffffffLLL",
            "LLffbbbbbbbffLLL", "LfffbbfffbbfffLL", "LfffbHfffHbfffLL", "LfffffffffffffLL",
            "LfffffMMMfffffLL", "LffffMMMMMffffLL", "LLffffMMMffffLLL", "LLfffffffffffLLL",
            "LLLfffffffffLLLL", "LLLLfffffffLLLLL", "LLLLLLLLLLLLLLLL", "LLLLLLLLLLLLLLLL"
        ];

        const TEX_VILLAGER_BODY = [
            "MMMMMMMMMMMMMMMM", "MMMmmmmmmmmmmMMM", "MMmmLLLLLLLLmmMM", "MMmLLllllllLLmMM",
            "MMmLmmmmmmmmLmMM", "MMmmmLLLLLLmmmMM", "MMMmmLllllLmmMMM", "MMMMmmLLLLmmMMMM",
            "BBBBBBBBBBBBBBBB", "BBBbBBBBBBBBbBBB", "BBBbbBBBBBBbbBBB", "BBBbbbbbbbbbbBBB",
            "BBBbbBBBBBBbbBBB", "BBBBbbBBBBbbBBBB", "BBBBbbbbbbbbBBBB", "BBBBBBBBBBBBBBBB"
        ];

        const TEX_GOLEM_FACE = [
            "ccccCCCCCCCCcccc", "cccCCCCCCCCCCccc", "ccCCCCCCCCCCCCcc", "ccCCCrrCCrrCCCcc",
            "ccCCrHHCCHHrCCcc", "ccCCCrrCCrrCCCcc", "ccCCCCCCCCCCCCcc", "cccCCCCCCCCCCccc",
            "ccccCCCCCCCCcccc", "cccccCCMMCCccccc", "ccccCCMMMMCCcccc", "cccCCCMMMMCCCccc",
            "ccccCCMMMMCCcccc", "cccccCCCCCCccccc", "ccccCCCCCCCCcccc", "cccccccccccccccc"
        ];

        const TEX_GOLEM_BODY = [
            "ccccCCCCCCCCcccc", "cccCCCCCCCCCCccc", "ccCCCCCCCCCCCCcc", "ccCCCCCCCCCCCCcc",
            "ccCCCggggggCCCcc", "ccCCggggggggCCcc", "ccCCCCCCCCCCCCcc", "cccCCCCCCCCCCccc",
            "ccccCCCCCCCCcccc", "cccCCCCCCCCCCccc", "ccCCCCCCCCCCCCcc", "ccCCCCCCCCCCCCcc",
            "cccCCCCCCCCCCccc", "ccccCCCCCCCCcccc", "cccccCCCCCCccccc", "cccccccccccccccc"
        ];

        const MOB_TEX_MERGE = {
            zombie_face: { Z: '#6d8f55', z: '#3d5734', b: '#050505', B: '#151515', H: '#101010', h: '#243a23' },
            zombie_body: { T: '#1fa8c5', t: '#116f86', B: '#233f8f', b: '#12275c', H: '#5a3525' },
            skeleton: { W: '#e7ddc5', w: '#b9ad98', b: '#050505', H: '#1b1b1b', '.': 'rgba(0,0,0,0)' },
            spider: { D: '#201818', d: '#100d0d', R: '#9f1c1c' },
            villager_face: { L: '#3b2415', l: '#5a3820', f: '#b9825d', M: '#7a4828', b: '#111111', H: '#2f7d42' },
            villager_body: { M: '#6b4428', m: '#8b5a32', L: '#b98a55', l: '#9b6b3d', B: '#332013', b: '#21140c' },
            golem: { C: '#ddd9cd', c: '#a49f91', r: '#6f6b63', H: '#151515', M: '#6b6a63', g: '#5f9a55' },
            cod: { M: '#90a4ae', m: '#546e7a', b: '#263238' },
            salmon: { A: '#ff7043', R: '#e64a19', b: '#4e342e' },
            cow_face: { g: '#9e9e9e' },
            zombie_clothes_2: { H: '#5d4037', h: '#8d6e63', N: '#263238' },
            zombie_clothes_3: { K: '#4e342e', k: '#795548', R: '#3e2723' },
            spider_body: { D: '#1c1515', d: '#0d0a0a' }
        };

        const MOB_TEX_COLORS = {
            g: '#4CAF50',
            G: '#2E7D32',
            p: '#F48FB1',
            P: '#E91E63',
            l: '#f6a7c2',
            n: '#d77496',
            Q: '#101010',
            w: '#ffffff',
            N: '#b85d7d',
            O: '#ffffff',
            o: '#e6e6e6',
            W: '#FFFFFF',
            b: '#000000',
            f: '#E0A96D',
            F: '#B97A56',
            E: '#3a5c22',
            e: '#4b782b',
            s: '#ececec',
            C: '#fff8df',
            B: '#2e1e14',
            M: '#6b3f27',
            m: '#4b2a19',
            R: '#bf2f2f',
            Y: '#f2d15b',
            H: '#050505',
            L: '#d7c18f',
            c: '#bdbdbd',
            '#': 'rgba(0,0,0,0)',
            D: '#cc7ea1',
            ' ': 'rgba(0,0,0,0)'
        };

        function makePatternTexture(pattern, pixelSize = 2, paletteMerge = null) {
            const maxWidth = pattern.reduce((acc, row) => Math.max(acc, row.length), 0);
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, maxWidth * pixelSize);
            canvas.height = Math.max(1, pattern.length * pixelSize);
            const tctx = canvas.getContext('2d');
            tctx.clearRect(0, 0, canvas.width, canvas.height);
            const colors = paletteMerge ? Object.assign({}, MOB_TEX_COLORS, paletteMerge) : MOB_TEX_COLORS;

            for (let y = 0; y < pattern.length; y++) {
                const row = pattern[y].padEnd(maxWidth, ' ');
                for (let x = 0; x < maxWidth; x++) {
                    const ch = row[x];
                    const color = colors[ch];
                    if (!color || color === 'rgba(0,0,0,0)') continue;
                    tctx.fillStyle = color;
                    tctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
                }
            }

            const tex = new THREE.CanvasTexture(canvas);
            tex.magFilter = THREE.NearestFilter;
            tex.minFilter = THREE.NearestFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            return tex;
        }

        const MobTextures = {
            cache: {},
            get(type, part = 'body') {
                const key = `${type}:${part}`;
                if (this.cache[key]) return this.cache[key];
                let pattern = TEX_CREEPER_BODY;
                let merge = null;
                if (type === 'creeper' && part === 'face') pattern = TEX_CREEPER_FACE;
                else if (type === 'creeper') pattern = TEX_CREEPER_BODY;
                else if (type === 'pig' && part === 'face') pattern = TEX_PIG_FACE;
                else if (type === 'pig') pattern = TEX_PIG_BODY;
                else if (type === 'sheep' && part === 'face') pattern = TEX_SHEEP_FACE;
                else if (type === 'sheep') pattern = TEX_SHEEP_BODY;
                else if (type === 'cow' && part === 'face') { pattern = TEX_COW_FACE; merge = MOB_TEX_MERGE.cow_face; }
                else if (type === 'cow') pattern = TEX_COW_BODY;
                else if (type === 'chicken' && part === 'face') pattern = TEX_CHICKEN_FACE;
                else if (type === 'chicken') pattern = TEX_CHICKEN_BODY;
                else if (type === 'zombie' && part === 'face') { pattern = TEX_ZOMBIE_FACE; merge = MOB_TEX_MERGE.zombie_face; }
                else if (type === 'zombie' && part === 'body2') { pattern = TEX_ZOMBIE_BODY_2; merge = MOB_TEX_MERGE.zombie_clothes_2; }
                else if (type === 'zombie' && part === 'body3') { pattern = TEX_ZOMBIE_BODY_3; merge = MOB_TEX_MERGE.zombie_clothes_3; }
                else if (type === 'zombie') { pattern = TEX_ZOMBIE_BODY; merge = MOB_TEX_MERGE.zombie_body; }
                else if (type === 'skeleton' && part === 'face') { pattern = TEX_SKELETON_FACE; merge = MOB_TEX_MERGE.skeleton; }
                else if (type === 'skeleton') { pattern = TEX_SKELETON_BODY; merge = MOB_TEX_MERGE.skeleton; }
                else if ((type === 'villager' || type === 'villager_archer' || type === 'villager_swordsman') && part === 'face') { pattern = TEX_VILLAGER_FACE; merge = MOB_TEX_MERGE.villager_face; }
                else if (type === 'villager' || type === 'villager_archer' || type === 'villager_swordsman') { pattern = TEX_VILLAGER_BODY; merge = MOB_TEX_MERGE.villager_body; }
                else if (type === 'iron_golem' && part === 'face') { pattern = TEX_GOLEM_FACE; merge = MOB_TEX_MERGE.golem; }
                else if (type === 'iron_golem') { pattern = TEX_GOLEM_BODY; merge = MOB_TEX_MERGE.golem; }
                else if (type === 'spider' && part === 'face') { pattern = TEX_SPIDER_FACE; merge = MOB_TEX_MERGE.spider; }
                else if (type === 'spider') { pattern = TEX_SPIDER_BODY; merge = MOB_TEX_MERGE.spider_body; }
                else if (type === 'cod' && part === 'face') { pattern = TEX_MOB_COD; merge = MOB_TEX_MERGE.cod; }
                else if (type === 'cod') { pattern = TEX_MOB_COD; merge = MOB_TEX_MERGE.cod; }
                else if (type === 'salmon' && part === 'face') { pattern = TEX_MOB_SALMON; merge = MOB_TEX_MERGE.salmon; }
                else if (type === 'salmon') { pattern = TEX_MOB_SALMON; merge = MOB_TEX_MERGE.salmon; }
                this.cache[key] = makePatternTexture(pattern, 2, merge);
                return this.cache[key];
            }
        };

        function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
        const HOSTILE_MOB_TYPES = new Set(['creeper', 'zombie', 'skeleton', 'spider', 'pillager', 'vindicator', 'evoker', 'vex']);
        const VILLAGE_MOB_TYPES = new Set(['villager', 'villager_archer', 'villager_swordsman', 'iron_golem']);
        const DEFENDER_MOB_TYPES = new Set(['villager_archer', 'villager_swordsman', 'iron_golem']);
        const ILLAGER_MOB_TYPES = new Set(['pillager', 'vindicator', 'evoker', 'vex']);
        function isHostileMob(m) { return !!m && m.alive && HOSTILE_MOB_TYPES.has(m.type); }
        function isVillageMob(m) { return !!m && m.alive && VILLAGE_MOB_TYPES.has(m.type); }
        function isDefenderMob(m) { return !!m && m.alive && DEFENDER_MOB_TYPES.has(m.type); }
        function isVillagerOrPlayerTarget(m) { return isVillageMob(m); }
        function findNearestMob(pos, predicate, maxDist = 12) {
            if (!Engine || !Engine.mobs || !Engine.mobs.mobs) return null;
            let best = null;
            let bestD2 = maxDist * maxDist;
            for (const m of Engine.mobs.mobs) {
                if (!predicate(m)) continue;
                const d2 = m.pos.distanceToSquared(pos);
                if (d2 < bestD2) {
                    bestD2 = d2;
                    best = m;
                }
            }
            return best;
        }
        function mobCenter(m) {
            const height = m && m._modelBounds ? (m._modelBounds.max.y * 0.55) : 0.9;
            return m.pos.clone().add(new THREE.Vector3(0, height, 0));
        }
        function findNearestBed(pos, maxDist = 18) {
            if (!Engine || !Engine.world) return null;
            const px = Math.floor(pos.x), py = Math.floor(pos.y), pz = Math.floor(pos.z);
            let best = null;
            let bestD2 = maxDist * maxDist;
            for (let x = px - maxDist; x <= px + maxDist; x++) {
                for (let z = pz - maxDist; z <= pz + maxDist; z++) {
                    for (let y = Math.max(1, py - 4); y <= Math.min(CHUNK_HEIGHT - 2, py + 5); y++) {
                        if (Engine.world.getBlock(x, y, z) !== BLOCKS.BED) continue;
                        const d2 = (x + 0.5 - pos.x) ** 2 + (y + 0.35 - pos.y) ** 2 + (z + 0.5 - pos.z) ** 2;
                        if (d2 < bestD2) {
                            bestD2 = d2;
                            best = { x, y, z };
                        }
                    }
                }
            }
            return best;
        }

        class BaseMob {
            constructor(type, pos) {
                this.type = type;
                this.textureVariant = 1;
                this.pos = pos.clone();
                this.vel = new THREE.Vector3(0, 0, 0);
                this.yaw = 0;
                this.alive = true;
                this.hp = 10;
                this.hurtCooldown = 0;
                this.wanderTime = 0;
                this.wanderDir = new THREE.Vector3(0, 0, 1);
                this.scaredTime = 0;
                this.target = null;
                this.eyeLook = 0;
                this.eyeLookTarget = 0;
                this.eyeLookTimer = 0;
                this.blinkTimer = 0.8 + Math.random() * 2.2;
                this.blinkTime = 0;
                this.mesh = this.createMesh();
                this.mesh.position.copy(this.pos);
            }

            createMesh() {
                const bodyPart = 'body';
                const bodyTex = MobTextures.get(this.type, bodyPart);
                const faceTex = MobTextures.get(this.type, 'face');
                const matBody = new THREE.MeshLambertMaterial({ map: bodyTex, transparent: true, alphaTest: 0.5 });
                const matFace = new THREE.MeshLambertMaterial({ map: faceTex, transparent: true, alphaTest: 0.5 });
                const group = new THREE.Group();
                const solidMats = {};
                const matSolid = (color) => {
                    if (!solidMats[color]) solidMats[color] = new THREE.MeshLambertMaterial({ color });
                    return solidMats[color];
                };

                // Medidas aproximadas do Minecraft (em blocos)
                const addBox = (w, h, d, x, y, z, useFaceFront = false) => {
                    const g = new THREE.BoxGeometry(w, h, d);
                    const mats = useFaceFront
                        ? [matBody, matBody, matBody, matBody, matFace, matBody]
                        : matBody;
                    const m = new THREE.Mesh(g, mats);
                    m.position.set(x, y, z);
                    group.add(m);
                    return m;
                };

                const addColoredBox = (w, h, d, x, y, z, color) => {
                    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matSolid(color));
                    m.position.set(x, y, z);
                    group.add(m);
                    return m;
                };

                if (this.type === 'creeper') {
                    // Corpo
                    this._body = addBox(0.5, 0.75, 0.25, 0, 0.75, 0);
                    // Cabeça
                    this._head = addBox(0.5, 0.5, 0.5, 0, 1.25, 0, true);
                    // Pernas
                    this._legs = [];
                    this._legs.push(addBox(0.25, 0.5, 0.25, -0.15, 0.25, -0.12));
                    this._legs.push(addBox(0.25, 0.5, 0.25,  0.15, 0.25, -0.12));
                    this._legs.push(addBox(0.25, 0.5, 0.25, -0.15, 0.25,  0.12));
                    this._legs.push(addBox(0.25, 0.5, 0.25,  0.15, 0.25,  0.12));
                } else if (this.type === 'zombie' || this.type === 'skeleton') {
                    // Player-like, two blocks tall.
                    this._modelBounds = { min: new THREE.Vector3(-0.42, 0, -0.34), max: new THREE.Vector3(0.42, 2.0, 0.58) };
                    this._head = addBox(0.5, 0.5, 0.5, 0, 1.75, 0, true);
                    this._body = addBox(0.5, 0.75, 0.25, 0, 1.125, 0);
                    this._legs = [
                        addBox(0.22, 0.75, 0.22, -0.13, 0.375, 0),
                        addBox(0.22, 0.75, 0.22,  0.13, 0.375, 0)
                    ];
                    this._arms = [];
                    if (this.type === 'zombie') {
                        this._arms.push(addBox(0.18, 0.22, 0.82, -0.34, 1.22, 0.42));
                        this._arms.push(addBox(0.18, 0.22, 0.82,  0.34, 1.22, 0.42));
                        addColoredBox(0.11, 0.07, 0.018, -0.12, 1.78, 0.257, 0x060606);
                        addColoredBox(0.11, 0.07, 0.018,  0.12, 1.78, 0.257, 0x060606);
                        addColoredBox(0.24, 0.04, 0.018, 0, 1.62, 0.257, 0x24331f);
                        addColoredBox(0.52, 0.08, 0.26, 0, 1.52, 0, 0x1587a3);
                    } else {
                        this._arms.push(addBox(0.12, 0.72, 0.12, -0.36, 1.05, 0));
                        this._arms.push(addBox(0.12, 0.72, 0.12,  0.36, 1.05, 0));
                        addColoredBox(0.38, 0.07, 0.08, 0, 1.38, 0.01, 0xe8e1cf);
                        addColoredBox(0.34, 0.055, 0.07, 0, 1.2, 0.02, 0xe8e1cf);
                        addColoredBox(0.3, 0.055, 0.07, 0, 1.02, 0.02, 0xe8e1cf);
                        addColoredBox(0.09, 0.4, 0.08, 0, 0.9, 0, 0xd9d0bc);
                        const bowMat = new THREE.MeshLambertMaterial({ color: 0x6d4c41 });
                        const stringMat = new THREE.MeshLambertMaterial({ color: 0xe0e0e0 });
                        this._bow = new THREE.Group();
                        const bowBody = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.05), bowMat);
                        const bowString = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.5, 0.025), stringMat);
                        bowBody.rotation.z = 0.28;
                        bowString.position.set(0.08, 0, 0);
                        this._bow.add(bowBody);
                        this._bow.add(bowString);
                        this._bow.position.set(0.45, 1.05, 0.16);
                        group.add(this._bow);
                    }
                } else if (this.type === 'spider') {
                    this._modelBounds = { min: new THREE.Vector3(-0.92, 0, -0.56), max: new THREE.Vector3(0.92, 0.72, 0.72) };
                    this._body = addBox(0.64, 0.3, 0.62, 0, 0.42, -0.08);
                    this._abdomen = addBox(0.76, 0.38, 0.72, 0, 0.45, -0.42);
                    this._head = addBox(0.46, 0.28, 0.38, 0, 0.46, 0.35, true);
                    this._fangs = [
                        addColoredBox(0.045, 0.12, 0.04, -0.08, 0.32, 0.58, 0xe6ded0),
                        addColoredBox(0.045, 0.12, 0.04,  0.08, 0.32, 0.58, 0xe6ded0)
                    ];
                    this._spiderEyes = [
                        addColoredBox(0.055, 0.055, 0.02, -0.14, 0.52, 0.555, 0x8b1010),
                        addColoredBox(0.055, 0.055, 0.02, -0.045, 0.54, 0.56, 0xb51f1f),
                        addColoredBox(0.055, 0.055, 0.02,  0.045, 0.54, 0.56, 0xb51f1f),
                        addColoredBox(0.055, 0.055, 0.02,  0.14, 0.52, 0.555, 0x8b1010)
                    ];
                    this._legs = [];
                    for (let side = -1; side <= 1; side += 2) {
                        for (let i = 0; i < 4; i++) {
                            const z = -0.44 + i * 0.24;
                            const upper = addBox(0.46, 0.07, 0.07, side * 0.42, 0.36, z);
                            const lower = addBox(0.5, 0.06, 0.06, side * 0.78, 0.23, z + (i - 1.5) * 0.035);
                            upper.rotation.z = side * (0.28 + i * 0.03);
                            lower.rotation.z = side * (-0.22 - i * 0.025);
                            this._legs.push(upper, lower);
                        }
                    }
                } else if (this.type === 'cod' || this.type === 'salmon') {
                    const fishTex = MobTextures.get(this.type, 'face');
                    const fishMat = new THREE.MeshLambertMaterial({ map: fishTex, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
                    const g = new THREE.BoxGeometry(0.55, 0.38, 0.12);
                    const m = new THREE.Mesh(g, fishMat);
                    m.position.set(0, 0.45, 0);
                    group.add(m);
                    this._body = m;
                    this._head = m;
                    this._legs = [];
                } else if (this.type === 'allay' || this.type === 'vex') {
                    this._modelBounds = { min: new THREE.Vector3(-0.32, 0, -0.25), max: new THREE.Vector3(0.32, 0.92, 0.35) };
                    const friendly = this.type === 'allay';
                    const bodyColor = friendly ? 0x75c7ff : 0x777b82;
                    const wingColor = friendly ? 0xbfe8ff : 0x9a9da3;
                    this._body = addColoredBox(0.3, 0.42, 0.18, 0, 0.45, 0, bodyColor);
                    this._head = addColoredBox(0.36, 0.34, 0.32, 0, 0.82, 0.03, friendly ? 0x86d4ff : 0x858990);
                    this._eyes = [
                        addColoredBox(0.055, 0.07, 0.02, -0.075, 0.85, 0.205, friendly ? 0xffffff : 0xb51622),
                        addColoredBox(0.055, 0.07, 0.02,  0.075, 0.85, 0.205, friendly ? 0xffffff : 0xb51622)
                    ];
                    this._wings = [
                        addColoredBox(0.3, 0.04, 0.38, -0.27, 0.54, -0.04, wingColor),
                        addColoredBox(0.3, 0.04, 0.38,  0.27, 0.54, -0.04, wingColor)
                    ];
                    this._arms = [
                        addColoredBox(0.08, 0.34, 0.08, -0.23, 0.43, 0.08, bodyColor),
                        addColoredBox(0.08, 0.34, 0.08,  0.23, 0.43, 0.08, bodyColor)
                    ];
                    this._heldDisplay = addColoredBox(0.16, 0.16, 0.16, 0, 0.35, 0.23, 0xffffff);
                    this._heldDisplay.visible = false;
                    this._legs = [
                        addColoredBox(0.07, 0.22, 0.07, -0.08, 0.12, 0, bodyColor),
                        addColoredBox(0.07, 0.22, 0.07,  0.08, 0.12, 0, bodyColor)
                    ];
                    if (!friendly) {
                        this._tool = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.04), matSolid(0xd8d8d8));
                        this._tool.position.set(0.32, 0.42, 0.16);
                        this._tool.rotation.z = -0.45;
                        group.add(this._tool);
                    }
                } else if (this.type === 'pillager' || this.type === 'vindicator' || this.type === 'evoker') {
                    this._modelBounds = { min: new THREE.Vector3(-0.42, 0, -0.34), max: new THREE.Vector3(0.42, 1.95, 0.52) };
                    const isPillager = this.type === 'pillager';
                    const isVindicator = this.type === 'vindicator';
                    const isEvoker = this.type === 'evoker';
                    const robeColor = isPillager ? 0x8e2630 : (isVindicator ? 0x2c3035 : 0x17171d);
                    const trimColor = isPillager ? 0x4b1118 : (isVindicator ? 0x555b62 : 0x3a3044);
                    this._head = addColoredBox(0.52, 0.52, 0.52, 0, 1.62, 0, 0x787f86);
                    addColoredBox(0.44, 0.08, 0.038, 0, 1.74, 0.282, 0x17191d);
                    addColoredBox(0.18, 0.035, 0.04, -0.12, 1.68, 0.294, 0x24272b);
                    addColoredBox(0.18, 0.035, 0.04,  0.12, 1.68, 0.294, 0x24272b);
                    this._nose = addColoredBox(0.13, 0.2, 0.1, 0, 1.54, 0.322, 0x666d73);
                    addColoredBox(0.18, 0.035, 0.035, 0, 1.43, 0.313, 0x4b5055);
                    this._eyes = [
                        addColoredBox(0.065, 0.075, 0.022, -0.105, 1.66, 0.292, 0x080808),
                        addColoredBox(0.065, 0.075, 0.022,  0.105, 1.66, 0.292, 0x080808)
                    ];
                    this._body = addColoredBox(0.58, 0.9, 0.32, 0, 0.88, 0, robeColor);
                    addColoredBox(0.62, 0.08, 0.36, 0, 0.84, 0, isPillager ? 0x3b1218 : 0x111111);
                    addColoredBox(0.09, 0.78, 0.035, -0.2, 0.93, 0.182, trimColor);
                    addColoredBox(0.09, 0.78, 0.035,  0.2, 0.93, 0.182, trimColor);
                    addColoredBox(0.42, 0.1, 0.34, 0, 1.22, 0, isEvoker ? 0x3d334d : 0xb1b1aa);
                    addColoredBox(0.18, 0.08, 0.035, 0, 1.08, 0.183, isPillager ? 0xd2c7aa : 0x8a8f96);
                    if (isPillager) {
                        addColoredBox(0.5, 0.1, 0.35, 0, 0.58, 0, 0x641720);
                    } else if (isVindicator) {
                        addColoredBox(0.42, 0.06, 0.35, 0, 1.04, 0, 0x777d84);
                    } else {
                        addColoredBox(0.46, 0.18, 0.035, 0, 1.05, 0.183, 0x22222b);
                        addColoredBox(0.12, 0.5, 0.035, 0, 0.72, 0.184, 0x3d334d);
                    }
                    this._arms = [
                        addColoredBox(0.16, 0.62, 0.16, -0.4, 0.96, 0.08, 0x7b8086),
                        addColoredBox(0.16, 0.62, 0.16,  0.4, 0.96, 0.08, 0x7b8086)
                    ];
                    addColoredBox(0.17, 0.16, 0.17, -0.4, 0.71, 0.08, trimColor);
                    addColoredBox(0.17, 0.16, 0.17,  0.4, 0.71, 0.08, trimColor);
                    this._legs = [
                        addColoredBox(0.17, 0.48, 0.17, -0.15, 0.24, 0, 0x202226),
                        addColoredBox(0.17, 0.48, 0.17,  0.15, 0.24, 0, 0x202226)
                    ];
                    if (isPillager) {
                        this._bow = new THREE.Group();
                        this._bow.add(new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 0.055), matSolid(0x5a3420)));
                        this._bow.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.05), matSolid(0xd8d8d8)));
                        const stock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.12), matSolid(0x3d2417));
                        stock.position.z = -0.08;
                        this._bow.add(stock);
                        this._bow.position.set(0, 1.06, 0.26);
                        group.add(this._bow);
                    } else if (isVindicator) {
                        this._tool = new THREE.Group();
                        this._tool.add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.05), matSolid(0x6d4c41)));
                        const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.05), matSolid(0xd8d8d8));
                        axeHead.position.y = 0.28;
                        this._tool.add(axeHead);
                        this._tool.position.set(0.5, 0.92, 0.18);
                        this._tool.rotation.z = -0.35;
                        group.add(this._tool);
                    }
                } else if (this.type === 'villager' || this.type === 'villager_archer' || this.type === 'villager_swordsman') {
                    this._modelBounds = { min: new THREE.Vector3(-0.42, 0, -0.34), max: new THREE.Vector3(0.42, 1.95, 0.52) };
                    const isPlainVillager = this.type === 'villager';
                    const robeColor = this.type === 'villager_archer' ? 0x5f8437 : (this.type === 'villager_swordsman' ? 0x555d76 : 0x7a4a2a);
                    const beltColor = this.type === 'villager' ? 0x3b2414 : 0x2e2e2e;
                    this._head = addBox(0.5, 0.5, 0.5, 0, 1.64, 0, true);
                    this._brow = addColoredBox(0.42, 0.065, 0.04, 0, 1.73, 0.275, 0x3b2415);
                    this._nose = addColoredBox(0.14, 0.22, 0.13, 0, 1.55, 0.335, 0xa06a48);
                    addColoredBox(0.16, 0.035, 0.035, 0, 1.42, 0.326, 0x754323);
                    this._body = addBox(0.58, 0.9, 0.32, 0, 0.88, 0);
                    this._robe = addColoredBox(0.64, 0.66, 0.38, 0, 0.64, 0, robeColor);
                    this._belt = addColoredBox(0.66, 0.085, 0.4, 0, 0.83, 0, beltColor);
                    this._collar = addColoredBox(0.48, 0.09, 0.39, 0, 1.28, 0, 0xb98a55);
                    addColoredBox(0.12, 0.58, 0.04, -0.22, 0.9, 0.205, 0x5b341c);
                    addColoredBox(0.12, 0.58, 0.04,  0.22, 0.9, 0.205, 0x5b341c);
                    if (isPlainVillager) {
                        this._arms = [
                            addColoredBox(0.46, 0.13, 0.14, -0.04, 1.0, 0.25, 0x8b5a32),
                            addColoredBox(0.46, 0.13, 0.14,  0.04, 0.86, 0.25, 0x7a4a2a)
                        ];
                        this._arms[0].rotation.z = -0.08;
                        this._arms[1].rotation.z = 0.08;
                        addColoredBox(0.11, 0.13, 0.15, -0.28, 1.0, 0.255, 0xa06a48);
                        addColoredBox(0.11, 0.13, 0.15,  0.28, 0.86, 0.255, 0xa06a48);
                    } else {
                        this._arms = [
                            addColoredBox(0.18, 0.66, 0.18, -0.42, 0.92, 0.08, 0x9f6644),
                            addColoredBox(0.18, 0.66, 0.18,  0.42, 0.92, 0.08, 0x9f6644)
                        ];
                    }
                    this._legs = [
                        addColoredBox(0.18, 0.48, 0.18, -0.16, 0.24, 0, 0x3a2415),
                        addColoredBox(0.18, 0.48, 0.18,  0.16, 0.24, 0, 0x3a2415)
                    ];
                    if (this.type === 'villager_archer') {
                        addColoredBox(0.68, 0.08, 0.4, 0, 1.18, 0, 0x6f8f42);
                        addColoredBox(0.22, 0.22, 0.08, -0.32, 1.2, 0.02, 0x7c8f52);
                        addColoredBox(0.22, 0.22, 0.08,  0.32, 1.2, 0.02, 0x7c8f52);
                        this._bow = new THREE.Group();
                        this._bow.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.05), matSolid(0x6d4c41)));
                        this._bow.children[0].rotation.z = 0.28;
                        const string = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.55, 0.025), matSolid(0xe0e0e0));
                        string.position.x = 0.08;
                        this._bow.add(string);
                        this._bow.position.set(0.52, 1.0, 0.15);
                        group.add(this._bow);
                    }
                    if (this.type === 'villager_swordsman') {
                        addColoredBox(0.68, 0.1, 0.4, 0, 1.16, 0, 0x858ba0);
                        addColoredBox(0.2, 0.2, 0.08, -0.32, 1.18, 0.02, 0x9aa1b2);
                        addColoredBox(0.2, 0.2, 0.08,  0.32, 1.18, 0.02, 0x9aa1b2);
                        this._tool = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.05), matSolid(0xd8d8d8));
                        this._tool.position.set(0.5, 0.92, 0.18);
                        this._tool.rotation.z = -0.35;
                        group.add(this._tool);
                    }
                } else if (this.type === 'iron_golem') {
                    this._modelBounds = { min: new THREE.Vector3(-0.62, 0, -0.42), max: new THREE.Vector3(0.62, 2.65, 0.58) };
                    this._head = addBox(0.58, 0.58, 0.58, 0, 2.18, 0.06, true);
                    this._body = addBox(0.86, 1.1, 0.42, 0, 1.32, 0);
                    addColoredBox(0.34, 0.08, 0.04, 0, 2.27, 0.36, 0x6f6b63);
                    addColoredBox(0.42, 0.14, 0.04, 0, 2.02, 0.36, 0x6b6a63);
                    addColoredBox(0.52, 0.18, 0.04, 0, 1.72, 0.24, 0x5f9a55);
                    addColoredBox(0.2, 0.5, 0.035, -0.36, 1.3, 0.235, 0x5f9a55);
                    addColoredBox(0.22, 0.34, 0.035, 0.34, 1.03, 0.235, 0x6fa25f);
                    this._arms = [
                        addBox(0.26, 1.15, 0.26, -0.64, 1.2, 0),
                        addBox(0.26, 1.15, 0.26,  0.64, 1.2, 0)
                    ];
                    this._legs = [
                        addBox(0.28, 0.8, 0.28, -0.22, 0.4, 0),
                        addBox(0.28, 0.8, 0.28,  0.22, 0.4, 0)
                    ];
                } else if (this.type === 'pig') {
                    this._modelBounds = { min: new THREE.Vector3(-0.42, 0, -0.31), max: new THREE.Vector3(0.42, 1.25, 0.82) };
                    this._body = addBox(0.72, 0.46, 0.62, 0, 0.53, 0);
                    this._head = addBox(0.44, 0.44, 0.44, 0, 0.68, 0.46, true);
                    this._snout = addColoredBox(0.26, 0.18, 0.12, 0, 0.61, 0.74, 0xd77496);
                    this._nostrils = [
                        addColoredBox(0.035, 0.035, 0.018, -0.055, 0.61, 0.805, 0x7b3448),
                        addColoredBox(0.035, 0.035, 0.018,  0.055, 0.61, 0.805, 0x7b3448)
                    ];
                    this._ears = [
                        addColoredBox(0.14, 0.24, 0.08, -0.18, 1.13, 0.42, 0xf6a7c2),
                        addColoredBox(0.14, 0.24, 0.08,  0.18, 1.13, 0.42, 0xf6a7c2)
                    ];
                    this._eyes = [
                        addColoredBox(0.055, 0.07, 0.02, -0.105, 0.75, 0.69, 0x161616),
                        addColoredBox(0.055, 0.07, 0.02,  0.105, 0.75, 0.69, 0x161616)
                    ];
                    this._eyeHighlights = [
                        addColoredBox(0.018, 0.018, 0.024, -0.092, 0.765, 0.705, 0xffffff),
                        addColoredBox(0.018, 0.018, 0.024,  0.118, 0.765, 0.705, 0xffffff)
                    ];
                    this._legs = [];
                    this._legs.push(addBox(0.16, 0.32, 0.16, -0.23, 0.16, -0.2));
                    this._legs.push(addBox(0.16, 0.32, 0.16,  0.23, 0.16, -0.2));
                    this._legs.push(addBox(0.16, 0.32, 0.16, -0.23, 0.16,  0.2));
                    this._legs.push(addBox(0.16, 0.32, 0.16,  0.23, 0.16,  0.2));
                } else if (this.type === 'sheep') {
                    this._modelBounds = { min: new THREE.Vector3(-0.48, 0, -0.31), max: new THREE.Vector3(0.48, 1.24, 0.72) };
                    this._body = addBox(0.84, 0.58, 0.62, 0, 0.62, 0);
                    this._woolPuffs = [];
                    for (let ix = -1; ix <= 1; ix++) {
                        for (let iz = -1; iz <= 1; iz++) {
                            if (Math.abs(ix) + Math.abs(iz) > 2) continue;
                            this._woolPuffs.push(addColoredBox(0.24, 0.18, 0.2, ix * 0.27, 0.99, iz * 0.2, 0xf3f3ee));
                        }
                    }
                    this._woolPuffs.push(addColoredBox(0.34, 0.2, 0.28, 0, 1.14, 0, 0xffffff));
                    this._head = addBox(0.4, 0.42, 0.36, 0, 0.78, 0.52, true);
                    this._ears = [
                        addColoredBox(0.12, 0.12, 0.07, -0.24, 0.86, 0.52, 0xded8cf),
                        addColoredBox(0.12, 0.12, 0.07,  0.24, 0.86, 0.52, 0xded8cf)
                    ];
                    this._eyes = [
                        addColoredBox(0.055, 0.07, 0.02, -0.1, 0.83, 0.705, 0x121212),
                        addColoredBox(0.055, 0.07, 0.02,  0.1, 0.83, 0.705, 0x121212)
                    ];
                    this._eyeHighlights = [
                        addColoredBox(0.018, 0.018, 0.024, -0.087, 0.846, 0.72, 0xffffff),
                        addColoredBox(0.018, 0.018, 0.024,  0.113, 0.846, 0.72, 0xffffff)
                    ];
                    this._legs = [];
                    this._legs.push(addBox(0.16, 0.34, 0.16, -0.25, 0.17, -0.2));
                    this._legs.push(addBox(0.16, 0.34, 0.16,  0.25, 0.17, -0.2));
                    this._legs.push(addBox(0.16, 0.34, 0.16, -0.25, 0.17,  0.2));
                    this._legs.push(addBox(0.16, 0.34, 0.16,  0.25, 0.17,  0.2));
                } else if (this.type === 'cow') {
                    this._modelBounds = { min: new THREE.Vector3(-0.53, 0, -0.32), max: new THREE.Vector3(0.53, 1.32, 0.81) };
                    this._body = addBox(0.92, 0.56, 0.64, 0, 0.63, 0);
                    this._head = addBox(0.5, 0.48, 0.42, 0, 0.84, 0.52, true);
                    this._snout = addColoredBox(0.3, 0.16, 0.11, 0, 0.76, 0.75, 0xb98261);
                    this._ears = [
                        addColoredBox(0.16, 0.12, 0.08, -0.31, 0.93, 0.48, 0x6b3f27),
                        addColoredBox(0.16, 0.12, 0.08,  0.31, 0.93, 0.48, 0x6b3f27)
                    ];
                    this._horns = [
                        addColoredBox(0.08, 0.16, 0.08, -0.17, 1.24, 0.48, 0xe8dcc5),
                        addColoredBox(0.08, 0.16, 0.08,  0.17, 1.24, 0.48, 0xe8dcc5)
                    ];
                    this._eyes = [
                        addColoredBox(0.06, 0.075, 0.02, -0.12, 0.89, 0.735, 0x101010),
                        addColoredBox(0.06, 0.075, 0.02,  0.12, 0.89, 0.735, 0x101010)
                    ];
                    this._eyeHighlights = [
                        addColoredBox(0.018, 0.018, 0.024, -0.104, 0.908, 0.75, 0xffffff),
                        addColoredBox(0.018, 0.018, 0.024,  0.136, 0.908, 0.75, 0xffffff)
                    ];
                    this._legs = [];
                    this._legs.push(addBox(0.18, 0.42, 0.18, -0.28, 0.21, -0.2));
                    this._legs.push(addBox(0.18, 0.42, 0.18,  0.28, 0.21, -0.2));
                    this._legs.push(addBox(0.18, 0.42, 0.18, -0.28, 0.21,  0.2));
                    this._legs.push(addBox(0.18, 0.42, 0.18,  0.28, 0.21,  0.2));
                } else {
                    this._modelBounds = { min: new THREE.Vector3(-0.48, 0, -0.21), max: new THREE.Vector3(0.48, 0.92, 0.61) };
                    this._body = addBox(0.44, 0.42, 0.36, 0, 0.38, 0);
                    this._head = addBox(0.32, 0.32, 0.32, 0, 0.68, 0.3, true);
                    this._wings = [
                        addColoredBox(0.28, 0.05, 0.42, -0.34, 0.41, 0, 0xf1ead8),
                        addColoredBox(0.28, 0.05, 0.42,  0.34, 0.41, 0, 0xf1ead8)
                    ];
                    this._beak = addColoredBox(0.18, 0.09, 0.13, 0, 0.64, 0.54, 0xf2c230);
                    this._comb = addColoredBox(0.12, 0.16, 0.08, 0, 0.84, 0.27, 0xc62828);
                    this._eyes = [
                        addColoredBox(0.028, 0.05, 0.018, -0.075, 0.72, 0.47, 0x080808),
                        addColoredBox(0.028, 0.05, 0.018,  0.075, 0.72, 0.47, 0x080808)
                    ];
                    this._legs = [];
                    this._legs.push(addBox(0.08, 0.28, 0.08, -0.12, 0.14, 0.04));
                    this._legs.push(addBox(0.08, 0.28, 0.08,  0.12, 0.14, 0.04));
                }

                group.traverse(o => {
                    if (!o.isMesh) return;
                    o.castShadow = true;
                    o.receiveShadow = true;
                });
                return group;
            }

            getAABB() {
                if (this._modelBounds) {
                    return {
                        min: this.pos.clone().add(this._modelBounds.min),
                        max: this.pos.clone().add(this._modelBounds.max)
                    };
                }
                let half;
                if (this._modelHalf) half = this._modelHalf;
                else if (this.type === 'zombie' || this.type === 'skeleton') half = new THREE.Vector3(0.35, 1.0, 0.35);
                else if (this.type === 'creeper') half = new THREE.Vector3(0.35, 0.9, 0.35);
                else if (this.type === 'spider') half = new THREE.Vector3(0.6, 0.5, 0.6);
                else if (this.type === 'cod' || this.type === 'salmon') half = new THREE.Vector3(0.35, 0.25, 0.35);
                else if (this.type === 'pig') half = new THREE.Vector3(0.45, 0.5, 0.45);
                else if (this.type === 'chicken') half = new THREE.Vector3(0.35, 0.5, 0.35);
                else half = new THREE.Vector3(0.55, 0.6, 0.45);
                return {
                    min: new THREE.Vector3(this.pos.x - half.x, this.pos.y, this.pos.z - half.z),
                    max: new THREE.Vector3(this.pos.x + half.x, this.pos.y + half.y * 2, this.pos.z + half.z)
                };
            }

            takeHit(fromPos, damage) {
                if (!this.alive) return;
                if (this.hurtCooldown > 0) return;
                this.hp -= damage;
                this.hurtCooldown = 0.35;
                this.scaredTime = Math.max(this.scaredTime, 4.0);

                // Knockback leve
                const dir = this.pos.clone().sub(fromPos);
                dir.y = 0;
                if (dir.lengthSq() > 0.0001) dir.normalize();
                this.vel.add(dir.multiplyScalar(3.5));
                this.vel.y += 2.0;

                if (this.hp <= 0) {
                    this.die();
                }
            }

            die() {
                this.alive = false;
                if (this.mesh && Engine.scene) Engine.scene.remove(this.mesh);
            }

            findGroundY(world, x, yStart, z) {
                let y = Math.floor(yStart);
                for (let i = 0; i < 6; i++) {
                    const b = world.getBlock(x, y - 1, z);
                    if (b !== BLOCKS.AIR && b < 100) return y;
                    y--;
                }
                return yStart;
            }

            _isWaterBlock(b) {
                return b === BLOCKS.WATER_STILL || b === BLOCKS.WATER_FLOW || b === BLOCKS.WATER_WARM;
            }

            _tryMoveFish(world, desiredVel, dt) {
                const wx = Math.floor(this.pos.x), wy = Math.floor(this.pos.y), wz = Math.floor(this.pos.z);
                const inWater = this._isWaterBlock(world.getBlock(wx, wy, wz));
                this.wanderTime -= dt;
                if (this.wanderTime <= 0) {
                    this.wanderTime = 1.2 + Math.random() * 2.2;
                    const a = Math.random() * Math.PI * 2;
                    this.wanderDir.set(Math.cos(a) * 0.4, (Math.random() - 0.5) * 0.15, Math.sin(a) * 0.4);
                }
                const want = this.wanderDir;
                this.vel.x += (want.x - this.vel.x) * 5 * dt;
                this.vel.z += (want.z - this.vel.z) * 5 * dt;
                if (inWater) {
                    this.vel.y += (want.y - this.vel.y) * 3 * dt;
                    this.vel.y *= 0.94;
                } else {
                    this.vel.y -= 14 * dt;
                }
                const next = this.pos.clone().add(this.vel.clone().multiplyScalar(dt));
                const nx = Math.floor(next.x), ny = Math.floor(next.y), nz = Math.floor(next.z);
                const nb = world.getBlock(nx, ny, nz);
                if (!this._isWaterBlock(nb) && nb !== BLOCKS.AIR && nb < 100 && !DOOR.isDoorBlock(nb)) {
                    this.vel.multiplyScalar(-0.25);
                    return;
                }
                this.pos.copy(next);
            }

            tryMove(world, desiredVel, dt) {
                if (this.type === 'cod' || this.type === 'salmon') {
                    this._tryMoveFish(world, desiredVel, dt);
                    return;
                }
                // Física/colisão simples: aplica gravidade e testa blocos no "pé" e "corpo"
                const GR = 18.0;
                const passiveLand = this.type === 'pig' || this.type === 'sheep' || this.type === 'cow' || this.type === 'chicken' ||
                    this.type === 'villager' || this.type === 'villager_archer' || this.type === 'villager_swordsman' || this.type === 'iron_golem';
                this.vel.x += (desiredVel.x - this.vel.x) * 8 * dt;
                this.vel.z += (desiredVel.z - this.vel.z) * 8 * dt;
                const curX = Math.floor(this.pos.x), curY = Math.floor(this.pos.y), curZ = Math.floor(this.pos.z);
                const inWater = this._isWaterBlock(world.getBlock(curX, curY, curZ));
                const footBlock = world.getBlock(curX, Math.floor(this.pos.y - 0.06), curZ);
                const wasOnGround = footBlock !== BLOCKS.AIR && footBlock < 100 && !DOOR.isDoorBlock(footBlock) && !this._isWaterBlock(footBlock);
                if (inWater && !passiveLand) {
                    this.vel.y += (1.4 - this.vel.y) * 3.5 * dt;
                    this.vel.multiplyScalar(0.96);
                } else {
                    this.vel.y -= GR * dt;
                }

                const next = this.pos.clone().add(this.vel.clone().multiplyScalar(dt));
                const feetX = Math.floor(next.x);
                const feetZ = Math.floor(next.z);
                let y = next.y;

                const isSolid = (bx, by, bz) => {
                    const b = world.getBlock(bx, by, bz);
                    if (b === BLOCKS.AIR || b >= 100 || DOOR.isDoorBlock(b)) return false;
                    if (b === BLOCKS.FIRE || b === BLOCKS.TORCH || b === BLOCKS.WATER_STILL || b === BLOCKS.WATER_FLOW || b === BLOCKS.WATER_WARM) return false;
                    return true;
                };

                const isWaterAt = (x, yy, z) => this._isWaterBlock(world.getBlock(Math.floor(x), Math.floor(yy), Math.floor(z)));

                if (passiveLand && (isWaterAt(next.x, next.y, next.z) || isWaterAt(next.x, next.y + 0.45, next.z))) {
                    next.x = this.pos.x;
                    next.z = this.pos.z;
                    this.vel.x *= -0.35;
                    this.vel.z *= -0.35;
                    if (this.scaredTime <= 0) this.wanderTime = 0;
                }

                // Colisão vertical (chão)
                if (isSolid(feetX, Math.floor(y - 0.05), feetZ)) {
                    y = Math.floor(y) + 1;
                    this.vel.y = 0;
                }

                // Colisão horizontal (muito simples)
                const bodyY = Math.floor(y);
                let blockedHorizontal = false;
                if (isSolid(Math.floor(next.x), bodyY, Math.floor(this.pos.z))) {
                    next.x = this.pos.x; this.vel.x = 0;
                    blockedHorizontal = true;
                }
                if (isSolid(Math.floor(this.pos.x), bodyY, Math.floor(next.z))) {
                    next.z = this.pos.z; this.vel.z = 0;
                    blockedHorizontal = true;
                }
                if (blockedHorizontal && passiveLand && this.scaredTime > 0 && wasOnGround) {
                    this.vel.y = this.type === 'chicken' ? 4.0 : 5.2;
                }

                next.y = y;
                this.pos.copy(next);
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                if (this.hurtCooldown > 0) this.hurtCooldown -= dt;
                if (this.scaredTime > 0) this.scaredTime -= dt;

                // Animação de pernas simples
                this._animT = (this._animT || 0) + dt * (0.5 + this.vel.length() * 0.7);
                const swing = Math.sin(this._animT * 8) * 0.35;
                if (this._legs) {
                    for (let i = 0; i < this._legs.length; i++) {
                        this._legs[i].rotation.x = (i % 2 === 0 ? swing : -swing);
                    }
                }
                if (this.type === 'pig' || this.type === 'sheep' || this.type === 'cow' || this.type === 'chicken') {
                    this._animatePassiveDetails(dt, swing);
                }

                this.mesh.position.copy(this.pos);
                this.mesh.rotation.y = this.yaw;
            }

            _animatePassiveDetails(dt, swing) {
                this.eyeLookTimer -= dt;
                if (this.eyeLookTimer <= 0) {
                    this.eyeLookTimer = 0.8 + Math.random() * 1.6;
                    this.eyeLookTarget = (Math.random() - 0.5) * 0.035;
                }
                this.eyeLook += (this.eyeLookTarget - this.eyeLook) * Math.min(1, dt * 8);

                this.blinkTimer -= dt;
                if (this.blinkTimer <= 0) {
                    this.blinkTime = 0.13;
                    this.blinkTimer = 1.7 + Math.random() * 3.2;
                }
                if (this.blinkTime > 0) this.blinkTime -= dt;
                const blinkScale = this.blinkTime > 0 ? 0.12 : 1.0;

                const moveEye = (eye, index) => {
                    if (!eye) return;
                    if (eye.userData.baseX === undefined) {
                        eye.userData.baseX = eye.position.x;
                        eye.userData.baseY = eye.position.y;
                    }
                    eye.position.x = eye.userData.baseX + this.eyeLook;
                    eye.scale.y = blinkScale;
                    eye.position.y = eye.userData.baseY - (1 - blinkScale) * 0.025;
                    eye.visible = this.type !== 'chicken' || this.blinkTime <= 0;
                };
                if (this._eyes) this._eyes.forEach(moveEye);
                if (this._eyeHighlights) {
                    this._eyeHighlights.forEach((h) => {
                        if (!h) return;
                        if (h.userData.baseX === undefined) h.userData.baseX = h.position.x;
                        h.position.x = h.userData.baseX + this.eyeLook;
                        h.visible = this.blinkTime <= 0;
                    });
                }
                if (this._ears) {
                    this._ears.forEach((ear, i) => {
                        ear.rotation.z = (i === 0 ? -1 : 1) * (0.12 + Math.sin(this._animT * 5 + i) * 0.08);
                    });
                }
                if (this._comb) this._comb.rotation.z = Math.sin(this._animT * 7) * 0.08;
                if (this._wings) {
                    this._wings[0].rotation.z = 0.12 + Math.abs(swing) * 0.25;
                    this._wings[1].rotation.z = -0.12 - Math.abs(swing) * 0.25;
                }
            }
        }

        class CreeperMob extends BaseMob {
            constructor(pos) {
                super('creeper', pos);
                this.fuse = 0;
                this.fuseMax = 2.0;
                this.lastKnownPlayer = null;
                this.primedByFlint = false;
                this.flashAccum = 0;
            }

            primeFuseFromFlint() {
                this.primedByFlint = true;
                this.fuse = Math.max(this.fuse, 0.01);
            }

            explode() {
                if (!this.alive) return;
                const center = new THREE.Vector3(Math.floor(this.pos.x), Math.floor(this.pos.y + 0.3), Math.floor(this.pos.z));
                const radius = 2;

                // Dano no player (só no survival; applyDamage já filtra)
                const p = Engine.yawObj.position.clone();
                const dist = p.distanceTo(this.pos);
                const dmg = Math.floor(clamp(18 - dist * 6, 0, 18));
                if (dmg > 0) Engine.applyDamage(dmg);
                if (Engine.mobs) {
                    for (const m of Engine.mobs.mobs) {
                        if (!m.alive || m === this) continue;
                        const md = m.pos.distanceTo(this.pos);
                        const mobDmg = Math.floor(clamp(16 - md * 6, 0, 16));
                        if (mobDmg > 0) m.takeHit(this.pos, mobDmg);
                    }
                }

                // Destrói blocos (exceto bedrock) em um raio pequeno
                for (let x = -radius; x <= radius; x++) {
                    for (let y = -radius; y <= radius; y++) {
                        for (let z = -radius; z <= radius; z++) {
                            const d = Math.sqrt(x*x + y*y + z*z);
                            if (d > radius + 0.35) continue;
                            const bx = center.x + x, by = center.y + y, bz = center.z + z;
                            const b = Engine.world.getBlock(bx, by, bz);
                            if (b !== BLOCKS.AIR && b < 100 && b !== BLOCKS.BEDROCK) {
                                Engine.world.setBlock(bx, by, bz, BLOCKS.AIR);
                                Engine.particles.spawn(bx, by, bz, b);
                            }
                        }
                    }
                }

                Engine.particles.spawnSmokeBurst(this.pos, 42);
                FireSystem.igniteNearby(center, 2);
                this.die();
            }

            update(dt, playerPos) {
                if (!this.alive) return;

                const isSurvival = (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL);
                const villageTarget = findNearestMob(this.pos, isVillageMob, 10);
                const playerCanFight = isSurvival && !gameState.player.isDead;
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!playerCanFight || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? targetMob.pos : playerPos;
                const toTarget = targetPos.clone().sub(this.pos);
                const dist = toTarget.length();
                toTarget.y = 0;
                const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0,0,1);

                let desired = new THREE.Vector3(0,0,0);
                if (playerCanFight || targetMob || this.primedByFlint) {
                    // IA de perseguição: avança e faz strafe leve para evitar ficar preso
                    this.lastKnownPlayer = targetPos.clone();
                    const strafe = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.002) * 0.65);
                    desired.copy(dir).multiplyScalar(dist > 2.0 ? 2.6 : 0.4).add(strafe);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(2.6);
                    this.yaw = Math.atan2(desired.x, desired.z);

                    // Fuse (explosão) quando perto
                    if (dist < 2.4 || this.primedByFlint) this.fuse += dt;
                    else this.fuse = Math.max(0, this.fuse - dt * 1.5);

                    // "sinal" visual: cresce um pouco
                    const s = 1.0 + clamp(this.fuse / this.fuseMax, 0, 1) * 0.2;
                    this.mesh.scale.setScalar(s);
                    this.flashAccum += dt * (10 + clamp(this.fuse / this.fuseMax, 0, 1) * 18);
                    const white = (Math.sin(this.flashAccum) > 0.35);
                    this.mesh.traverse((obj) => {
                        if (!obj.material) return;
                        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                        for (const m of mats) {
                            if (!m.emissive) continue;
                            m.emissive.setHex(white ? 0xffffff : 0x000000);
                            m.emissiveIntensity = white ? 0.85 : 0.0;
                        }
                    });

                    if (this.fuse >= this.fuseMax) {
                        this.explode();
                        return;
                    }
                } else {
                    // Criativo: pacífico, passeia
                    this.fuse = 0;
                    this.primedByFlint = false;
                    this.flashAccum = 0;
                    this.mesh.scale.setScalar(1.0);
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.8);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }

                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
            }
        }

        class PigMob extends BaseMob {
            constructor(pos, type = 'pig') {
                super(type, pos);
            }

            takeHit(fromPos, damage) {
                super.takeHit(fromPos, damage);
                if (this.alive) this.scaredTime = 2.0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;

                const toPlayer = this.pos.clone().sub(playerPos);
                toPlayer.y = 0;
                const dist = toPlayer.length();
                const away = toPlayer.lengthSq() > 0.0001 ? toPlayer.normalize() : new THREE.Vector3(1,0,0);

                let desired = new THREE.Vector3(0,0,0);
                if (this.scaredTime > 0) {
                    // Foge com mais velocidade e "vira" para longe do player
                    const zig = new THREE.Vector3(-away.z, 0, away.x).multiplyScalar(Math.sin(performance.now() * 0.004 + this.pos.x) * 0.6);
                    desired.copy(away).multiplyScalar(3.2).add(zig);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(3.2);
                    this.yaw = Math.atan2(away.x, away.z);
                } else {
                    // Passeio pacífico, mas evita chegar muito perto do player
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 4.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(dist < 2.0 ? 0.0 : 1.1);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }

                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
            }

            die() {
                if (!this.alive) return;
                if (this.type === 'pig') {
                    const drops = 1 + Math.floor(Math.random() * 3);
                    for (let i = 0; i < drops; i++) {
                        Engine.drops.spawn(this.pos.x, this.pos.y + 0.2, this.pos.z, ITEMS.RAW_PORKCHOP);
                    }
                }
                super.die();
            }
        }

        class SheepMob extends PigMob {
            constructor(pos) { super(pos, 'sheep'); }
        }

        class CowMob extends PigMob {
            constructor(pos) { super(pos, 'cow'); }
        }

        class ChickenMob extends PigMob {
            constructor(pos) { super(pos, 'chicken'); }
        }

        class VillagerMob extends PigMob {
            constructor(pos, type = 'villager') {
                super(pos, type);
                this.hp = 20;
                this.sleeping = false;
                this.sleepBed = null;
                this.sleepZTimer = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                const night = Engine.dayNight && Engine.dayNight.isNight();
                if (!night && this.sleeping) {
                    this.sleeping = false;
                    this.sleepBed = null;
                    this.mesh.rotation.z = 0;
                    this.mesh.scale.set(1, 1, 1);
                    if (this._eyes) this._eyes.forEach((eye) => { eye.scale.y = 1; });
                }
                if (night) {
                    if (!this.sleeping) {
                        const bed = findNearestBed(this.pos, 14);
                        if (bed && this.pos.distanceTo(new THREE.Vector3(bed.x + 0.5, bed.y + 1, bed.z + 0.5)) < 1.8) {
                            this.sleeping = true;
                            this.sleepBed = bed;
                        } else if (bed && !findNearestMob(this.pos, isHostileMob, 9)) {
                            const target = new THREE.Vector3(bed.x + 0.5, bed.y + 1, bed.z + 0.5);
                            const dir = target.sub(this.pos);
                            dir.y = 0;
                            if (dir.lengthSq() > 0.0001) dir.normalize();
                            this.yaw = Math.atan2(dir.x, dir.z);
                            this.tryMove(Engine.world, dir.multiplyScalar(1.15), dt);
                            BaseMob.prototype.update.call(this, dt, playerPos);
                            return;
                        }
                    }
                    if (this.sleeping && this.sleepBed) {
                        this.pos.set(this.sleepBed.x + 0.5, this.sleepBed.y + 0.62, this.sleepBed.z + 0.5);
                        this.vel.set(0, 0, 0);
                        this.sleepZTimer -= dt;
                        if (this.sleepZTimer <= 0) {
                            this.sleepZTimer = 1.1 + Math.random() * 0.6;
                            if (Engine.particles) Engine.particles.spawnSleepZ(this.pos.clone().add(new THREE.Vector3(0, 0.6, 0)));
                        }
                        if (this._eyes) {
                            this._eyes.forEach((eye) => {
                                eye.scale.y = 0.08;
                            });
                        }
                        this.mesh.position.copy(this.pos);
                        this.mesh.rotation.set(0, Math.PI / 2, Math.PI / 2);
                        return;
                    }
                }
                const threat = findNearestMob(this.pos, isHostileMob, 8);
                if (threat && this.type === 'villager') {
                    const away = this.pos.clone().sub(threat.pos);
                    away.y = 0;
                    if (away.lengthSq() > 0.0001) away.normalize();
                    const zig = new THREE.Vector3(-away.z, 0, away.x).multiplyScalar(Math.sin(performance.now() * 0.004 + this.pos.z) * 0.55);
                    const desired = away.multiplyScalar(2.6).add(zig);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(2.6);
                    this.yaw = Math.atan2(away.x, away.z);
                    this.tryMove(Engine.world, desired, dt);
                    BaseMob.prototype.update.call(this, dt, playerPos);
                    return;
                }
                super.update(dt, playerPos);
            }
        }

        class VillagerArcherMob extends VillagerMob {
            constructor(pos) {
                super(pos, 'villager_archer');
                this.shootCooldown = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.shootCooldown -= dt;
                const target = findNearestMob(this.pos, isHostileMob, 12);
                if (target) {
                    const toTarget = target.pos.clone().sub(this.pos);
                    const dist = toTarget.length();
                    toTarget.y = 0;
                    const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    let desired = new THREE.Vector3(0, 0, 0);
                    const pull = dist - 7.0;
                    desired.copy(dir).multiplyScalar(clamp(pull, -1.0, 1.0));
                    desired.add(new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.002 + this.pos.x) * 0.5));
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(1.55);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (this.shootCooldown <= 0 && dist < 13 && dist > 1.2 && Engine.mobs) {
                        this.shootCooldown = 1.8;
                        const origin = this.pos.clone().add(new THREE.Vector3(0, 1.25, 0));
                        const aim = mobCenter(target).sub(origin).normalize();
                        Engine.mobs.spawnArrow(origin, aim, this, isHostileMob, 3);
                    }
                    this.tryMove(Engine.world, desired, dt);
                    BaseMob.prototype.update.call(this, dt, playerPos);
                } else {
                    super.update(dt, playerPos);
                }
                if (this._bow) this._bow.rotation.z = Math.sin((this._animT || 0) * 4) * 0.08;
            }
        }

        class VillagerSwordsmanMob extends VillagerMob {
            constructor(pos) {
                super(pos, 'villager_swordsman');
                this.attackCooldown = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.attackCooldown -= dt;
                const target = findNearestMob(this.pos, isHostileMob, 9);
                if (target) {
                    const toTarget = target.pos.clone().sub(this.pos);
                    toTarget.y = 0;
                    const dist = toTarget.length();
                    const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    const desired = dir.clone().multiplyScalar(dist > 1.45 ? 2.35 : 0.1);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (dist < 1.65 && this.attackCooldown <= 0) {
                        this.attackCooldown = 0.75;
                        target.takeHit(this.pos, 4);
                    }
                    this.tryMove(Engine.world, desired, dt);
                    BaseMob.prototype.update.call(this, dt, playerPos);
                    if (this._tool) this._tool.rotation.x = Math.sin((this._animT || 0) * 14) * 0.45;
                    return;
                }
                super.update(dt, playerPos);
            }
        }

        class IronGolemMob extends PigMob {
            constructor(pos) {
                super(pos, 'iron_golem');
                this.hp = 80;
                this.attackCooldown = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.attackCooldown -= dt;
                const target = findNearestMob(this.pos, isHostileMob, 14);
                if (target) {
                    const toTarget = target.pos.clone().sub(this.pos);
                    toTarget.y = 0;
                    const dist = toTarget.length();
                    const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    const desired = dir.clone().multiplyScalar(dist > 2.0 ? 1.65 : 0.15);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (dist < 2.15 && this.attackCooldown <= 0) {
                        this.attackCooldown = 1.1;
                        target.takeHit(this.pos, 10);
                        target.vel.y += 5.5;
                    }
                    this.tryMove(Engine.world, desired, dt);
                    BaseMob.prototype.update.call(this, dt, playerPos);
                    if (this._arms && this._arms.length >= 2) {
                        const swing = Math.max(0, 1 - this.attackCooldown / 1.1);
                        this._arms[0].rotation.x = -Math.sin(swing * Math.PI) * 1.0;
                        this._arms[1].rotation.x = -Math.sin(swing * Math.PI) * 1.0;
                    }
                    return;
                }
                this.wanderTime -= dt;
                if (this.wanderTime <= 0) {
                    this.wanderTime = 2.5 + Math.random() * 4.5;
                    const a = Math.random() * Math.PI * 2;
                    this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                }
                const desired = this.wanderDir.clone().multiplyScalar(0.55);
                this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                this.tryMove(Engine.world, desired, dt);
                BaseMob.prototype.update.call(this, dt, playerPos);
            }
        }

        class CodMob extends BaseMob {
            constructor(pos) {
                super('cod', pos);
                this.hp = 8;
            }
            update(dt, playerPos) {
                if (!this.alive) return;
                this.tryMove(Engine.world, new THREE.Vector3(0, 0, 0), dt);
                super.update(dt, playerPos);
            }
        }

        class SalmonMob extends BaseMob {
            constructor(pos) {
                super('salmon', pos);
                this.hp = 8;
            }
            update(dt, playerPos) {
                if (!this.alive) return;
                this.tryMove(Engine.world, new THREE.Vector3(0, 0, 0), dt);
                super.update(dt, playerPos);
            }
        }

        class AllayMob extends BaseMob {
            constructor(pos) {
                super('allay', pos);
                this.hp = 10;
                this.heldItemId = null;
                this.carryCount = 0;
                this.blinkTimer = 1.2 + Math.random() * 2.0;
                this.blinkTime = 0;
            }

            receiveItem(itemId) {
                this.heldItemId = itemId;
                this.carryCount = 0;
                if (this._heldDisplay) {
                    this._heldDisplay.visible = true;
                    const mat = this._heldDisplay.material;
                    if (mat && mat.color) mat.color.setHex(getParticleColorForBlock(itemId));
                }
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                let targetPos = playerPos.clone().add(new THREE.Vector3(0, 1.35, 0));
                if (this.heldItemId && Engine.drops) {
                    let best = null;
                    let bestD2 = 10 * 10;
                    for (const item of Engine.drops.items) {
                        if (item.blockId !== this.heldItemId) continue;
                        const d2 = item.mesh.position.distanceToSquared(this.pos);
                        if (d2 < bestD2) { bestD2 = d2; best = item; }
                    }
                    if (best) targetPos = best.mesh.position.clone().add(new THREE.Vector3(0, 0.25, 0));
                    if (best && Math.sqrt(bestD2) < 0.55) {
                        const idx = Engine.drops.items.indexOf(best);
                        if (idx >= 0) {
                            Engine.scene.remove(best.mesh);
                            best.mesh.geometry.dispose();
                            Engine.drops.items.splice(idx, 1);
                            this.carryCount++;
                        }
                    }
                    if (this.carryCount > 0 && this.pos.distanceTo(playerPos) < 1.2) {
                        while (this.carryCount > 0 && Engine.drops.pickupItem(this.heldItemId)) this.carryCount--;
                    }
                }
                const toTarget = targetPos.sub(this.pos);
                const dist = toTarget.length();
                if (dist > 0.05) {
                    const desired = toTarget.normalize().multiplyScalar(clamp(dist * 2.2, 0.8, 4.0));
                    this.pos.add(desired.multiplyScalar(dt));
                    this.yaw = Math.atan2(desired.x, desired.z);
                }
                this.pos.y += Math.sin(performance.now() * 0.004 + this.pos.x) * 0.002;
                BaseMob.prototype.update.call(this, dt, playerPos);
                this._animateFlyingDetails(dt);
            }

            _animateFlyingDetails(dt) {
                const flap = Math.sin(performance.now() * 0.018) * 0.65;
                if (this._wings) {
                    this._wings[0].rotation.z = 0.25 + flap;
                    this._wings[1].rotation.z = -0.25 - flap;
                }
                if (this._heldDisplay) this._heldDisplay.rotation.y += dt * 4;
                this.blinkTimer -= dt;
                if (this.blinkTimer <= 0) {
                    this.blinkTime = 0.14;
                    this.blinkTimer = 1.7 + Math.random() * 3.0;
                }
                if (this.blinkTime > 0) this.blinkTime -= dt;
                const blinkScale = this.blinkTime > 0 ? 0.15 : 1;
                if (this._eyes) this._eyes.forEach(e => e.scale.y = blinkScale);
            }
        }

        class VexMob extends BaseMob {
            constructor(pos) {
                super('vex', pos);
                this.hp = 8;
                this.attackCooldown = 0;
                this.life = 35;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.life -= dt;
                if (this.life <= 0) { this.die(); return; }
                this.attackCooldown -= dt;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && !gameState.player.isDead;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 14);
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!survival || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? mobCenter(targetMob) : playerPos.clone().add(new THREE.Vector3(0, 1.0, 0));
                if (survival || targetMob) {
                    const toTarget = targetPos.sub(this.pos);
                    const dist = toTarget.length();
                    const dir = dist > 0.001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    this.pos.add(dir.clone().multiplyScalar(4.2 * dt));
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (dist < 0.85 && this.attackCooldown <= 0) {
                        this.attackCooldown = 0.75;
                        if (targetMob) targetMob.takeHit(this.pos, 4);
                        else Engine.applyDamage(2);
                    }
                } else {
                    this.pos.y += Math.sin(performance.now() * 0.004 + this.pos.x) * 0.01;
                }
                BaseMob.prototype.update.call(this, dt, playerPos);
                if (this._wings) {
                    const flap = Math.sin(performance.now() * 0.024) * 0.8;
                    this._wings[0].rotation.z = 0.3 + flap;
                    this._wings[1].rotation.z = -0.3 - flap;
                }
            }
        }

        class EvokerFangMob extends BaseMob {
            constructor(pos, target = null) {
                super('evoker_fang', pos);
                this.hp = 1;
                this.life = 0.9;
                this.damageDone = false;
                this.target = target;
            }

            createMesh() {
                const group = new THREE.Group();
                const mat = new THREE.MeshLambertMaterial({ color: 0xe8e0cf });
                const gum = new THREE.MeshLambertMaterial({ color: 0x8b1010 });
                const base = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.36), gum);
                base.position.y = 0.04;
                group.add(base);
                for (let i = -2; i <= 2; i++) {
                    const toothA = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.08), mat);
                    toothA.position.set(i * 0.14, 0.28, -0.13);
                    toothA.rotation.x = -0.45;
                    group.add(toothA);
                    const toothB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.08), mat);
                    toothB.position.set(i * 0.14, 0.28, 0.13);
                    toothB.rotation.x = 0.45;
                    group.add(toothB);
                }
                return group;
            }

            update(dt, playerPos) {
                this.life -= dt;
                const open = Math.sin((1 - this.life / 0.9) * Math.PI);
                this.mesh.scale.set(1, clamp(open, 0.1, 1.1), 1);
                if (!this.damageDone && this.life < 0.62) {
                    this.damageDone = true;
                    const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && !gameState.player.isDead;
                    if (survival && this.pos.distanceTo(playerPos) < 1.0) Engine.applyDamage(4);
                    for (const m of Engine.mobs.mobs) {
                        if (!m.alive || m === this || !isVillageMob(m)) continue;
                        if (m.pos.distanceTo(this.pos) < 1.0) m.takeHit(this.pos, 6);
                    }
                }
                if (this.life <= 0) this.die();
                this.mesh.position.copy(this.pos);
            }
        }

        class ZombieMob extends BaseMob {
            constructor(pos) {
                super('zombie', pos);
                this.hp = 16;
                this.attackCooldown = 0;
            }
            update(dt, playerPos) {
                if (!this.alive) return;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 12);
                const playerCanFight = survival && !gameState.player.isDead;
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!playerCanFight || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? targetMob.pos : playerPos;
                const toTarget = targetPos.clone().sub(this.pos);
                toTarget.y = 0;
                const dist = toTarget.length();
                const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                let desired = new THREE.Vector3(0, 0, 0);
                if (playerCanFight || targetMob) {
                    const strafe = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.0025) * 0.5);
                    desired.copy(dir).multiplyScalar(2.0).add(strafe);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(2.0);
                    this.yaw = Math.atan2(desired.x, desired.z);
                    this.attackCooldown -= dt;
                    if (dist < 1.85 && this.attackCooldown <= 0) {
                        this.attackCooldown = 1.15;
                        if (targetMob) targetMob.takeHit(this.pos, 3);
                        else Engine.applyDamage(1);
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.75);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
            }
        }

        class SkeletonMob extends BaseMob {
            constructor(pos) {
                super('skeleton', pos);
                this.hp = 14;
                this.shootCooldown = 0;
                this.aimPoseTimer = 0;
            }
            update(dt, playerPos) {
                if (!this.alive) return;
                if (this.aimPoseTimer > 0) this.aimPoseTimer -= dt;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 14);
                const playerCanFight = survival && !gameState.player.isDead;
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!playerCanFight || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? mobCenter(targetMob) : playerPos.clone().add(new THREE.Vector3(0, 1.1, 0));
                const toTargetFull = targetPos.clone().sub(this.pos);
                const dist = toTargetFull.length();
                const toTarget = targetPos.clone().sub(this.pos);
                toTarget.y = 0;
                const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                let desired = new THREE.Vector3(0, 0, 0);
                if (playerCanFight || targetMob) {
                    this.shootCooldown -= dt;
                    const ideal = 6.5;
                    const pull = dist - ideal;
                    desired.copy(dir).multiplyScalar(clamp(pull, -1.2, 1.2));
                    const strafe = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.0018) * 0.9);
                    desired.add(strafe);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(1.9);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (this.shootCooldown <= 0 && dist < 14 && dist > 1.2) {
                        this.shootCooldown = 2.0;
                        this.aimPoseTimer = 0.55;
                        if (Engine.mobs) {
                            const origin = this.pos.clone().add(new THREE.Vector3(0, 1.2, 0));
                            const target = targetMob ? mobCenter(targetMob) : playerPos.clone().add(new THREE.Vector3(0, 1.1, 0));
                            Engine.mobs.spawnArrow(origin, target.sub(origin).normalize(), this, targetMob ? isVillageMob : null, 2);
                        }
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.7);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
                if (this._arms && this._arms.length >= 2) {
                    const aiming = this.aimPoseTimer > 0;
                    this._arms[0].rotation.x = aiming ? -1.35 : 0;
                    this._arms[1].rotation.x = aiming ? -1.35 : 0;
                    this._arms[0].position.set(-0.36, aiming ? 1.22 : 1.05, aiming ? 0.32 : 0);
                    this._arms[1].position.set( 0.36, aiming ? 1.22 : 1.05, aiming ? 0.32 : 0);
                    if (this._bow) {
                        this._bow.position.set(0.45, aiming ? 1.23 : 1.05, aiming ? 0.38 : 0.16);
                        this._bow.rotation.x = aiming ? -1.15 : 0;
                    }
                }
            }
        }

        class PillagerMob extends BaseMob {
            constructor(pos) {
                super('pillager', pos);
                this.hp = 24;
                this.shootCooldown = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.shootCooldown -= dt;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && !gameState.player.isDead;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 14);
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!survival || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? mobCenter(targetMob) : playerPos.clone().add(new THREE.Vector3(0, 1.0, 0));
                let desired = new THREE.Vector3(0, 0, 0);
                if (survival || targetMob) {
                    const toTarget = targetPos.clone().sub(this.pos);
                    const dist = toTarget.length();
                    toTarget.y = 0;
                    const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    desired.copy(dir).multiplyScalar(clamp(dist - 7.0, -1.0, 1.0));
                    desired.add(new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.002) * 0.55));
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(1.75);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (this.shootCooldown <= 0 && dist < 14 && dist > 1.2 && Engine.mobs) {
                        this.shootCooldown = 1.9;
                        const origin = this.pos.clone().add(new THREE.Vector3(0, 1.15, 0));
                        Engine.mobs.spawnArrow(origin, targetPos.clone().sub(origin).normalize(), this, targetMob ? isVillageMob : null, 3);
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.75);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
            }
        }

        class VindicatorMob extends BaseMob {
            constructor(pos) {
                super('vindicator', pos);
                this.hp = 26;
                this.attackCooldown = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.attackCooldown -= dt;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && !gameState.player.isDead;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 12);
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!survival || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? targetMob.pos : playerPos;
                let desired = new THREE.Vector3(0, 0, 0);
                if (survival || targetMob) {
                    const toTarget = targetPos.clone().sub(this.pos);
                    toTarget.y = 0;
                    const dist = toTarget.length();
                    const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                    desired.copy(dir).multiplyScalar(dist > 1.65 ? 2.45 : 0.1);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (dist < 1.85 && this.attackCooldown <= 0) {
                        this.attackCooldown = 1.0;
                        if (targetMob) targetMob.takeHit(this.pos, 7);
                        else Engine.applyDamage(4);
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.8);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
                if (this._tool) this._tool.rotation.x = Math.sin((this._animT || 0) * 13) * 0.45;
            }
        }

        class EvokerMob extends BaseMob {
            constructor(pos) {
                super('evoker', pos);
                this.hp = 24;
                this.castCooldown = 3.0;
                this.castPoseTimer = 0;
            }

            update(dt, playerPos) {
                if (!this.alive) return;
                this.castCooldown -= dt;
                if (this.castPoseTimer > 0) this.castPoseTimer -= dt;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && !gameState.player.isDead;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 14);
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!survival || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? targetMob.pos : playerPos;
                let desired = new THREE.Vector3(0, 0, 0);
                if (survival || targetMob) {
                    const flat = targetPos.clone().sub(this.pos);
                    flat.y = 0;
                    const dist = flat.length();
                    const dir = flat.lengthSq() > 0.0001 ? flat.normalize() : new THREE.Vector3(0, 0, 1);
                    desired.copy(dir).multiplyScalar(clamp(dist - 8.0, -1.1, 1.1));
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(1.45);
                    this.yaw = Math.atan2(dir.x, dir.z);
                    if (this.castCooldown <= 0 && dist < 13 && Engine.mobs) {
                        this.castCooldown = 4.8;
                        this.castPoseTimer = 0.9;
                        const useVex = Math.random() < 0.45;
                        if (Engine.particles) Engine.particles.spawnMagicBurst(this.pos.clone().add(new THREE.Vector3(0, 1.2, 0)), useVex ? 0x8a8a8a : 0xb51622, 18);
                        if (useVex) {
                            for (let i = 0; i < 3; i++) {
                                const a = i * Math.PI * 2 / 3;
                                const vex = new VexMob(this.pos.clone().add(new THREE.Vector3(Math.cos(a) * 1.1, 1.0, Math.sin(a) * 1.1)));
                                Engine.scene.add(vex.mesh);
                                Engine.mobs.mobs.push(vex);
                            }
                        } else {
                            for (let i = 1; i <= 3; i++) {
                                const p = this.pos.clone().add(dir.clone().multiplyScalar(i * 1.25));
                                p.y = Math.floor(p.y);
                                const fang = new EvokerFangMob(p, targetMob);
                                Engine.scene.add(fang.mesh);
                                Engine.mobs.mobs.push(fang);
                            }
                        }
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 2.0 + Math.random() * 3.0;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.65);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
                if (this._arms && this._arms.length >= 2) {
                    const casting = this.castPoseTimer > 0;
                    this._arms[0].rotation.x = casting ? -2.2 : 0;
                    this._arms[1].rotation.x = casting ? -2.2 : 0;
                    this._arms[0].position.y = casting ? 1.38 : 0.96;
                    this._arms[1].position.y = casting ? 1.38 : 0.96;
                }
            }
        }

        class SkeletonArrow {
            constructor(pos, dir, owner = null, targetFilter = null, damage = 2) {
                this.pos = pos.clone();
                this.vel = dir.clone().normalize().multiplyScalar(12);
                this.life = 3.0;
                this.alive = true;
                this.owner = owner;
                this.targetFilter = targetFilter;
                this.damage = damage;

                const group = new THREE.Group();
                const shaft = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.025, 0.025, 0.65, 6),
                    new THREE.MeshLambertMaterial({ color: 0x8d6e63 })
                );
                shaft.rotation.z = Math.PI / 2;
                group.add(shaft);

                const head = new THREE.Mesh(
                    new THREE.ConeGeometry(0.08, 0.18, 6),
                    new THREE.MeshLambertMaterial({ color: 0xd8d8d8 })
                );
                head.position.x = 0.4;
                head.rotation.z = -Math.PI / 2;
                group.add(head);

                group.position.copy(this.pos);
                group.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), this.vel.clone().normalize());
                this.mesh = group;
            }

            update(dt) {
                if (!this.alive) return;
                this.life -= dt;
                if (this.life <= 0) {
                    this.destroy();
                    return;
                }

                this.vel.y -= 4.0 * dt;
                this.pos.add(this.vel.clone().multiplyScalar(dt));
                this.mesh.position.copy(this.pos);
                this.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), this.vel.clone().normalize());

                const bx = Math.floor(this.pos.x);
                const by = Math.floor(this.pos.y);
                const bz = Math.floor(this.pos.z);
                const block = Engine.world.getBlock(bx, by, bz);
                if (block !== BLOCKS.AIR && block < 100 && block !== BLOCKS.FIRE && !DOOR.isDoorBlock(block)) {
                    this.destroy();
                    return;
                }

                const playerCenter = Engine.yawObj.position.clone().add(new THREE.Vector3(0, 1.0, 0));
                const canHitPlayer = !this.targetFilter;
                if (canHitPlayer && this.pos.distanceTo(playerCenter) < 0.65) {
                    Engine.applyDamage(2);
                    this.destroy();
                    return;
                }

                if (Engine.mobs && this.targetFilter) {
                    for (const m of Engine.mobs.mobs) {
                        if (!m.alive || m === this.owner || !this.targetFilter(m)) continue;
                        if (this.pos.distanceTo(mobCenter(m)) < 0.65) {
                            m.takeHit(this.owner ? this.owner.pos : this.pos, this.damage);
                            this.destroy();
                            return;
                        }
                    }
                }
            }

            destroy() {
                this.alive = false;
                if (this.mesh && Engine.scene) Engine.scene.remove(this.mesh);
            }
        }

        class SpiderMob extends BaseMob {
            constructor(pos) {
                super('spider', pos);
                this.hp = 12;
                this.biteCooldown = 0;
            }
            update(dt, playerPos) {
                if (!this.alive) return;
                const survival = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL;
                const villageTarget = findNearestMob(this.pos, isVillageMob, 10);
                const playerCanFight = survival && !gameState.player.isDead;
                const playerDist = playerPos.distanceTo(this.pos);
                const targetMob = villageTarget && (!playerCanFight || villageTarget.pos.distanceTo(this.pos) < playerDist) ? villageTarget : null;
                const targetPos = targetMob ? targetMob.pos : playerPos;
                const toTarget = targetPos.clone().sub(this.pos);
                toTarget.y = 0;
                const dist = toTarget.length();
                const dir = toTarget.lengthSq() > 0.0001 ? toTarget.normalize() : new THREE.Vector3(0, 0, 1);
                let desired = new THREE.Vector3(0, 0, 0);
                if (playerCanFight || targetMob) {
                    const strafe = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(Math.sin(performance.now() * 0.0035) * 0.85);
                    desired.copy(dir).multiplyScalar(3.1).add(strafe);
                    if (desired.lengthSq() > 0.0001) desired.normalize().multiplyScalar(3.1);
                    this.yaw = Math.atan2(desired.x, desired.z);
                    this.biteCooldown -= dt;
                    if (dist < 1.35 && this.biteCooldown <= 0) {
                        this.biteCooldown = 0.75;
                        if (targetMob) targetMob.takeHit(this.pos, 2);
                        else Engine.applyDamage(1);
                    }
                } else {
                    this.wanderTime -= dt;
                    if (this.wanderTime <= 0) {
                        this.wanderTime = 1.5 + Math.random() * 2.5;
                        const a = Math.random() * Math.PI * 2;
                        this.wanderDir.set(Math.sin(a), 0, Math.cos(a));
                    }
                    desired.copy(this.wanderDir).multiplyScalar(0.95);
                    this.yaw = Math.atan2(this.wanderDir.x, this.wanderDir.z);
                }
                this.tryMove(Engine.world, desired, dt);
                super.update(dt, playerPos);
            }
        }

        class MobManager {
            constructor() {
                this.mobs = [];
                this.arrows = [];
                this.spawnTimer = 0;
                this.maxMobsInRadius = 40;
                this.maxHostileInRadius = 8;  // 20%
                this.maxPassiveInRadius = 32; // 80%
                this.spawnRadiusChunks = 5;
                this.spawnInterval = 1.2;
            }

            clear() {
                for (const m of this.mobs) {
                    if (m.mesh && Engine.scene) Engine.scene.remove(m.mesh);
                }
                this.mobs = [];
                for (const arrow of this.arrows) {
                    if (arrow.mesh && Engine.scene) Engine.scene.remove(arrow.mesh);
                }
                this.arrows = [];
            }

            spawnInitial(playerPos) {
                this.spawnTimer = this.spawnInterval * 0.5;
                this.tryNaturalSpawn(playerPos, true);
                this.tryNaturalSpawn(playerPos, true);
            }

            update(dt, playerPos) {
                for (const m of this.mobs) m.update(dt, playerPos);
                this.mobs = this.mobs.filter(m => m.alive);
                for (const arrow of this.arrows) arrow.update(dt);
                this.arrows = this.arrows.filter(arrow => arrow.alive);

                this.spawnTimer -= dt;
                if (this.spawnTimer <= 0) {
                    this.spawnTimer = this.spawnInterval;
                    this.tryNaturalSpawn(playerPos, false);
                }
            }

            countMobsInPlayerRadius(playerPos) {
                const maxDist = this.spawnRadiusChunks * CHUNK_SIZE;
                let count = 0;
                for (const m of this.mobs) {
                    if (!m.alive) continue;
                    if (m.pos.distanceTo(playerPos) <= maxDist) count++;
                }
                return count;
            }

            countByTypeInRadius(playerPos) {
                const maxDist = this.spawnRadiusChunks * CHUNK_SIZE;
                let hostile = 0;
                let passive = 0;
                for (const m of this.mobs) {
                    if (!m.alive) continue;
                    if (m.pos.distanceTo(playerPos) > maxDist) continue;
                    if (isHostileMob(m)) hostile++;
                    else if (m.type === 'pig' || m.type === 'sheep' || m.type === 'cow' || m.type === 'chicken' ||
                        m.type === 'villager' || m.type === 'villager_archer' || m.type === 'villager_swordsman' || m.type === 'iron_golem' || m.type === 'allay') passive++;
                }
                return { hostile, passive, total: hostile + passive };
            }

            spawnArrow(pos, dir, owner = null, targetFilter = null, damage = 2) {
                const arrow = new SkeletonArrow(pos, dir, owner, targetFilter, damage);
                Engine.scene.add(arrow.mesh);
                this.arrows.push(arrow);
            }

            createHostileMob(pos) {
                const r = Math.random();
                if (r < 0.18) return new CreeperMob(pos);
                if (r < 0.36) return new ZombieMob(pos);
                if (r < 0.54) return new SkeletonMob(pos);
                if (r < 0.72) return new SpiderMob(pos);
                if (r < 0.84) return new PillagerMob(pos);
                if (r < 0.94) return new VindicatorMob(pos);
                return new EvokerMob(pos);
            }

            _isWaterBlockId(id) {
                return id === BLOCKS.WATER_STILL || id === BLOCKS.WATER_FLOW || id === BLOCKS.WATER_WARM;
            }

            _isNightTime() {
                const t = Engine.dayNight ? Engine.dayNight.time : 0.25;
                return t >= 0.50 && t <= 0.95;
            }

            _hasSkyAccess(x, y, z) {
                if (!Engine.world) return true;
                for (let yy = Math.floor(y) + 2; yy < CHUNK_HEIGHT; yy++) {
                    const b = Engine.world.getBlock(x, yy, z);
                    if (b !== BLOCKS.AIR && !isLeafBlock(b) && b < 100) return false;
                }
                return true;
            }

            _isDarkCaveSpawn(x, y, z) {
                if (y > 46 || this._hasSkyAccess(x, y, z)) return false;
                let nearbyAir = 0;
                for (let dx = -1; dx <= 1; dx++) {
                    for (let dz = -1; dz <= 1; dz++) {
                        const b = Engine.world.getBlock(x + dx, y, z + dz);
                        if (b === BLOCKS.AIR) nearbyAir++;
                    }
                }
                return nearbyAir >= 3;
            }

            _canHostileSpawnAt(pos) {
                if (!Engine.world) return false;
                const x = Math.floor(pos.x), y = Math.floor(pos.y), z = Math.floor(pos.z);
                const floor = Engine.world.getBlock(x, y - 1, z);
                const feet = Engine.world.getBlock(x, y, z);
                const head = Engine.world.getBlock(x, y + 1, z);
                if (this._isWaterBlockId(floor) || this._isWaterBlockId(feet) || this._isWaterBlockId(head)) return false;
                if (floor === BLOCKS.AIR || floor >= 100 || DOOR.isDoorBlock(floor)) return false;
                return this._isNightTime() || this._isDarkCaveSpawn(x, y, z);
            }

            createPassiveMob(pos) {
                const r = Math.random();
                if (r < 0.25) return new PigMob(pos);
                if (r < 0.5) return new SheepMob(pos);
                if (r < 0.75) return new CowMob(pos);
                return new ChickenMob(pos);
            }

            createMobFromEgg(itemId, pos) {
                if (itemId === ITEMS.SPAWN_EGG_CREEPER) return new CreeperMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_PIG) return new PigMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_ZOMBIE) return new ZombieMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_SHEEP) return new SheepMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_CHICKEN) return new ChickenMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_COW) return new CowMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_SPIDER) return new SpiderMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_SKELETON) return new SkeletonMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_VILLAGER) return new VillagerMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_VILLAGER_ARCHER) return new VillagerArcherMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN) return new VillagerSwordsmanMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_IRON_GOLEM) return new IronGolemMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_PILLAGER) return new PillagerMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_VINDICATOR) return new VindicatorMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_EVOKER) return new EvokerMob(pos);
                if (itemId === ITEMS.SPAWN_EGG_VEX) return new VexMob(pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
                if (itemId === ITEMS.SPAWN_EGG_ALLAY) return new AllayMob(pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
                return null;
            }

            spawnFromEgg(itemId, pos) {
                const passiveEgg = itemId === ITEMS.SPAWN_EGG_PIG || itemId === ITEMS.SPAWN_EGG_SHEEP || itemId === ITEMS.SPAWN_EGG_CHICKEN || itemId === ITEMS.SPAWN_EGG_COW ||
                    itemId === ITEMS.SPAWN_EGG_VILLAGER || itemId === ITEMS.SPAWN_EGG_VILLAGER_ARCHER || itemId === ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN || itemId === ITEMS.SPAWN_EGG_IRON_GOLEM ||
                    itemId === ITEMS.SPAWN_EGG_ALLAY;
                if (passiveEgg && Engine.world) {
                    const b0 = Engine.world.getBlock(Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z));
                    const b1 = Engine.world.getBlock(Math.floor(pos.x), Math.floor(pos.y + 0.7), Math.floor(pos.z));
                    if (b0 === BLOCKS.WATER_STILL || b0 === BLOCKS.WATER_FLOW || b0 === BLOCKS.WATER_WARM ||
                        b1 === BLOCKS.WATER_STILL || b1 === BLOCKS.WATER_FLOW || b1 === BLOCKS.WATER_WARM) return false;
                }
                const mob = this.createMobFromEgg(itemId, pos);
                if (!mob) return false;
                Engine.scene.add(mob.mesh);
                this.mobs.push(mob);
                return true;
            }

            findNaturalSpawnPos(playerPos) {
                const minR = CHUNK_SIZE * 2;
                const maxR = this.spawnRadiusChunks * CHUNK_SIZE;
                const tries = 30;
                for (let i = 0; i < tries; i++) {
                    const a = Math.random() * Math.PI * 2;
                    const r = minR + Math.random() * (maxR - minR);
                    const x = Math.floor(playerPos.x + Math.cos(a) * r);
                    const z = Math.floor(playerPos.z + Math.sin(a) * r);

                    let y = -1;
                    for (let yy = CHUNK_HEIGHT - 3; yy >= 2; yy--) {
                        const floor = Engine.world.getBlock(x, yy, z);
                        const a1 = Engine.world.getBlock(x, yy + 1, z);
                        const a2 = Engine.world.getBlock(x, yy + 2, z);
                        const floorIsSolid = floor !== BLOCKS.AIR && floor < 100 && !DOOR.isDoorBlock(floor);
                        if (floorIsSolid && a1 === BLOCKS.AIR && a2 === BLOCKS.AIR) {
                            y = yy + 1;
                            break;
                        }
                    }
                    if (y < 0) continue;
                    return new THREE.Vector3(x + 0.5, y, z + 0.5);
                }
                return null;
            }

            tryNaturalSpawn(playerPos, force = false) {
                if (!Engine.world) return;
                if (!force && gameState.player && gameState.player.isDead) return;
                const counts = this.countByTypeInRadius(playerPos);
                if (counts.total >= this.maxMobsInRadius) return;

                const spawnPos = this.findNaturalSpawnPos(playerPos);
                if (!spawnPos) return;

                const canHostileHere = this._canHostileSpawnAt(spawnPos);
                let mob = null;
                if (counts.hostile < this.maxHostileInRadius && counts.passive < this.maxPassiveInRadius) {
                    if (canHostileHere && Math.random() < 0.20) {
                        mob = this.createHostileMob(spawnPos);
                    } else {
                        mob = this.createPassiveMob(spawnPos);
                    }
                } else if (counts.hostile < this.maxHostileInRadius && canHostileHere) {
                    mob = this.createHostileMob(spawnPos);
                } else if (counts.passive < this.maxPassiveInRadius) {
                    mob = this.createPassiveMob(spawnPos);
                }
                if (!mob) return;
                Engine.scene.add(mob.mesh);
                this.mobs.push(mob);
            }

            rayHit(rayOrigin, rayDir, maxDist = 5.0) {
                // Ray-AABB simples
                let best = null;
                let bestT = maxDist;
                for (const m of this.mobs) {
                    if (!m.alive) continue;
                    const { min, max } = m.getAABB();
                    const t = this._rayAabb(rayOrigin, rayDir, min, max);
                    if (t !== null && t < bestT) { bestT = t; best = m; }
                }
                return best ? { mob: best, dist: bestT } : null;
            }

            _rayAabb(ro, rd, min, max) {
                let tmin = 0, tmax = 9999;
                for (const axis of ['x','y','z']) {
                    const o = ro[axis], d = rd[axis];
                    if (Math.abs(d) < 1e-6) {
                        if (o < min[axis] || o > max[axis]) return null;
                    } else {
                        let t1 = (min[axis] - o) / d;
                        let t2 = (max[axis] - o) / d;
                        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
                        tmin = Math.max(tmin, t1);
                        tmax = Math.min(tmax, t2);
                        if (tmin > tmax) return null;
                    }
                }
                return tmin >= 0 ? tmin : null;
            }
        }

        /**
         * ============================================================================
         * 4. SISTEMA DE DIA E NOITE
         * ============================================================================
         */
        function makePixelDiscTexture(size, pixels, palette) {
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, size, size);
            const scale = size / pixels.length;
            for (let y = 0; y < pixels.length; y++) {
                for (let x = 0; x < pixels[y].length; x++) {
                    const color = palette[pixels[y][x]];
                    if (!color) continue;
                    ctx.fillStyle = color;
                    ctx.fillRect(x * scale, y * scale, scale, scale);
                }
            }
            const tex = new THREE.CanvasTexture(canvas);
            tex.magFilter = THREE.NearestFilter;
            tex.minFilter = THREE.NearestFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            return tex;
        }

        function createMinecraftSunTexture() {
            const canvas = document.createElement('canvas');
            canvas.width = 128;
            canvas.height = 128;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            const cell = 4;
            for (let y = 0; y < 32; y++) {
                for (let x = 0; x < 32; x++) {
                    const dx = x - 15.5, dy = y - 15.5;
                    const d = Math.sqrt(dx * dx + dy * dy) / 15.5;
                    if (d > 1.02) continue;
                    const flare = Math.sin(x * 0.9) * Math.cos(y * 0.7) * 0.08;
                    const bands = Math.sin((x + y) * 0.55) * 0.06;
                    const heat = clamp(1.0 - d + flare + bands, 0, 1);
                    let color = '#ffd044';
                    if (heat > 0.72) color = '#fff6b8';
                    else if (heat > 0.48) color = '#ffe270';
                    else if (heat > 0.25) color = '#ffc247';
                    else color = '#f4a83a';
                    ctx.fillStyle = color;
                    ctx.fillRect(x * cell, y * cell, cell, cell);
                }
            }
            const tex = new THREE.CanvasTexture(canvas);
            tex.magFilter = THREE.NearestFilter;
            tex.minFilter = THREE.NearestFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            return tex;
        }

        function createMinecraftMoonTexture() {
            const canvas = document.createElement('canvas');
            canvas.width = 128;
            canvas.height = 128;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            const cell = 4;
            const craters = [
                { x: 10, y: 10, r: 3.4 }, { x: 19, y: 8, r: 2.2 }, { x: 21, y: 18, r: 4.2 },
                { x: 12, y: 22, r: 3.0 }, { x: 16, y: 15, r: 2.4 }, { x: 8, y: 17, r: 1.8 }
            ];
            for (let y = 0; y < 32; y++) {
                for (let x = 0; x < 32; x++) {
                    const dx = x - 15.5, dy = y - 15.5;
                    const d = Math.sqrt(dx * dx + dy * dy) / 15.5;
                    if (d > 1.02) continue;
                    let shade = 0.78 - d * 0.28 + Math.sin(x * 0.8 + y * 0.3) * 0.05;
                    for (const c of craters) {
                        const cd = Math.hypot(x - c.x, y - c.y);
                        if (cd < c.r) shade -= (1 - cd / c.r) * 0.32;
                    }
                    let color = '#d8dfec';
                    if (shade > 0.72) color = '#f4f7ff';
                    else if (shade > 0.56) color = '#cbd3e2';
                    else if (shade > 0.38) color = '#9da8bc';
                    else color = '#737f96';
                    ctx.fillStyle = color;
                    ctx.fillRect(x * cell, y * cell, cell, cell);
                }
            }
            const tex = new THREE.CanvasTexture(canvas);
            tex.magFilter = THREE.NearestFilter;
            tex.minFilter = THREE.NearestFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            return tex;
        }

        class DayNightManager {
            constructor(scene) {
                this.scene = scene;
                this.time = 0.25; 
                this.dayDuration = 1200.0; 

                this.c_morning = new THREE.Color(0x87CEEB); 
                this.c_day     = new THREE.Color(0x4192C0); 
                this.c_sunset  = new THREE.Color(0xFD5E53); 
                this.c_night   = new THREE.Color(0x050510); 

                this.ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
                this.scene.add(this.ambientLight);

                this.sunLight = new THREE.DirectionalLight(0xffeedd, 0.8);
                this.sunLight.castShadow = true;
                this.sunLight.shadow.mapSize.set(4096, 4096);
                this.sunLight.shadow.camera.near = 1;
                this.sunLight.shadow.camera.far = 520;
                this.sunLight.shadow.camera.left = -120;
                this.sunLight.shadow.camera.right = 120;
                this.sunLight.shadow.camera.top = 120;
                this.sunLight.shadow.camera.bottom = -120;
                this.sunLight.shadow.bias = -0.0002;
                this.sunLight.shadow.normalBias = 0.035;
                this.scene.add(this.sunLight);

                this.moonLight = new THREE.DirectionalLight(0xaaaaff, 0.2);
                this.moonLight.castShadow = true;
                this.moonLight.shadow.mapSize.set(2048, 2048);
                this.moonLight.shadow.camera.near = 1;
                this.moonLight.shadow.camera.far = 500;
                this.moonLight.shadow.camera.left = -80;
                this.moonLight.shadow.camera.right = 80;
                this.moonLight.shadow.camera.top = 80;
                this.moonLight.shadow.camera.bottom = -80;
                this.moonLight.shadow.bias = -0.00035;
                this.moonLight.shadow.normalBias = 0.045;
                this.scene.add(this.moonLight);

                this.shadowTarget = new THREE.Object3D();
                this.scene.add(this.shadowTarget);
                this.sunLight.target = this.shadowTarget;
                this.moonLight.target = this.shadowTarget;

                const sunGeo = new THREE.PlaneGeometry(40, 40);
                const sunMat = new THREE.MeshBasicMaterial({ map: createMinecraftSunTexture(), transparent: true, alphaTest: 0.05, fog: false });
                this.sun = new THREE.Mesh(sunGeo, sunMat);
                this.scene.add(this.sun);

                const moonGeo = new THREE.PlaneGeometry(30, 30);
                const moonMat = new THREE.MeshBasicMaterial({ map: createMinecraftMoonTexture(), transparent: true, alphaTest: 0.05, fog: false });
                this.moon = new THREE.Mesh(moonGeo, moonMat);
                this.scene.add(this.moon);

                this.cloudGroup = new THREE.Group();
                this.cloudGroup.renderOrder = -10;
                this.scene.add(this.cloudGroup);
                this.cloudShadowGroup = new THREE.Group();
                this.cloudShadowGroup.renderOrder = 5;
                this.scene.add(this.cloudShadowGroup);
                this.cloudSpeed = 1.2;
                this.cloudOffset = 0;
                this.createClouds();
            }

            createClouds() {
                const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78, depthWrite: false, fog: false, side: THREE.DoubleSide });
                const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
                const shapes = [
                    [[0,0,36,14], [28,0,24,14], [-26,0,22,14], [8,0,18,22]],
                    [[0,0,42,14], [-34,0,22,14], [34,0,22,14], [8,0,20,20]],
                    [[0,0,28,14], [24,0,26,14], [-22,0,20,14], [5,0,16,20]],
                    [[0,0,48,14], [38,0,20,14], [-38,0,24,14], [-4,0,18,22]]
                ];
                for (let i = 0; i < 16; i++) {
                    const cloud = new THREE.Group();
                    const shadow = new THREE.Group();
                    const pattern = shapes[i % shapes.length];
                    for (const p of pattern) {
                        const plane = new THREE.Mesh(new THREE.PlaneGeometry(p[2], p[3]), cloudMat);
                        plane.rotation.x = -Math.PI / 2;
                        plane.position.set(p[0], 0, p[1]);
                        cloud.add(plane);
                        const splat = new THREE.Mesh(new THREE.PlaneGeometry(p[2], p[3]), shadowMat);
                        splat.rotation.x = -Math.PI / 2;
                        splat.position.set(p[0], 0.035, p[1]);
                        shadow.add(splat);
                    }
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    cloud.userData.baseX = (col - 1.5) * 80 + (row % 2) * 22;
                    cloud.userData.baseZ = (row - 1.5) * 70;
                    shadow.userData.baseX = cloud.userData.baseX;
                    shadow.userData.baseZ = cloud.userData.baseZ;
                    this.cloudGroup.add(cloud);
                    this.cloudShadowGroup.add(shadow);
                }
            }

            update(dt, playerPos) {
                this.time += dt / this.dayDuration;
                if (this.time >= 1.0) this.time -= 1.0;

                let angle = this.time * Math.PI * 2;
                const distance = 250;

                this.sun.position.x = playerPos.x + Math.cos(angle - Math.PI / 2) * distance;
                this.sun.position.y = playerPos.y + Math.sin(angle - Math.PI / 2) * distance;
                this.sun.position.z = playerPos.z + 50; 
                this.sun.lookAt(playerPos);

                this.moon.position.x = playerPos.x + Math.cos(angle + Math.PI / 2) * distance;
                this.moon.position.y = playerPos.y + Math.sin(angle + Math.PI / 2) * distance;
                this.moon.position.z = playerPos.z - 50;
                this.moon.lookAt(playerPos);

                this.sunLight.position.copy(this.sun.position);
                this.moonLight.position.copy(this.moon.position);
                this.shadowTarget.position.copy(playerPos);
                this.shadowTarget.position.y += 8;
                this.updateClouds(dt, playerPos);

                this.updateLightingAndSky();
                this.updateHUDTime();
            }

            isNight() {
                return this.time >= 0.52 || this.time < 0.05;
            }

            skipToDay() {
                this.time = 0.25;
                this.updateLightingAndSky();
                this.updateHUDTime();
            }

            updateClouds(dt, playerPos) {
                this.cloudOffset = (this.cloudOffset + dt * this.cloudSpeed) % 320;
                const sunlight = Math.max(0, Math.sin(this.time * Math.PI * 2 - Math.PI / 2));
                const moonlight = Math.max(0, Math.sin(this.time * Math.PI * 2 + Math.PI / 2)) * 0.35;
                const shadowOpacity = clamp(sunlight * 0.18 + moonlight * 0.08, 0.02, 0.2);
                const cloudY = playerPos.y + 58;
                for (let i = 0; i < this.cloudGroup.children.length; i++) {
                    const cloud = this.cloudGroup.children[i];
                    const shadow = this.cloudShadowGroup.children[i];
                    const driftX = ((cloud.userData.baseX + this.cloudOffset + 160) % 320) - 160;
                    cloud.position.set(playerPos.x + driftX, cloudY, playerPos.z + cloud.userData.baseZ);
                    shadow.position.set(playerPos.x + driftX - 10, Math.floor(playerPos.y) + 0.035, playerPos.z + shadow.userData.baseZ + 10);
                    cloud.visible = cloud.position.y > playerPos.y + 18;
                    shadow.visible = sunlight > 0.08 || moonlight > 0.06;
                    shadow.traverse((obj) => {
                        if (obj.material) obj.material.opacity = shadowOpacity;
                    });
                }
            }

            updateLightingAndSky() {
                let skyColor = new THREE.Color();
                let ambientInt = 0.1;
                let sunInt = 0;
                let moonInt = 0;

                let t = this.time;

                if (t < 0.05) {
                    let p = t / 0.05;
                    skyColor.lerpColors(this.c_sunset, this.c_morning, p);
                    ambientInt = 0.2 + (0.4 * p);
                    sunInt = 0.8 * p;
                } else if (t < 0.45) {
                    let p = (t - 0.05) / 0.40;
                    if (p < 0.5) skyColor.lerpColors(this.c_morning, this.c_day, p * 2.0);
                    else skyColor.lerpColors(this.c_day, this.c_morning, (p - 0.5) * 2.0);
                    ambientInt = 0.6;
                    sunInt = 0.8;
                } else if (t < 0.50) {
                    let p = (t - 0.45) / 0.05;
                    skyColor.lerpColors(this.c_morning, this.c_sunset, p);
                    ambientInt = 0.6 - (0.4 * p);
                    sunInt = 0.8 * (1.0 - p);
                } else if (t < 0.55) {
                    let p = (t - 0.50) / 0.05;
                    skyColor.lerpColors(this.c_sunset, this.c_night, p);
                    ambientInt = 0.2 - (0.1 * p);
                    moonInt = 0.3 * p;
                } else if (t < 0.95) {
                    skyColor.copy(this.c_night);
                    ambientInt = 0.1;
                    moonInt = 0.3;
                } else {
                    let p = (t - 0.95) / 0.05;
                    skyColor.lerpColors(this.c_night, this.c_sunset, p);
                    ambientInt = 0.1 + (0.1 * p);
                    moonInt = 0.3 * (1.0 - p);
                }

                this.scene.background = skyColor;
                if (this.scene.fog) {
                    this.scene.fog.color = skyColor;
                }
                this.ambientLight.intensity = ambientInt;
                this.sunLight.intensity = sunInt;
                this.moonLight.intensity = moonInt;
                const waterSun = clamp(sunInt, 0, 1);
                waterMaterial.shininess = 35 + waterSun * 120;
                waterMaterial.opacity = 0.42 + waterSun * 0.12;
                waterMaterial.specular.setHex(waterSun > 0.12 ? 0xbfe8ff : 0x3f5870);
                waterMaterial.needsUpdate = true;
                waterMaterialLod.shininess = 25 + waterSun * 80;
                waterMaterialLod.opacity = 0.4 + waterSun * 0.08;
                waterMaterialLod.specular.setHex(waterSun > 0.12 ? 0x9fd8ff : 0x33485e);
                waterMaterialLod.needsUpdate = true;
            }

            updateHUDTime() {
                let display = document.getElementById('timeOfDay');
                if (display) {
                    let hourFloat = (this.time * 24.0 + 6.0) % 24.0;
                    let h = Math.floor(hourFloat);
                    let m = Math.floor((hourFloat - h) * 60);
                    let hStr = h < 10 ? '0' + h : h;
                    let mStr = m < 10 ? '0' + m : m;
                    display.innerText = `${hStr}:${mStr}`;
                }
            }
        }

        /**
         * ============================================================================
         * 5. SISTEMA DE PARTÍCULAS E ITENS DROPADOS (COMTEXTURAS ESTÁVEIS)
         * ============================================================================
         */
        class ParticleManager {
            constructor() {
                this.particles = [];
                this.geometry = new THREE.BoxGeometry(0.15, 0.15, 0.15);
            }

            /**
             * Emite blocos estilizados (Coloridos nativamente) simulando fratura de terra.
             */
            spawn(x, y, z, blockId) {
                if (!gameState.settings.particlesEnabled || blockId === BLOCKS.AIR || blockId > 100) return;

                const amount = 5 + Math.floor(Math.random() * 5);
                
                const material = new THREE.MeshBasicMaterial({
                    color: getParticleColorForBlock(blockId),
                    transparent: true,
                    opacity: 1.0,
                    depthWrite: true
                });

                for (let i = 0; i < amount; i++) {
                    let mesh = new THREE.Mesh(this.geometry, material);

                    mesh.position.set(x + 0.2 + Math.random() * 0.6, y + 0.2 + Math.random() * 0.6, z + 0.2 + Math.random() * 0.6);
                    let velocity = new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 4 + 2, (Math.random() - 0.5) * 4);

                    Engine.scene.add(mesh);
                    this.particles.push({ mesh: mesh, velocity: velocity, life: 1.0, decay: 0.02 + Math.random() * 0.03 });
                }
            }

            /**
             * Efeito Especial de Dano no Jogador - Gotas Vermelhas de Sangue.
             */
            spawnBlood(pos) {
                if (!gameState.settings.particlesEnabled) return;
                const amount = 10 + Math.floor(Math.random() * 5);
                const material = new THREE.MeshBasicMaterial({ color: 0xFF0000 });
                for (let i = 0; i < amount; i++) {
                    let mesh = new THREE.Mesh(this.geometry, material);
                    mesh.position.set(pos.x + (Math.random() - 0.5), pos.y + 0.5 + Math.random(), pos.z + (Math.random() - 0.5));
                    let velocity = new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 3 + 1, (Math.random() - 0.5) * 2);
                    Engine.scene.add(mesh);
                    this.particles.push({ mesh: mesh, velocity: velocity, life: 1.0, decay: 0.02 + Math.random() * 0.05 });
                }
            }

            spawnSmokeBurst(pos, amount = 30) {
                if (!gameState.settings.particlesEnabled) return;
                const material = new THREE.MeshBasicMaterial({ color: 0x8a8a8a, transparent: true, opacity: 0.85 });
                for (let i = 0; i < amount; i++) {
                    const mesh = new THREE.Mesh(this.geometry, material);
                    mesh.position.set(
                        pos.x + (Math.random() - 0.5) * 1.2,
                        pos.y + 0.1 + Math.random() * 0.8,
                        pos.z + (Math.random() - 0.5) * 1.2
                    );
                    const velocity = new THREE.Vector3((Math.random() - 0.5) * 2.2, 1.5 + Math.random() * 2.2, (Math.random() - 0.5) * 2.2);
                    Engine.scene.add(mesh);
                    this.particles.push({ mesh, velocity, life: 1.2, decay: 0.015 + Math.random() * 0.02 });
                }
            }

            spawnMagicBurst(pos, color = 0x8a8a8a, amount = 18) {
                if (!gameState.settings.particlesEnabled) return;
                const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
                for (let i = 0; i < amount; i++) {
                    const mesh = new THREE.Mesh(this.geometry, material);
                    const a = Math.random() * Math.PI * 2;
                    mesh.position.set(pos.x + Math.cos(a) * 0.25, pos.y + Math.random() * 0.5, pos.z + Math.sin(a) * 0.25);
                    const velocity = new THREE.Vector3(Math.cos(a) * (0.8 + Math.random()), 0.6 + Math.random() * 1.6, Math.sin(a) * (0.8 + Math.random()));
                    Engine.scene.add(mesh);
                    this.particles.push({ mesh, velocity, life: 1.0, decay: 0.02 + Math.random() * 0.025 });
                }
            }

            spawnDenseFireSmoke(x, y, z) {
                if (!gameState.settings.particlesEnabled) return;
                const material = new THREE.MeshBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.8 });
                for (let i = 0; i < 6; i++) {
                    const mesh = new THREE.Mesh(this.geometry, material);
                    mesh.position.set(x + 0.3 + Math.random() * 0.4, y + 0.1 + Math.random() * 0.4, z + 0.3 + Math.random() * 0.4);
                    const velocity = new THREE.Vector3((Math.random() - 0.5) * 0.8, 1.8 + Math.random() * 1.6, (Math.random() - 0.5) * 0.8);
                    Engine.scene.add(mesh);
                    this.particles.push({ mesh, velocity, life: 0.9 + Math.random() * 0.4, decay: 0.025 + Math.random() * 0.02 });
                }
            }

            spawnSleepZ(pos) {
                if (!gameState.settings.particlesEnabled) return;
                if (!this.sleepZTexture) {
                    const canvas = document.createElement('canvas');
                    canvas.width = 64;
                    canvas.height = 64;
                    const c = canvas.getContext('2d');
                    c.font = 'bold 30px monospace';
                    c.strokeStyle = '#1a2448';
                    c.fillStyle = '#dfe8ff';
                    c.lineWidth = 4;
                    c.strokeText('ZZZ', 4, 38);
                    c.fillText('ZZZ', 4, 38);
                    this.sleepZTexture = new THREE.CanvasTexture(canvas);
                    this.sleepZTexture.magFilter = THREE.NearestFilter;
                    this.sleepZTexture.minFilter = THREE.NearestFilter;
                }
                const mat = new THREE.SpriteMaterial({ map: this.sleepZTexture, transparent: true, depthWrite: false });
                const sprite = new THREE.Sprite(mat);
                sprite.position.copy(pos);
                sprite.scale.set(0.55, 0.55, 1);
                Engine.scene.add(sprite);
                const velocity = new THREE.Vector3((Math.random() - 0.5) * 0.15, 0.55 + Math.random() * 0.25, (Math.random() - 0.5) * 0.15);
                this.particles.push({ mesh: sprite, velocity, life: 1.2, decay: 0.018, sprite: true, noGravity: true });
            }

            update(dt) {
                for (let i = this.particles.length - 1; i >= 0; i--) {
                    let p = this.particles[i];
                    if (!p.noGravity) p.velocity.y -= 15 * dt; 
                    let nextPos = p.mesh.position.clone().add(p.velocity.clone().multiplyScalar(dt));
                    
                    if (Engine.world && !p.noGravity) {
                        let blockAtNext = Engine.world.getBlock(Math.floor(nextPos.x), Math.floor(nextPos.y), Math.floor(nextPos.z));
                        if (blockAtNext !== BLOCKS.AIR && blockAtNext < 100) {
                            p.velocity.y *= -0.3; 
                            p.velocity.x *= 0.5; 
                            p.velocity.z *= 0.5;
                        } else {
                            p.mesh.position.copy(nextPos);
                        }
                    } else {
                        p.mesh.position.copy(nextPos);
                    }

                    p.life -= p.decay;
                    p.mesh.scale.setScalar(p.life);
                    p.mesh.material.opacity = p.life;

                    if (p.life <= 0) {
                        Engine.scene.remove(p.mesh);
                        p.mesh.material.dispose();
                        this.particles.splice(i, 1);
                    }
                }
                document.getElementById('particleCount').innerText = this.particles.length;
            }
        }

        class ItemDropManager {
            constructor() {
                this.items = [];
            }

            createDropGeometry(blockId) {
                const positions = []; const normals = []; const uvs = []; const colors = [];
                const faces = [
                    { dir: [ 1,  0,  0], p: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]], n: [ 1,  0,  0], face: 'side' },
                    { dir: [-1,  0,  0], p: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]], n: [-1,  0,  0], face: 'side' },
                    { dir: [ 0,  1,  0], p: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]], n: [ 0,  1,  0], face: 'top' },
                    { dir: [ 0, -1,  0], p: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]], n: [ 0, -1,  0], face: 'bottom' },
                    { dir: [ 0,  0,  1], p: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]], n: [ 0,  0,  1], face: 'side' },
                    { dir: [ 0,  0, -1], p: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]], n: [ 0,  0, -1], face: 'side' }
                ];

                for (let f = 0; f < faces.length; f++) {
                    let faceDef = faces[f];
                    for (let v = 0; v < 4; v++) {
                        positions.push(faceDef.p[v][0] * 0.25, faceDef.p[v][1] * 0.25, faceDef.p[v][2] * 0.25);
                        normals.push(...faceDef.n);
                        
                        let light = 1.0;
                        if (faceDef.face === 'top') light = 1.0;
                        else if (faceDef.face === 'side') light = 0.75;
                        else if (faceDef.face === 'bottom') light = 0.45;
                        colors.push(light, light, light);
                    }

                    let uvData = UV_MAP[blockId] ? (UV_MAP[blockId][faceDef.face] || UV_MAP[blockId].side) : [12, 1];
                    if (!uvData) uvData = [12, 1]; 
                    
                    let tx = uvData[0], ty = uvData[1];
                    let u0 = (tx * TEXTURE_SIZE) / ATLAS_SIZE;
                    let v0 = 1.0 - ((ty + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                    let u1 = ((tx + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                    let v1 = 1.0 - (ty * TEXTURE_SIZE) / ATLAS_SIZE;
                    let eps = 0.001; u0 += eps; v0 += eps; u1 -= eps; v1 -= eps;

                    uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);
                }

                const geometry = new THREE.BufferGeometry();
                geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
                geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
                geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
                geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
                
                const indices = [];
                for (let i = 0; i < 6; i++) {
                    let offset = i * 4;
                    indices.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3);
                }
                geometry.setIndex(indices);
                
                return geometry;
            }

            spawn(x, y, z, blockId, throwDir = null) {
                if (blockId === BLOCKS.AIR) return;
                
                let materialToUse = chunkMaterials[0];
                if (isLeafBlock(blockId)) materialToUse = chunkMaterials[1];
                else if (blockId === BLOCKS.GLASS) materialToUse = chunkMaterials[2];

                const geometry = this.createDropGeometry(blockId);
                let mesh = new THREE.Mesh(geometry, materialToUse);

                mesh.position.set(x + 0.5, y + 0.5, z + 0.5);
                Engine.scene.add(mesh);

                let velocity;
                if (throwDir) {
                    velocity = throwDir.clone().multiplyScalar(4.5).add(new THREE.Vector3(0, 2, 0));
                } else {
                    velocity = new THREE.Vector3((Math.random()-0.5)*2, 3, (Math.random()-0.5)*2);
                }

                this.items.push({
                    mesh: mesh, 
                    blockId: blockId, 
                    timeOffset: Math.random() * 100,
                    velocity: velocity,
                    onGround: false,
                    age: 0
                });
            }

            pickupItem(blockId) {
                if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE) return true;

                let inventory = gameState.inventory;
                
                for (let i = 0; i < 9; i++) {
                    if (inventory[i].id === blockId && inventory[i].count < MAX_STACK_SIZE) {
                        inventory[i].count++; UI.renderInventory(); return true;
                    }
                }
                
                for (let i = 9; i <= 35; i++) {
                    if (inventory[i].id === blockId && inventory[i].count < MAX_STACK_SIZE) {
                        inventory[i].count++; UI.renderInventory(); return true;
                    }
                }

                for (let i = 0; i < 9; i++) {
                    if (inventory[i].id === BLOCKS.AIR || inventory[i].count === 0) {
                        inventory[i].id = blockId; inventory[i].count = 1; UI.renderInventory(); return true;
                    }
                }
                
                for (let i = 9; i <= 35; i++) {
                    if (inventory[i].id === BLOCKS.AIR || inventory[i].count === 0) {
                        inventory[i].id = blockId; inventory[i].count = 1; UI.renderInventory(); return true;
                    }
                }

                return false; 
            }

            update(dt, playerPos) {
                for (let i = this.items.length - 1; i >= 0; i--) {
                    let item = this.items[i];
                    item.age += dt;
                    item.timeOffset += dt * 3;

                    if (item.age >= DROP_DESPAWN_TIME) {
                        Engine.scene.remove(item.mesh);
                        item.mesh.geometry.dispose();
                        this.items.splice(i, 1);
                        continue;
                    }
                    
                    if (!item.onGround) {
                        item.velocity.y -= 10 * dt;
                        let nextPos = item.mesh.position.clone().add(item.velocity.clone().multiplyScalar(dt));
                        let floorBlock = Engine.world.getBlock(Math.floor(nextPos.x), Math.floor(nextPos.y - 0.125), Math.floor(nextPos.z));
                        
                        if (floorBlock !== BLOCKS.AIR && floorBlock < 100) {
                            item.onGround = true; 
                            item.velocity.set(0,0,0);
                            item.mesh.position.y = Math.floor(nextPos.y) + 0.125;
                            item.mesh.rotation.y = 0;
                            item.mesh.rotation.x = 0;
                            item.mesh.rotation.z = 0;
                        } else {
                            item.mesh.position.copy(nextPos);
                            item.mesh.rotation.y += dt * 5; 
                            item.mesh.rotation.x += dt * 5;
                        }
                    }

                    if (gameState.player.isDead) continue; // Itens não re-sugam jogador morto

                    let dist = item.mesh.position.distanceTo(playerPos);
                    if (dist < 1.8) {
                        let dir = playerPos.clone().sub(item.mesh.position).normalize();
                        item.mesh.position.add(dir.multiplyScalar(dist * dt * 10));
                        if (dist < 0.5) {
                            let pickedUp = this.pickupItem(item.blockId);
                            if (pickedUp) {
                                Engine.scene.remove(item.mesh);
                                item.mesh.geometry.dispose(); 
                                this.items.splice(i, 1);
                                let hotbarUi = document.getElementById('hotbar');
                                hotbarUi.style.transform = 'scale(1.1)';
                                setTimeout(() => { hotbarUi.style.transform = 'scale(1)'; }, 100);
                            }
                        }
                    }
                }
                document.getElementById('itemCount').innerText = this.items.length;
            }
        }

        /**
         * ============================================================================
         * 6. GESTÃO DE CHUNKS E GERAÇÃO DE TERRENO
         * ============================================================================
         */
        class Chunk {
            constructor(cx, cz) {
                this.cx = cx;
                this.cz = cz;
                this.blocks = new Uint8Array(CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE);
                this.mesh = null;
                this.torchLights = [];
                this.isDirty = true; 
                this.isLod = false;
            }

            getIndex(x, y, z) { return x + z * CHUNK_SIZE + y * CHUNK_SIZE * CHUNK_SIZE; }

            getBlock(x, y, z) {
                if (x < 0 || x >= CHUNK_SIZE || y < 0 || y >= CHUNK_HEIGHT || z < 0 || z >= CHUNK_SIZE) return BLOCKS.AIR;
                return this.blocks[this.getIndex(x, y, z)];
            }

            setBlock(x, y, z, id) {
                if (x < 0 || x >= CHUNK_SIZE || y < 0 || y >= CHUNK_HEIGHT || z < 0 || z >= CHUNK_SIZE) return;
                this.blocks[this.getIndex(x, y, z)] = id;
                this.isDirty = true;
            }

            generateTerrain(world, simplex) {
                const scale = 0.018;
                const waterLevel = 22;
                
                for (let x = 0; x < CHUNK_SIZE; x++) {
                    for (let z = 0; z < CHUNK_SIZE; z++) {
                        let globalX = this.cx * CHUNK_SIZE + x;
                        let globalZ = this.cz * CHUNK_SIZE + z;

                        const biomeNoise = simplex.noise2D(globalX * 0.0024, globalZ * 0.0024);
                        const oceanWeight = 1 - smoothstep(-0.5, -0.1, biomeNoise);
                        const hillsWeight = smoothstep(0.08, 0.55, biomeNoise);
                        const plainsWeight = (1 - smoothstep(0.18, 0.42, Math.abs(biomeNoise))) * (1 - oceanWeight);
                        const warmOceanWeight = 1 - smoothstep(-0.72, -0.38, biomeNoise);

                        const broad = simplex.noise2D(globalX * 0.006, globalZ * 0.006);
                        const detail = simplex.noise2D(globalX * scale, globalZ * scale) * 0.55;
                        const ridge = Math.abs(simplex.noise2D(globalX * 0.011 + 41, globalZ * 0.011 - 77));
                        const ruggedLandHeight = lerp(22, 31 + ridge * 8, hillsWeight) + broad * 4 + detail * 3;
                        const plainsHeight = 25 + broad * 1.1 + detail * 0.8;
                        const landHeight = lerp(ruggedLandHeight, plainsHeight, plainsWeight);
                        const oceanHeight = 13 + broad * 2 + detail * 2;
                        const mixedHeight = lerp(landHeight, oceanHeight, oceanWeight);
                        let heightMap = Math.floor(mixedHeight);
                        heightMap = Math.max(6, Math.min(CHUNK_HEIGHT - 8, heightMap));

                        for (let y = 0; y < CHUNK_HEIGHT; y++) {
                            if (y === 0) { this.setBlock(x, y, z, BLOCKS.BEDROCK); } 
                            else if (y <= 2) {
                                let bedNoise = simplex.noise2D(globalX * 0.8, globalZ * 0.8 + y * 50);
                                if (bedNoise > 0.2) this.setBlock(x, y, z, BLOCKS.BEDROCK);
                                else this.setBlock(x, y, z, BLOCKS.STONE);
                            } else if (y < heightMap - 3) { 
                                let blockId = BLOCKS.STONE;
                                const caveNoise = (
                                    simplex.noise2D(globalX * 0.045 + y * 0.018, globalZ * 0.045 - y * 0.021) +
                                    simplex.noise2D(globalX * 0.021 - y * 0.025, globalZ * 0.021 + y * 0.017)
                                ) * 0.5;
                                const ravineNoise = Math.abs(simplex.noise2D(globalX * 0.012 + 700, globalZ * 0.012 - 300));
                                const caveChance = caveNoise > 0.48 && y > 4 && y < heightMap - 5;
                                const ravineChance = ravineNoise > 0.93 && y > 8 && y < heightMap - 2;

                                if (caveChance || ravineChance) {
                                    blockId = BLOCKS.AIR;
                                } else {
                                    const oreRoll = coordRandom(globalX, y * 37 + globalZ, gameState.seed + 2401);
                                    const vein = simplex.noise2D(globalX * 0.18 + y * 0.07, globalZ * 0.18 - y * 0.05);
                                    if (vein > 0.18 && oreRoll > 0.76) {
                                        if (y < 12 && oreRoll > 0.965) blockId = BLOCKS.DIAMOND_ORE;
                                        else if (y < 18 && oreRoll > 0.91) blockId = BLOCKS.REDSTONE_ORE;
                                        else if (y < 24 && oreRoll > 0.88) blockId = BLOCKS.GOLD_ORE;
                                        else if (y < 32 && oreRoll > 0.82) blockId = BLOCKS.IRON_ORE;
                                        else if (oreRoll > 0.79) blockId = BLOCKS.COPPER_ORE;
                                        else blockId = BLOCKS.COAL_ORE;
                                    }
                                }
                                this.setBlock(x, y, z, blockId);
                            } else if (y < heightMap) { 
                                this.setBlock(x, y, z, heightMap <= waterLevel + 2 ? BLOCKS.SAND : BLOCKS.DIRT); 
                            } else if (y === heightMap) {
                                if (heightMap <= waterLevel + 1) this.setBlock(x, y, z, BLOCKS.SAND);
                                else if (oceanWeight > 0.35 && heightMap <= waterLevel + 3) this.setBlock(x, y, z, BLOCKS.GRAVEL);
                                else this.setBlock(x, y, z, BLOCKS.GRASS);
                            } else if (y <= waterLevel) {
                                this.setBlock(x, y, z, warmOceanWeight > 0.55 ? BLOCKS.WATER_WARM : (oceanWeight > 0.35 ? BLOCKS.WATER_FLOW : BLOCKS.WATER_STILL));
                            } else { 
                                this.setBlock(x, y, z, BLOCKS.AIR); 
                            }
                        }

                        // Subsolo submerso: areia/cascalho/argila
                        if (heightMap <= waterLevel) {
                            const topId = this.getBlock(x, heightMap, z);
                            if (topId === BLOCKS.SAND || topId === BLOCKS.DIRT || topId === BLOCKS.GRASS) {
                                const clayNoise = simplex.noise2D(globalX * 0.09, globalZ * 0.09);
                                const gravNoise = simplex.noise2D(globalX * 0.13 + 120, globalZ * 0.13 - 73);
                                if (clayNoise > 0.45) this.setBlock(x, heightMap, z, BLOCKS.CLAY_BLOCK);
                                else if (gravNoise > 0.25) this.setBlock(x, heightMap, z, BLOCKS.GRAVEL);
                                else this.setBlock(x, heightMap, z, BLOCKS.SAND);
                            }
                        }

                        if (heightMap < 20 && coordRandom(globalX, globalZ, gameState.seed + 9090) > 0.997) {
                            const mineshaftY = Math.max(6, Math.min(18, heightMap - 4));
                            for (let lx = -1; lx <= 1; lx++) {
                                if (x + lx >= 0 && x + lx < CHUNK_SIZE) this.setBlock(x + lx, mineshaftY, z, BLOCKS.PLANKS);
                            }
                        }
                    }
                }

                for (let x = 0; x < CHUNK_SIZE; x++) {
                    for (let z = 0; z < CHUNK_SIZE; z++) {
                        let globalX = this.cx * CHUNK_SIZE + x;
                        let globalZ = this.cz * CHUNK_SIZE + z;
                        
                        let topY = 0;
                        for (let y = CHUNK_HEIGHT - 1; y >= 0; y--) {
                            const top = this.getBlock(x, y, z);
                            if (top === BLOCKS.GRASS || top === BLOCKS.SAND || top === BLOCKS.CLAY_BLOCK) {
                                topY = y; break;
                            }
                        }

                        const biomeNoise = simplex.noise2D(globalX * 0.0024, globalZ * 0.0024);
                        const openPlains = smoothstep(-0.25, 0.25, 1 - Math.abs(biomeNoise));
                        const woodedHills = smoothstep(0.05, 0.55, biomeNoise);
                        const forestNoise = simplex.noise2D(globalX * 0.0031 + 310, globalZ * 0.0031 - 210);
                        let treeStyle = 'oak';
                        if (forestNoise > 0.45) treeStyle = 'dark_oak';
                        else if (forestNoise < -0.42) treeStyle = 'birch';
                        else if (simplex.noise2D(globalX * 0.0038 - 80, globalZ * 0.0038 + 470) > 0.48) treeStyle = 'pine';
                        let treeChance = coordRandom(globalX, globalZ, gameState.seed);
                        const biomeForestBoost = treeStyle === 'oak' ? 0 : 0.016;
                        const threshold = lerp(0.9975, 0.982 - biomeForestBoost, woodedHills) + openPlains * 0.006;
                        if (topY > waterLevel && this.getBlock(x, topY, z) === BLOCKS.GRASS && treeChance > threshold) {
                            this.generateVariedTree(world, globalX, topY + 1, globalZ, treeStyle);
                        }
                    }
                }

                this.generateVillageIfAnchor(world, simplex, waterLevel);
                this.generatePillagerOutpostIfAnchor(world, simplex, waterLevel);
                this.generatePillagerMansionIfAnchor(world, simplex, waterLevel);

                let key = `${this.cx},${this.cz}`;
                if (world.pendingBlocks.has(key)) {
                    let pBlocks = world.pendingBlocks.get(key);
                    for (let b of pBlocks) {
                        if (b.onlyIfAir && this.getBlock(b.lx, b.y, b.lz) !== BLOCKS.AIR) continue;
                        this.setBlock(b.lx, b.y, b.lz, b.id);
                    }
                    world.pendingBlocks.delete(key);
                }

                for (let mKey in gameState.modifiedBlocks) {
                    let [mx, my, mz] = mKey.split(',').map(Number);
                    if (Math.floor(mx / CHUNK_SIZE) === this.cx && Math.floor(mz / CHUNK_SIZE) === this.cz) {
                        let lx = ((mx % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                        let lz = ((mz % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                        this.setBlock(lx, my, lz, gameState.modifiedBlocks[mKey]);
                    }
                }
            }

            getNaturalHeightAt(globalX, globalZ, simplex) {
                const scale = 0.018;
                const waterLevel = 22;
                const biomeNoise = simplex.noise2D(globalX * 0.0024, globalZ * 0.0024);
                const oceanWeight = 1 - smoothstep(-0.5, -0.1, biomeNoise);
                const hillsWeight = smoothstep(0.08, 0.55, biomeNoise);
                const plainsWeight = (1 - smoothstep(0.18, 0.42, Math.abs(biomeNoise))) * (1 - oceanWeight);
                const broad = simplex.noise2D(globalX * 0.006, globalZ * 0.006);
                const detail = simplex.noise2D(globalX * scale, globalZ * scale) * 0.55;
                const ridge = Math.abs(simplex.noise2D(globalX * 0.011 + 41, globalZ * 0.011 - 77));
                const ruggedLandHeight = lerp(22, 31 + ridge * 8, hillsWeight) + broad * 4 + detail * 3;
                const plainsHeight = 25 + broad * 1.1 + detail * 0.8;
                const landHeight = lerp(ruggedLandHeight, plainsHeight, plainsWeight);
                const oceanHeight = 13 + broad * 2 + detail * 2;
                const mixedHeight = lerp(landHeight, oceanHeight, oceanWeight);
                return Math.max(6, Math.min(CHUNK_HEIGHT - 8, Math.floor(mixedHeight)));
            }

            generateVillageIfAnchor(world, simplex, waterLevel) {
                const spacing = 5;
                const mx = ((this.cx % spacing) + spacing) % spacing;
                const mz = ((this.cz % spacing) + spacing) % spacing;
                const villageAnchor = (mx === 1 && mz === 1) || (mx === 3 && mz === 1) || (mx === 1 && mz === 3);
                if (!villageAnchor) return;

                const centerX = this.cx * CHUNK_SIZE + 8;
                const centerZ = this.cz * CHUNK_SIZE + 8;
                const roll = coordRandom(this.cx, this.cz, gameState.seed + 76001);
                if (roll < 0.06) return;

                const biomeNoise = simplex.noise2D(centerX * 0.0024, centerZ * 0.0024);
                const centerY = this.getNaturalHeightAt(centerX, centerZ, simplex);
                const isPlains = Math.abs(biomeNoise) < 0.24;
                if (!isPlains || centerY <= waterLevel + 3) return;

                const variationRoll = coordRandom(this.cx, this.cz, gameState.seed + 76002);
                let villageSize = variationRoll < 0.34 ? 'small' : (variationRoll < 0.68 ? 'medium' : 'large');
                if (mx === 1 && mz === 1) villageSize = 'small';
                else if (mx === 3 && mz === 1) villageSize = 'medium';
                else if (mx === 1 && mz === 3) villageSize = 'large';
                const large = villageSize === 'large';
                const medium = villageSize === 'medium';
                const reinforced = large;
                const radius = large ? 34 : (medium ? 27 : 20);
                const villageKey = `${this.cx},${this.cz}`;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);

                for (let dx = -radius; dx <= radius; dx++) {
                    for (let dz = -radius; dz <= radius; dz++) {
                        const gx = centerX + dx, gz = centerZ + dz;
                        const gy = this.getNaturalHeightAt(gx, gz, simplex);
                        if (gy <= waterLevel) continue;
                        const ringRoad = large && Math.abs(Math.sqrt(dx * dx + dz * dz) - 21) < 1.4;
                        if (Math.abs(dx) <= 2 || Math.abs(dz) <= 2 || ringRoad || Math.sqrt(dx * dx + dz * dz) < 5) {
                            set(gx, gy, gz, dx === 0 || dz === 0 ? BLOCKS.GRAVEL : BLOCKS.COBBLE);
                            set(gx, gy + 1, gz, BLOCKS.AIR);
                            set(gx, gy + 2, gz, BLOCKS.AIR);
                        }
                    }
                }

                const houses = large
                    ? [[-25, -17], [23, -18], [-26, 18], [24, 17], [0, -27], [0, 27], [-17, 0], [18, 0], [29, -3]]
                    : medium
                        ? [[-18, -13], [17, -13], [-18, 13], [17, 13], [0, -21], [0, 21], [22, 0]]
                        : [[-13, -10], [13, -10], [-13, 10], [13, 10], [0, 16]];
                for (const [hx, hz] of houses) {
                    this.generateVillagePath(world, simplex, centerX, centerZ, centerX + hx, centerZ + hz, waterLevel);
                    this.generateVillageHouse(world, simplex, centerX + hx, centerZ + hz, waterLevel, villageSize);
                }
                this.generateVillageWell(world, simplex, centerX, centerZ, waterLevel);
                const farms = large ? [[-8, -24], [10, 24], [25, 9]] : (medium ? [[-8, -20], [10, 19]] : [[0, -17]]);
                for (const [fx, fz] of farms) {
                    this.generateVillagePath(world, simplex, centerX, centerZ, centerX + fx, centerZ + fz, waterLevel);
                    this.generateVillageFarm(world, simplex, centerX + fx, centerZ + fz, waterLevel);
                }

                if (reinforced) this.generateVillageWall(world, simplex, centerX, centerZ, radius + 4, waterLevel);
                if (typeof Engine !== 'undefined' && Engine.mobs && Engine.scene && !world.generatedVillageMobs.has(villageKey)) {
                    world.generatedVillageMobs.add(villageKey);
                    const spawnList = villageSize === 'small'
                        ? [VillagerMob, VillagerMob, VillagerMob, VillagerMob, IronGolemMob]
                        : (villageSize === 'medium'
                            ? [VillagerMob, VillagerMob, VillagerMob, VillagerArcherMob, VillagerSwordsmanMob, IronGolemMob, IronGolemMob]
                            : [VillagerMob, VillagerMob, VillagerMob, VillagerMob, VillagerArcherMob, VillagerArcherMob, VillagerSwordsmanMob, VillagerSwordsmanMob, IronGolemMob, IronGolemMob]);
                    spawnList.forEach((MobClass, i) => {
                        const a = (i / spawnList.length) * Math.PI * 2;
                        const sx = centerX + Math.round(Math.cos(a) * (medium ? 9 : (large ? 13 : 6))) + 0.5;
                        const sz = centerZ + Math.round(Math.sin(a) * (medium ? 9 : (large ? 13 : 6))) + 0.5;
                        const sy = this.getNaturalHeightAt(Math.floor(sx), Math.floor(sz), simplex) + 1;
                        const mob = new MobClass(new THREE.Vector3(sx, sy, sz));
                        Engine.scene.add(mob.mesh);
                        Engine.mobs.mobs.push(mob);
                    });
                }
            }

            generatePillagerOutpostIfAnchor(world, simplex, waterLevel) {
                const spacing = 9;
                const mx = ((this.cx % spacing) + spacing) % spacing;
                const mz = ((this.cz % spacing) + spacing) % spacing;
                if (mx !== 4 || mz !== 4) return;

                const centerX = this.cx * CHUNK_SIZE + 8;
                const centerZ = this.cz * CHUNK_SIZE + 8;
                if (coordRandom(this.cx, this.cz, gameState.seed + 86001) < 0.32) return;
                const centerY = this.getNaturalHeightAt(centerX, centerZ, simplex);
                if (centerY <= waterLevel + 4) return;

                const outpostKey = `${this.cx},${this.cz}`;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                const radius = 6;
                for (let dx = -radius; dx <= radius; dx++) {
                    for (let dz = -radius; dz <= radius; dz++) {
                        const gx = centerX + dx;
                        const gz = centerZ + dz;
                        const gy = this.getNaturalHeightAt(gx, gz, simplex);
                        if (gy <= waterLevel) continue;
                        const edge = Math.abs(dx) === radius || Math.abs(dz) === radius;
                        if (edge) {
                            set(gx, gy, gz, BLOCKS.COBBLE);
                            if ((Math.abs(dx) === radius && Math.abs(dz) === radius) || dx % 3 === 0 || dz % 3 === 0) {
                                set(gx, gy + 1, gz, BLOCKS.DARK_OAK_WOOD);
                                set(gx, gy + 2, gz, BLOCKS.DARK_OAK_WOOD);
                            }
                        } else {
                            set(gx, gy, gz, BLOCKS.GRAVEL);
                            set(gx, gy + 1, gz, BLOCKS.AIR);
                        }
                    }
                }

                for (let dy = 1; dy <= 7; dy++) {
                    for (let dx = -2; dx <= 2; dx++) {
                        for (let dz = -2; dz <= 2; dz++) {
                            const gx = centerX + dx;
                            const gz = centerZ + dz;
                            const corner = Math.abs(dx) === 2 && Math.abs(dz) === 2;
                            const wall = Math.abs(dx) === 2 || Math.abs(dz) === 2;
                            if (corner) set(gx, centerY + dy, gz, BLOCKS.DARK_OAK_WOOD);
                            else if (wall && dy >= 3 && dy <= 6) {
                                const window = dy === 5 && (dx === 0 || dz === 0);
                                set(gx, centerY + dy, gz, window ? BLOCKS.AIR : BLOCKS.COBBLE);
                            } else if (!wall && (dy === 3 || dy === 6)) {
                                set(gx, centerY + dy, gz, BLOCKS.DARK_OAK_SLAB);
                            } else if (!wall) {
                                set(gx, centerY + dy, gz, BLOCKS.AIR);
                            }
                        }
                    }
                }
                for (let dx = -3; dx <= 3; dx++) {
                    for (let dz = -3; dz <= 3; dz++) {
                        const rim = Math.abs(dx) === 3 || Math.abs(dz) === 3;
                        set(centerX + dx, centerY + 7, centerZ + dz, rim ? BLOCKS.DARK_OAK_STAIRS : BLOCKS.DARK_OAK_SLAB);
                    }
                }
                set(centerX, centerY + 1, centerZ - 2, BLOCKS.OAK_DOOR_LOWER);
                set(centerX, centerY + 2, centerZ - 2, BLOCKS.OAK_DOOR_UPPER);
                set(centerX, centerY + 6, centerZ, BLOCKS.TORCH);

                if (typeof Engine !== 'undefined' && Engine.mobs && Engine.scene && !world.generatedPillagerOutposts.has(outpostKey)) {
                    world.generatedPillagerOutposts.add(outpostKey);
                    const mobClasses = [PillagerMob, PillagerMob, VindicatorMob, PillagerMob];
                    mobClasses.forEach((MobClass, i) => {
                        const angle = (i / mobClasses.length) * Math.PI * 2;
                        const sx = centerX + Math.round(Math.cos(angle) * 3) + 0.5;
                        const sz = centerZ + Math.round(Math.sin(angle) * 3) + 0.5;
                        const sy = this.getNaturalHeightAt(Math.floor(sx), Math.floor(sz), simplex) + 1;
                        const mob = new MobClass(new THREE.Vector3(sx, sy, sz));
                        Engine.scene.add(mob.mesh);
                        Engine.mobs.mobs.push(mob);
                    });
                }
            }

            generatePillagerMansionIfAnchor(world, simplex, waterLevel) {
                const spacing = 12;
                const mx = ((this.cx % spacing) + spacing) % spacing;
                const mz = ((this.cz % spacing) + spacing) % spacing;
                const mansionAnchor = (mx === 6 && mz === 6) || (mx === 3 && mz === 9);
                if (!mansionAnchor) return;

                const centerX = this.cx * CHUNK_SIZE + 8;
                const centerZ = this.cz * CHUNK_SIZE + 8;
                if (coordRandom(this.cx, this.cz, gameState.seed + 96001) < 0.08) return;
                const biomeNoise = simplex.noise2D(centerX * 0.0024, centerZ * 0.0024);
                const forestNoise = simplex.noise2D(centerX * 0.0031 + 310, centerZ * 0.0031 - 210);
                const isDarkOakForest = forestNoise > 0.36 && biomeNoise > -0.12;
                if (!isDarkOakForest) return;
                const centerY = this.getNaturalHeightAt(centerX, centerZ, simplex);
                if (centerY <= waterLevel + 4) return;

                const mansionKey = `${this.cx},${this.cz}`;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                const width = 10;
                const depth = 12;
                for (let dx = -width; dx <= width; dx++) {
                    for (let dz = -depth; dz <= depth; dz++) {
                        const gx = centerX + dx;
                        const gz = centerZ + dz;
                        const gy = this.getNaturalHeightAt(gx, gz, simplex);
                        if (gy <= waterLevel) continue;
                        const outer = Math.abs(dx) === width || Math.abs(dz) === depth;
                        if (outer) {
                            const corner = Math.abs(dx) === width && Math.abs(dz) === depth;
                            set(gx, gy, gz, BLOCKS.COBBLE);
                            set(gx, gy + 1, gz, corner ? BLOCKS.DARK_OAK_WOOD : BLOCKS.DARK_OAK_WOOD);
                            set(gx, gy + 2, gz, corner ? BLOCKS.DARK_OAK_WOOD : BLOCKS.COBBLE);
                            if ((Math.abs(dx) === width && Math.abs(dz) % 4 === 0) || (Math.abs(dz) === depth && Math.abs(dx) % 4 === 0)) {
                                set(gx, gy + 1, gz, BLOCKS.GLASS);
                                set(gx, gy + 2, gz, BLOCKS.GLASS);
                            }
                        } else {
                            for (let dy = 0; dy <= 2; dy++) set(gx, gy + dy, gz, BLOCKS.AIR);
                        }
                        if (Math.abs(dx) === width && Math.abs(dz) === depth) {
                            set(gx, gy + 3, gz, BLOCKS.DARK_OAK_WOOD);
                        }
                    }
                }
                for (let dx = -width + 1; dx <= width - 1; dx++) {
                    for (let dz = -depth + 1; dz <= depth - 1; dz++) {
                        if (Math.abs(dx) <= 2 && Math.abs(dz) <= 2) continue;
                        const rim = Math.abs(dx) >= width - 2 || Math.abs(dz) >= depth - 2;
                        set(centerX + dx, centerY + 3, centerZ + dz, rim ? BLOCKS.DARK_OAK_STAIRS : BLOCKS.DARK_OAK_SLAB);
                        if (Math.abs(dx) <= width - 5 && Math.abs(dz) <= depth - 5) {
                            set(centerX + dx, centerY + 5, centerZ + dz, BLOCKS.DARK_OAK_SLAB);
                        }
                    }
                }
                for (let dx = -2; dx <= 2; dx++) {
                    set(centerX + dx, centerY + 1, centerZ - depth + 1, BLOCKS.OAK_DOOR_LOWER);
                    set(centerX + dx, centerY + 2, centerZ - depth + 1, BLOCKS.OAK_DOOR_UPPER);
                }
                set(centerX, centerY + 1, centerZ - depth + 2, BLOCKS.GLASS);
                set(centerX, centerY + 2, centerZ - depth + 2, BLOCKS.GLASS);
                set(centerX - 2, centerY + 1, centerZ - depth + 2, BLOCKS.FURNACE);
                set(centerX + 2, centerY + 1, centerZ - depth + 2, BLOCKS.CRAFTING_TABLE);

                if (typeof Engine !== 'undefined' && Engine.mobs && Engine.scene && !world.generatedPillagerMansions.has(mansionKey)) {
                    world.generatedPillagerMansions.add(mansionKey);
                    const mobClasses = [PillagerMob, VindicatorMob, EvokerMob, VexMob, PillagerMob, VindicatorMob, EvokerMob];
                    mobClasses.forEach((MobClass, i) => {
                        const angle = (i / mobClasses.length) * Math.PI * 2;
                        const sx = centerX + Math.round(Math.cos(angle) * 4) + 0.5;
                        const sz = centerZ + Math.round(Math.sin(angle) * 4) + 0.5;
                        const sy = this.getNaturalHeightAt(Math.floor(sx), Math.floor(sz), simplex) + 1;
                        const mob = new MobClass(new THREE.Vector3(sx, sy, sz));
                        Engine.scene.add(mob.mesh);
                        Engine.mobs.mobs.push(mob);
                    });
                }
            }

            generateVillageHouse(world, simplex, x, z, waterLevel, villageSize = 'small') {
                const baseY = this.getNaturalHeightAt(x, z, simplex);
                if (baseY <= waterLevel + 2) return;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                let footprint = 3;
                let wallId = BLOCKS.PLANKS;
                let roofId = BLOCKS.WOOD;
                let accentId = BLOCKS.WOOD;
                let roofStairId = BLOCKS.OAK_WOOD_STAIRS;
                let roofSlabId = BLOCKS.OAK_WOOD_SLAB;
                if (villageSize === 'medium') {
                    footprint = 4;
                    wallId = BLOCKS.PLANKS;
                    roofId = BLOCKS.OAK_WOOD_STAIRS;
                    roofStairId = BLOCKS.OAK_WOOD_STAIRS;
                    roofSlabId = BLOCKS.OAK_PLANKS_SLAB;
                    accentId = BLOCKS.COBBLE;
                } else if (villageSize === 'large') {
                    footprint = 5;
                    wallId = BLOCKS.PLANKS;
                    roofId = BLOCKS.OAK_PLANKS_STAIRS;
                    roofStairId = BLOCKS.OAK_PLANKS_STAIRS;
                    roofSlabId = BLOCKS.OAK_WOOD_SLAB;
                    accentId = BLOCKS.WOOD;
                }
                const depth = villageSize === 'large' ? 5 : (villageSize === 'medium' ? 4 : 3);
                for (let dx = -footprint; dx <= footprint; dx++) {
                    for (let dz = -depth; dz <= depth; dz++) {
                        for (let dy = 0; dy <= 4; dy++) set(x + dx, baseY + dy, z + dz, BLOCKS.AIR);
                        set(x + dx, baseY, z + dz, wallId);
                        const corner = Math.abs(dx) === footprint && Math.abs(dz) === depth;
                        const wall = Math.abs(dx) === footprint || Math.abs(dz) === depth;
                        if (wall) {
                            for (let dy = 1; dy <= 3; dy++) {
                                const door = dz === -depth && dx === 0 && dy <= 2;
                                const window = dy === 2 && !corner && Math.abs(dx + dz) % 3 === 0;
                                set(x + dx, baseY + dy, z + dz, door ? BLOCKS.AIR : (window ? BLOCKS.GLASS : (corner ? BLOCKS.WOOD : accentId)));
                            }
                        }
                    }
                }
                set(x, baseY + 1, z - depth, BLOCKS.OAK_DOOR_LOWER);
                set(x, baseY + 2, z - depth, BLOCKS.OAK_DOOR_UPPER);
                for (let dx = -footprint - 1; dx <= footprint + 1; dx++) {
                    for (let dz = -depth - 1; dz <= depth + 1; dz++) {
                        if (Math.abs(dx) + Math.abs(dz) > footprint + depth + 2) continue;
                        const rim = Math.abs(dx) === footprint + 1 || Math.abs(dz) === depth + 1;
                        set(x + dx, baseY + 4, z + dz, rim ? roofStairId : roofId);
                        if (Math.abs(dx) <= Math.max(1, footprint - 2) && Math.abs(dz) <= Math.max(1, depth - 2)) {
                            set(x + dx, baseY + 5, z + dz, roofSlabId);
                        }
                    }
                }
                set(x + 2, baseY + 1, z + 2, BLOCKS.CRAFTING_TABLE);
                set(x - 2, baseY + 1, z + 2, BLOCKS.FURNACE);
                set(x + Math.max(1, footprint - 2), baseY + 1, z - Math.max(0, depth - 2), BLOCKS.BED);
                set(x - 2, baseY + 1, z - Math.min(2, depth - 1), BLOCKS.TORCH);
            }

            generateVillagePath(world, simplex, fromX, fromZ, toX, toZ, waterLevel) {
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                const drawPathBlock = (gx, gz, width = 1) => {
                    for (let ox = -width; ox <= width; ox++) {
                        for (let oz = -width; oz <= width; oz++) {
                            if (Math.abs(ox) + Math.abs(oz) > width + 1) continue;
                            const gy = this.getNaturalHeightAt(gx + ox, gz + oz, simplex);
                            if (gy <= waterLevel) continue;
                            set(gx + ox, gy, gz + oz, BLOCKS.GRAVEL);
                            set(gx + ox, gy + 1, gz + oz, BLOCKS.AIR);
                            set(gx + ox, gy + 2, gz + oz, BLOCKS.AIR);
                        }
                    }
                };

                const stepX = toX >= fromX ? 1 : -1;
                for (let gx = fromX; gx !== toX; gx += stepX) drawPathBlock(gx, fromZ, 1);
                const stepZ = toZ >= fromZ ? 1 : -1;
                for (let gz = fromZ; gz !== toZ; gz += stepZ) drawPathBlock(toX, gz, 1);
                drawPathBlock(toX, toZ, 1);
            }

            generateVillageWell(world, simplex, x, z, waterLevel) {
                const baseY = this.getNaturalHeightAt(x, z, simplex);
                if (baseY <= waterLevel + 2) return;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                for (let dx = -2; dx <= 2; dx++) {
                    for (let dz = -2; dz <= 2; dz++) {
                        const edge = Math.abs(dx) === 2 || Math.abs(dz) === 2;
                        set(x + dx, baseY, z + dz, edge ? BLOCKS.COBBLE : BLOCKS.WATER_STILL);
                        set(x + dx, baseY + 1, z + dz, edge ? BLOCKS.COBBLE_SLAB : BLOCKS.AIR);
                        set(x + dx, baseY + 2, z + dz, BLOCKS.AIR);
                    }
                }
                for (const [px, pz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) {
                    set(x + px, baseY + 2, z + pz, BLOCKS.WOOD);
                    set(x + px, baseY + 3, z + pz, BLOCKS.WOOD);
                }
                for (let dx = -3; dx <= 3; dx++) {
                    for (let dz = -3; dz <= 3; dz++) {
                        if (Math.abs(dx) + Math.abs(dz) > 5) continue;
                        set(x + dx, baseY + 4, z + dz, BLOCKS.OAK_PLANKS_SLAB);
                    }
                }
                set(x, baseY + 3, z, BLOCKS.TORCH);
            }

            generateVillageFarm(world, simplex, x, z, waterLevel) {
                const baseY = this.getNaturalHeightAt(x, z, simplex);
                if (baseY <= waterLevel + 2) return;
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                for (let dx = -4; dx <= 4; dx++) {
                    for (let dz = -3; dz <= 3; dz++) {
                        const edge = Math.abs(dx) === 4 || Math.abs(dz) === 3;
                        const water = dx === 0;
                        set(x + dx, baseY, z + dz, edge ? BLOCKS.WOOD : (water ? BLOCKS.WATER_STILL : BLOCKS.DIRT));
                        set(x + dx, baseY + 1, z + dz, (!edge && !water && Math.abs(dz) % 2 === 1) ? BLOCKS.LEAVES : BLOCKS.AIR);
                        set(x + dx, baseY + 2, z + dz, BLOCKS.AIR);
                    }
                }
                set(x - 4, baseY + 1, z, BLOCKS.TORCH);
                set(x + 4, baseY + 1, z, BLOCKS.TORCH);
            }

            generateVillageWall(world, simplex, centerX, centerZ, radius, waterLevel) {
                const set = (gx, gy, gz, id, onlyIfAir = false) => world.setBlockGen(gx, gy, gz, id, onlyIfAir);
                for (let dx = -radius; dx <= radius; dx++) {
                    for (let dz = -radius; dz <= radius; dz++) {
                        if (Math.abs(dx) !== radius && Math.abs(dz) !== radius) continue;
                        if ((Math.abs(dx) < 2 && Math.abs(dz) === radius) || (Math.abs(dz) < 2 && Math.abs(dx) === radius)) continue;
                        const gx = centerX + dx, gz = centerZ + dz;
                        const gy = this.getNaturalHeightAt(gx, gz, simplex);
                        if (gy <= waterLevel) continue;
                        const pillar = dx % 4 === 0 || dz % 4 === 0;
                        set(gx, gy, gz, BLOCKS.COBBLE);
                        set(gx, gy + 1, gz, pillar ? BLOCKS.WOOD : BLOCKS.COBBLE);
                        if (pillar) set(gx, gy + 2, gz, BLOCKS.WOOD);
                    }
                }
            }

            generateVariedTree(world, globalX, startY, globalZ, style = 'oak') {
                let treeRng = coordRandom(globalX, globalZ, gameState.seed + 1);
                const wood = style === 'dark_oak' ? BLOCKS.DARK_OAK_WOOD : (style === 'birch' ? BLOCKS.BIRCH_WOOD : (style === 'pine' ? BLOCKS.PINE_WOOD : BLOCKS.WOOD));
                const leaves = style === 'dark_oak' ? BLOCKS.DARK_OAK_LEAVES : (style === 'birch' ? BLOCKS.BIRCH_LEAVES : (style === 'pine' ? BLOCKS.PINE_LEAVES : BLOCKS.LEAVES));

                if (style === 'dark_oak') {
                    const height = 5 + Math.floor(treeRng * 3);
                    for (let i = 0; i < height; i++) {
                        world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                        world.setBlockGen(globalX + 1, startY + i, globalZ, wood, true);
                        world.setBlockGen(globalX, startY + i, globalZ + 1, wood, true);
                        world.setBlockGen(globalX + 1, startY + i, globalZ + 1, wood, true);
                    }
                    const topY = startY + height - 1;
                    for (let lx = -3; lx <= 4; lx++) {
                        for (let ly = -2; ly <= 2; ly++) {
                            for (let lz = -3; lz <= 4; lz++) {
                                const dx = lx - 0.5, dz = lz - 0.5;
                                if (Math.sqrt(dx * dx + dz * dz) + Math.abs(ly) * 0.55 > 4.0) continue;
                                world.setBlockGen(globalX + lx, topY + ly, globalZ + lz, leaves, true);
                            }
                        }
                    }
                    return;
                }

                if (style === 'birch') {
                    const height = 6 + Math.floor(treeRng * 4);
                    for (let i = 0; i < height; i++) world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                    const topY = startY + height - 1;
                    for (let lx = -2; lx <= 2; lx++) {
                        for (let ly = -1; ly <= 2; ly++) {
                            for (let lz = -2; lz <= 2; lz++) {
                                if (Math.abs(lx) === 2 && Math.abs(lz) === 2 && ly !== 0) continue;
                                if (ly === 2 && (Math.abs(lx) > 1 || Math.abs(lz) > 1)) continue;
                                world.setBlockGen(globalX + lx, topY + ly, globalZ + lz, leaves, true);
                            }
                        }
                    }
                    return;
                }

                if (style === 'pine') {
                    const height = 8 + Math.floor(treeRng * 5);
                    for (let i = 0; i < height; i++) world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                    for (let y = startY + 2; y <= startY + height + 1; y++) {
                        const layer = y - startY;
                        let radius = Math.max(0, 3 - Math.floor(layer / 3));
                        if (layer % 3 === 0) radius++;
                        for (let lx = -radius; lx <= radius; lx++) {
                            for (let lz = -radius; lz <= radius; lz++) {
                                if (Math.abs(lx) + Math.abs(lz) > radius + 1) continue;
                                world.setBlockGen(globalX + lx, y, globalZ + lz, leaves, true);
                            }
                        }
                    }
                    return;
                }
                
                if (treeRng < 0.33) {
                    let height = 4 + Math.floor(treeRng * 3);
                    for (let i = 0; i < height; i++) world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                    let topY = startY + height - 1;
                    for (let lx = -2; lx <= 2; lx++) {
                        for (let ly = -1; ly <= 2; ly++) {
                            for (let lz = -2; lz <= 2; lz++) {
                                if (Math.abs(lx) === 2 && Math.abs(lz) === 2 && (ly === -1 || ly === 2)) continue;
                                if (ly === 2 && (Math.abs(lx) > 1 || Math.abs(lz) > 1)) continue;
                                world.setBlockGen(globalX + lx, topY + ly, globalZ + lz, leaves, true);
                            }
                        }
                    }
                } else if (treeRng < 0.66) {
                    let height = 6 + Math.floor(treeRng * 4);
                    for (let i = 0; i < height; i++) world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                    let topY = startY + height;
                    for (let y = startY + 2; y <= topY + 1; y++) {
                        let currentRadius = 2 - Math.floor((y - (startY + 2)) / 2);
                        if (currentRadius < 0) currentRadius = 0;
                        for (let lx = -currentRadius; lx <= currentRadius; lx++) {
                            for (let lz = -currentRadius; lz <= currentRadius; lz++) {
                                if (Math.abs(lx) === currentRadius && Math.abs(lz) === currentRadius && currentRadius > 0) {
                                    if ((lx+lz+y) % 2 === 0) continue;
                                }
                                world.setBlockGen(globalX + lx, y, globalZ + lz, leaves, true);
                            }
                        }
                    }
                } else {
                    let height = 2 + Math.floor(treeRng * 2);
                    for (let i = 0; i < height; i++) world.setBlockGen(globalX, startY + i, globalZ, wood, false);
                    let topY = startY + height - 1;
                    for (let lx = -3; lx <= 3; lx++) {
                        for (let ly = -2; ly <= 1; ly++) {
                            for (let lz = -3; lz <= 3; lz++) {
                                let dist = Math.sqrt(lx*lx + (ly+1)*(ly+1) + lz*lz);
                                if (dist > 3) continue;
                                world.setBlockGen(globalX + lx, topY + ly, globalZ + lz, leaves, true);
                            }
                        }
                    }
                }
            }

            buildMesh(world, useLod = false) {
                this.clearTorchLights();
                const positions = []; const normals = []; const uvs = []; const colors = [];
                const indicesOpaque = []; const indicesTransp = []; const indicesGlass = []; const indicesWater = [];
                let vertexCount = 0;

                const faces = [
                    { dir: [ 1,  0,  0], p: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], n: [ 1,  0,  0], face: 'side' },   
                    { dir: [-1,  0,  0], p: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], n: [-1,  0,  0], face: 'side' },   
                    { dir: [ 0,  1,  0], p: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], n: [ 0,  1,  0], face: 'top' },    
                    { dir: [ 0, -1,  0], p: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], n: [ 0, -1,  0], face: 'bottom' }, 
                    { dir: [ 0,  0,  1], p: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], n: [ 0,  0,  1], face: 'side' },   
                    { dir: [ 0,  0, -1], p: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], n: [ 0,  0, -1], face: 'side' }    
                ];

                const pushFace = (verts, normal, blockId, faceName, light, targetIndices) => {
                    for (let v = 0; v < 4; v++) {
                        positions.push(verts[v][0], verts[v][1], verts[v][2]);
                        normals.push(normal[0], normal[1], normal[2]);
                        colors.push(light, light, light);
                    }

                    let uvData = UV_MAP[blockId] ? (UV_MAP[blockId][faceName] || UV_MAP[blockId].side) : [12, 1];
                    let tx = uvData[0], ty = uvData[1];
                    let u0 = (tx * TEXTURE_SIZE) / ATLAS_SIZE;
                    let v0 = 1.0 - ((ty + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                    let u1 = ((tx + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                    let v1 = 1.0 - (ty * TEXTURE_SIZE) / ATLAS_SIZE;
                    let eps = 0.001; u0 += eps; v0 += eps; u1 -= eps; v1 -= eps;
                    uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);

                    let i0 = vertexCount, i1 = vertexCount + 1, i2 = vertexCount + 2, i3 = vertexCount + 3;
                    targetIndices.push(i0, i1, i2, i0, i2, i3);
                    vertexCount += 4;
                };

                const addBox = (x0, y0, z0, x1, y1, z1, blockId, toTransparent = false) => {
                    const idx = toTransparent ? indicesTransp : indicesOpaque;
                    // +X
                    pushFace([[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[ 1,0,0],blockId,'side',0.75,idx);
                    // -X
                    pushFace([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],[-1,0,0],blockId,'side',0.75,idx);
                    // +Y
                    pushFace([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],[0, 1,0],blockId,'top',1.0,idx);
                    // -Y
                    pushFace([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[0,-1,0],blockId,'bottom',0.45,idx);
                    // +Z
                    pushFace([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[0,0, 1],blockId,'side',0.75,idx);
                    // -Z
                    pushFace([[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[0,0,-1],blockId,'side',0.75,idx);
                };

                for (let y = 0; y < CHUNK_HEIGHT; y++) {
                    for (let x = 0; x < CHUNK_SIZE; x++) {
                        for (let z = 0; z < CHUNK_SIZE; z++) {
                            let blockId = this.getBlock(x, y, z);
                            if (blockId === BLOCKS.AIR || blockId > 100) continue; 

                            let globalX = this.cx * CHUNK_SIZE + x;
                            let globalZ = this.cz * CHUNK_SIZE + z;

                            if (DOOR.isDoorBlock(blockId)) {
                                const lowerY = DOOR.lowerYForBlock(blockId, y);
                                const st = DOOR.getState(globalX, lowerY, globalZ);
                                const thicknessAxis = (() => {
                                    // fechado: espessura alinhada ao eixo do "facing"; aberto: gira 90°
                                    const facing = st.facing & 3;
                                    const isFacingZ = (facing === 0 || facing === 2);
                                    const closedAxis = isFacingZ ? 'z' : 'x';
                                    if (!st.open) return closedAxis;
                                    return closedAxis === 'z' ? 'x' : 'z';
                                })();

                                const t = DOOR.THICKNESS;
                                const cx = x + 0.5, cz = z + 0.5;
                                let x0 = x, x1 = x + 1, z0 = z, z1 = z + 1;
                                if (thicknessAxis === 'z') { z0 = cz - t / 2; z1 = cz + t / 2; }
                                else { x0 = cx - t / 2; x1 = cx + t / 2; }

                                addBox(x0, y, z0, x1, y + 1, z1, blockId, true);
                                continue;
                            }

                            if (blockId === BLOCKS.TORCH) {
                                addBox(x + 0.42, y, z + 0.42, x + 0.58, y + 0.65, z + 0.58, blockId, true);
                                addBox(x + 0.34, y + 0.56, z + 0.34, x + 0.66, y + 0.82, z + 0.66, blockId, true);
                                if (!useLod && Engine && Engine.scene) {
                                    const light = new THREE.PointLight(0xffb45a, 1.25, 9, 2.0);
                                    light.position.set(globalX + 0.5, y + 0.9, globalZ + 0.5);
                                    Engine.scene.add(light);
                                    this.torchLights.push(light);
                                }
                                continue;
                            }

                            if (blockId === BLOCKS.BED) {
                                addBox(x + 0.05, y, z + 0.1, x + 0.95, y + 0.18, z + 0.9, BLOCKS.PLANKS);
                                addBox(x + 0.05, y + 0.18, z + 0.1, x + 0.95, y + 0.44, z + 0.9, blockId);
                                addBox(x + 0.08, y + 0.44, z + 0.12, x + 0.42, y + 0.56, z + 0.88, BLOCKS.GLASS);
                                addBox(x + 0.12, y - 0.28, z + 0.16, x + 0.24, y, z + 0.28, BLOCKS.WOOD);
                                addBox(x + 0.76, y - 0.28, z + 0.72, x + 0.88, y, z + 0.84, BLOCKS.WOOD);
                                continue;
                            }

                            if (SLAB_BLOCKS.has(blockId)) {
                                addBox(x, y, z, x + 1, y + 0.5, z + 1, blockId, blockId === BLOCKS.GLASS_SLAB);
                                continue;
                            }

                            if (STAIR_BLOCKS.has(blockId)) {
                                addBox(x, y, z, x + 1, y + 0.5, z + 1, blockId, blockId === BLOCKS.GLASS_STAIRS);
                                addBox(x, y + 0.5, z + 0.5, x + 1, y + 1, z + 1, blockId, blockId === BLOCKS.GLASS_STAIRS);
                                continue;
                            }

                            for (let f = 0; f < faces.length; f++) {
                                let faceDef = faces[f];
                                let nx = x + faceDef.dir[0], ny = y + faceDef.dir[1], nz = z + faceDef.dir[2];
                                let neighborBlock = BLOCKS.AIR;
                                
                                if (nx >= 0 && nx < CHUNK_SIZE && ny >= 0 && ny < CHUNK_HEIGHT && nz >= 0 && nz < CHUNK_SIZE) {
                                    neighborBlock = this.getBlock(nx, ny, nz);
                                } else {
                                    neighborBlock = world.getBlock(globalX + faceDef.dir[0], ny, globalZ + faceDef.dir[2]);
                                }

                                let isNeighborTransparent = false;
                                if (
                                    neighborBlock === BLOCKS.AIR || isLeafBlock(neighborBlock) || neighborBlock === BLOCKS.GLASS ||
                                    neighborBlock === BLOCKS.FIRE || neighborBlock === BLOCKS.TORCH || neighborBlock === BLOCKS.BED ||
                                    neighborBlock === BLOCKS.WATER_STILL || neighborBlock === BLOCKS.WATER_FLOW ||
                                    neighborBlock === BLOCKS.WATER_WARM || DOOR.isDoorBlock(neighborBlock) || neighborBlock > 100
                                ) {
                                    isNeighborTransparent = true;
                                }

                                let shouldRender = false;
                                if (neighborBlock === BLOCKS.AIR || neighborBlock > 100) { shouldRender = true; } 
                                else if (blockId === BLOCKS.GLASS && neighborBlock === BLOCKS.GLASS) { shouldRender = false; } 
                                else if (isLeafBlock(blockId) && isLeafBlock(neighborBlock)) { shouldRender = false; }
                                else if (
                                    (blockId === BLOCKS.WATER_STILL || blockId === BLOCKS.WATER_FLOW || blockId === BLOCKS.WATER_WARM) &&
                                    (neighborBlock === BLOCKS.WATER_STILL || neighborBlock === BLOCKS.WATER_FLOW || neighborBlock === BLOCKS.WATER_WARM)
                                ) { shouldRender = false; }
                                else if (isNeighborTransparent) { shouldRender = true; }

                                if (shouldRender) {
                                    for (let v = 0; v < 4; v++) {
                                        positions.push(x + faceDef.p[v][0], y + faceDef.p[v][1], z + faceDef.p[v][2]);
                                        normals.push(...faceDef.n);
                                        let light = 1.0;
                                        if (faceDef.face === 'top') { light = 1.0; } 
                                        else if (faceDef.face === 'side') { light = 0.75; } 
                                        else if (faceDef.face === 'bottom') { light = 0.45; }
                                        colors.push(light, light, light);
                                    }

                                    const mapBlk = UV_MAP[blockId];
                                    let uvData = mapBlk ? (mapBlk[faceDef.face] || mapBlk.side) : [12, 1];
                                    let tx = uvData[0], ty = uvData[1];
                                    let u0 = (tx * TEXTURE_SIZE) / ATLAS_SIZE;
                                    let v0 = 1.0 - ((ty + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                                    let u1 = ((tx + 1) * TEXTURE_SIZE) / ATLAS_SIZE;
                                    let v1 = 1.0 - (ty * TEXTURE_SIZE) / ATLAS_SIZE;
                                    let eps = 0.001; u0 += eps; v0 += eps; u1 -= eps; v1 -= eps;

                                    uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);

                                    let i0 = vertexCount, i1 = vertexCount + 1, i2 = vertexCount + 2, i3 = vertexCount + 3;
                                    if (
                                        blockId === BLOCKS.WATER_STILL || blockId === BLOCKS.WATER_FLOW || blockId === BLOCKS.WATER_WARM
                                    ) { indicesWater.push(i0, i1, i2, i0, i2, i3); }
                                    else if (blockId === BLOCKS.FIRE) { indicesTransp.push(i0, i1, i2, i0, i2, i3); } 
                                    else if (isLeafBlock(blockId)) { indicesTransp.push(i0, i1, i2, i0, i2, i3); }
                                    else if (blockId === BLOCKS.GLASS) { indicesGlass.push(i0, i1, i2, i0, i2, i3); } 
                                    else { indicesOpaque.push(i0, i1, i2, i0, i2, i3); }
                                    vertexCount += 4;
                                }
                            }
                        }
                    }
                }

                const geometry = new THREE.BufferGeometry();
                geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
                geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
                geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
                geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
                
                const allIndices = indicesOpaque.concat(indicesTransp).concat(indicesGlass).concat(indicesWater);
                geometry.setIndex(allIndices);
                
                geometry.addGroup(0, indicesOpaque.length, 0); 
                geometry.addGroup(indicesOpaque.length, indicesTransp.length, 1); 
                geometry.addGroup(indicesOpaque.length + indicesTransp.length, indicesGlass.length, 2); 
                geometry.addGroup(indicesOpaque.length + indicesTransp.length + indicesGlass.length, indicesWater.length, 3); 

                if (this.mesh) { Engine.scene.remove(this.mesh); this.mesh.geometry.dispose(); }

                if (allIndices.length > 0) {
                    this.mesh = new THREE.Mesh(geometry, useLod ? chunkMaterialsLod : chunkMaterials);
                    this.mesh.position.set(this.cx * CHUNK_SIZE, 0, this.cz * CHUNK_SIZE);
                    this.mesh.castShadow = !useLod;
                    this.mesh.receiveShadow = true;
                    Engine.scene.add(this.mesh);
                }
                this.isDirty = false;
                this.isLod = useLod;
            }

            unloadMesh() {
                this.clearTorchLights();
                if (!this.mesh) return;
                Engine.scene.remove(this.mesh);
                this.mesh.geometry.dispose();
                this.mesh = null;
            }

            clearTorchLights() {
                if (!this.torchLights) this.torchLights = [];
                for (const light of this.torchLights) {
                    if (Engine && Engine.scene) Engine.scene.remove(light);
                    if (light.dispose) light.dispose();
                }
                this.torchLights.length = 0;
            }

            dispose() {
                this.unloadMesh();
            }
        }

        class WorldManager {
            constructor() { 
                this.chunks = new Map(); 
                this.pendingBlocks = new Map(); 
                this.generatedVillageMobs = new Set();
                this.generatedPillagerOutposts = new Set();
                this.generatedPillagerMansions = new Set();
            }
            getChunkKey(cx, cz) { return `${cx},${cz}`; }
            getChunk(cx, cz) { return this.chunks.get(this.getChunkKey(cx, cz)); }
            
            getBlock(x, y, z) {
                if (y < 0 || y >= CHUNK_HEIGHT) return BLOCKS.AIR;
                const key = `${Math.floor(x)},${Math.floor(y)},${Math.floor(z)}`;
                if (gameState.modifiedBlocks[key] !== undefined) return gameState.modifiedBlocks[key];

                let cx = Math.floor(x / CHUNK_SIZE), cz = Math.floor(z / CHUNK_SIZE);
                let chunk = this.getChunk(cx, cz);
                if (!chunk) return BLOCKS.AIR; 
                let lx = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                let lz = ((z % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                return chunk.getBlock(lx, y, lz);
            }

            setBlock(x, y, z, id, saveToStorage = true) {
                if (y < 0 || y >= CHUNK_HEIGHT) return;
                x = Math.floor(x); y = Math.floor(y); z = Math.floor(z);
                let cx = Math.floor(x / CHUNK_SIZE), cz = Math.floor(z / CHUNK_SIZE);
                let chunk = this.getChunk(cx, cz);
                
                if (saveToStorage) gameState.modifiedBlocks[`${x},${y},${z}`] = id;

                if (chunk) {
                    let lx = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                    let lz = ((z % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                    chunk.setBlock(lx, y, lz, id);
                    chunk.buildMesh(this, chunk.isLod); 
                    
                    if (lx === 0 && this.getChunk(cx - 1, cz)) this.getChunk(cx - 1, cz).buildMesh(this, this.getChunk(cx - 1, cz).isLod); 
                    if (lx === CHUNK_SIZE - 1 && this.getChunk(cx + 1, cz)) this.getChunk(cx + 1, cz).buildMesh(this, this.getChunk(cx + 1, cz).isLod); 
                    if (lz === 0 && this.getChunk(cx, cz - 1)) this.getChunk(cx, cz - 1).buildMesh(this, this.getChunk(cx, cz - 1).isLod); 
                    if (lz === CHUNK_SIZE - 1 && this.getChunk(cx, cz + 1)) this.getChunk(cx, cz + 1).buildMesh(this, this.getChunk(cx, cz + 1).isLod); 
                }
            }

            setBlockGen(gx, gy, gz, id, onlyIfAir = false) {
                if (gy < 0 || gy >= CHUNK_HEIGHT) return;
                let cx = Math.floor(gx / CHUNK_SIZE);
                let cz = Math.floor(gz / CHUNK_SIZE);
                let chunk = this.getChunk(cx, cz);
                let lx = ((gx % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
                let lz = ((gz % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;

                if (chunk) {
                    if (onlyIfAir && chunk.getBlock(lx, gy, lz) !== BLOCKS.AIR) return;
                    chunk.setBlock(lx, gy, lz, id);
                    chunk.isDirty = true;
                } else {
                    let key = `${cx},${cz}`;
                    if (!this.pendingBlocks.has(key)) this.pendingBlocks.set(key, []);
                    this.pendingBlocks.get(key).push({ lx, y: gy, lz, id, onlyIfAir });
                }
            }

            update(playerPos, simplex, forwardDir) {
                let p_cx = Math.floor(playerPos.x / CHUNK_SIZE);
                let p_cz = Math.floor(playerPos.z / CHUNK_SIZE);
                let chunksInView = new Set();
                const coneThreshold = Math.cos(THREE.MathUtils.degToRad(FRUSTUM_CONE_HALF_ANGLE_DEG));

                for (let x = -RENDER_DISTANCE; x <= RENDER_DISTANCE; x++) {
                    for (let z = -RENDER_DISTANCE; z <= RENDER_DISTANCE; z++) {
                        const distSq = x * x + z * z;
                        if (distSq > RENDER_DISTANCE * RENDER_DISTANCE) continue;

                        let insideFrustum = false;
                        if (distSq <= FRUSTUM_ALWAYS_VISIBLE_NEAR_CHUNKS * FRUSTUM_ALWAYS_VISIBLE_NEAR_CHUNKS) {
                            insideFrustum = true;
                        } else {
                            const len = Math.sqrt(distSq);
                            const dirX = x / len;
                            const dirZ = z / len;
                            const dot = dirX * forwardDir.x + dirZ * forwardDir.z;
                            insideFrustum = dot >= coneThreshold;
                        }
                        if (!insideFrustum) continue;

                        let cx = p_cx + x, cz = p_cz + z;
                        let key = this.getChunkKey(cx, cz);
                        chunksInView.add(key);

                        if (!this.chunks.has(key)) {
                            let newChunk = new Chunk(cx, cz);
                            newChunk.generateTerrain(this, simplex);
                            this.chunks.set(key, newChunk);
                        }
                    }
                }

                for (let [key, chunk] of this.chunks.entries()) {
                    if (!chunksInView.has(key)) {
                        chunk.unloadMesh();
                        continue;
                    }

                    const dx = chunk.cx - p_cx;
                    const dz = chunk.cz - p_cz;
                    const chunkDist = Math.sqrt(dx * dx + dz * dz);
                    const shouldUseLod = chunkDist >= LOD_START_DISTANCE;
                    if (!chunk.mesh || chunk.isDirty || chunk.isLod !== shouldUseLod) {
                        chunk.buildMesh(this, shouldUseLod);
                    }
                }
                document.getElementById('chunkCount').innerText = this.chunks.size;
            }

            clearAll() {
                for (let [key, chunk] of this.chunks.entries()) { chunk.dispose(); }
                this.chunks.clear();
                this.pendingBlocks.clear();
                this.generatedVillageMobs.clear();
                this.generatedPillagerOutposts.clear();
                this.generatedPillagerMansions.clear();
            }
        }

        /**
         * ============================================================================
         * 9. SISTEMA DE CRESCIMENTO DE GRAMA (DINÂMICA ORGÂNICA DO MUNDO)
         * ============================================================================
         */
        const GrassGrowthSystem = {
            tasks: [], 
            
            /**
             * Checa se um bloco de terra está exposto ao ar livre por cima.
             * Adiciona na fila de processamento após 30.000 ms.
             */
            checkExposure(x, y, z) {
                if (y < 0 || y >= CHUNK_HEIGHT) return;
                
                if (Engine.world.getBlock(x, y, z) === BLOCKS.DIRT) {
                    if (Engine.world.getBlock(x, y + 1, z) === BLOCKS.AIR) {
                        let exists = this.tasks.some(t => t.x === x && t.y === y && t.z === z);
                        if (!exists) {
                            this.tasks.push({ x, y, z, time: Date.now() + 30000 });
                        }
                    }
                }
            },
            
            update() {
                let now = Date.now();
                for (let i = this.tasks.length - 1; i >= 0; i--) {
                    let task = this.tasks[i];
                    if (now >= task.time) {
                        // Verifica se no momento da maturação ele ainda tem ar em cima e continua sendo terra
                        if (Engine.world.getBlock(task.x, task.y, task.z) === BLOCKS.DIRT &&
                            Engine.world.getBlock(task.x, task.y + 1, task.z) === BLOCKS.AIR) {
                            Engine.world.setBlock(task.x, task.y, task.z, BLOCKS.GRASS, true);
                        }
                        this.tasks.splice(i, 1);
                    }
                }
            }
        };

        const FireSystem = {
            fires: new Map(),
            blockBurnTime: 5.0,
            idleFireTime: 3.0,

            key(x, y, z) { return `${x},${y},${z}`; },
            isFlammable(id) {
                return isWoodBlock(id) || id === BLOCKS.PLANKS || isLeafBlock(id);
            },

            ignite(x, y, z, source = 'fire') {
                if (!Engine.world) return;
                const id = Engine.world.getBlock(x, y, z);
                const below = Engine.world.getBlock(x, y - 1, z);
                if (id !== BLOCKS.AIR && id !== BLOCKS.FIRE) return;
                if (below === BLOCKS.AIR || below === BLOCKS.WATER_STILL || below === BLOCKS.WATER_FLOW || below === BLOCKS.WATER_WARM) return;
                const k = this.key(x, y, z);
                Engine.world.setBlock(x, y, z, BLOCKS.FIRE, true);
                if (!this.fires.has(k)) {
                    this.fires.set(k, {
                        x, y, z,
                        source,
                        life: 0,
                        burn: 0
                    });
                }
            },

            igniteNearby(center, radius = 2) {
                for (let x = -radius; x <= radius; x++) {
                    for (let y = -1; y <= 2; y++) {
                        for (let z = -radius; z <= radius; z++) {
                            if (x * x + y * y + z * z > radius * radius) continue;
                            const fx = center.x + x, fy = center.y + y, fz = center.z + z;
                            if (Engine.world.getBlock(fx, fy, fz) === BLOCKS.AIR) {
                                this.ignite(fx, fy, fz, 'explosion');
                            }
                        }
                    }
                }
            },

            update(dt) {
                if (!Engine.world || this.fires.size === 0) return;
                for (const [k, f] of this.fires.entries()) {
                    const id = Engine.world.getBlock(f.x, f.y, f.z);
                    if (id !== BLOCKS.FIRE) {
                        this.fires.delete(k);
                        continue;
                    }

                    const belowId = Engine.world.getBlock(f.x, f.y - 1, f.z);
                    const flammable = this.isFlammable(belowId);
                    f.life += dt;
                    f.burn += dt;
                    Engine.particles.spawnDenseFireSmoke(f.x, f.y, f.z);
                    if (flammable && f.burn >= this.blockBurnTime) {
                        Engine.world.setBlock(f.x, f.y - 1, f.z, BLOCKS.AIR, true);
                        Engine.particles.spawn(f.x, f.y - 1, f.z, belowId);
                        Engine.world.setBlock(f.x, f.y, f.z, BLOCKS.AIR, true);
                        this.fires.delete(k);
                        continue;
                    }
                    if (!flammable && f.life >= this.idleFireTime) {
                        Engine.world.setBlock(f.x, f.y, f.z, BLOCKS.AIR, true);
                        this.fires.delete(k);
                    }
                }
            }
        };

        const CombatSystem = {
            lastAttack: 0,
            currentRenderedId: -1,
            handGroup: null,

            init() {
                this.setupHandModel();
            },

            getCurrentWeapon() {
                const currentItem = gameState.inventory[currentSlot];
                if (!currentItem || currentItem.id === BLOCKS.AIR || currentItem.count <= 0) return { dmg: 1, cd: 0.5 };
                return WEAPONS_STATS[currentItem.id] || { dmg: 1, cd: 0.5 };
            },

            attackMob(mob) {
                const now = performance.now() / 1000;
                const weapon = this.getCurrentWeapon();
                if (now - this.lastAttack < weapon.cd) return false;

                this.lastAttack = now;
                this.playSwingAnimation();
                mob.takeHit(Engine.yawObj.position, weapon.dmg);

                if (weapon.aoe && Engine.mobs) {
                    for (const other of Engine.mobs.mobs) {
                        if (other !== mob && other.alive && other.pos.distanceTo(mob.pos) < 3.0) {
                            other.takeHit(Engine.yawObj.position, Math.max(1, Math.floor(weapon.dmg * 0.5)));
                        }
                    }
                }

                if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && weapon.dur) {
                    const item = gameState.inventory[currentSlot];
                    item.durability = typeof item.durability === 'number' ? item.durability - 1 : weapon.dur - 1;
                    if (item.durability <= 0) {
                        gameState.inventory[currentSlot] = { id: BLOCKS.AIR, count: 0 };
                        UI.renderInventory();
                    }
                }

                return true;
            },

            updateUI() {
                const bg = document.getElementById('cooldown-bg');
                const fill = document.getElementById('cooldown-fill');
                if (!bg || !fill) return;

                const weapon = this.getCurrentWeapon();
                const elapsed = performance.now() / 1000 - this.lastAttack;
                if (elapsed < weapon.cd) {
                    const progress = clamp01(elapsed / weapon.cd) * 100;
                    bg.style.display = 'block';
                    fill.style.width = `${progress}%`;
                    fill.style.backgroundColor = progress > 90 ? 'white' : 'red';
                } else {
                    bg.style.display = 'none';
                }
            },

            setupHandModel() {
                if (!Engine || !Engine.pitchObj || this.handGroup) return;
                this.handGroup = new THREE.Group();
                this.handGroup.position.set(0.62, -0.48, -1.05);
                this.handGroup.rotation.set(0, -0.18, 0.12);
                Engine.pitchObj.add(this.handGroup);
            },

            updateHandItem() {
                if (!this.handGroup) return;
                const currentItem = gameState.inventory[currentSlot];
                const id = currentItem && currentItem.count > 0 ? currentItem.id : BLOCKS.AIR;
                if (id === this.currentRenderedId) return;

                this.currentRenderedId = id;
                while (this.handGroup.children.length > 0) {
                    const child = this.handGroup.children.pop();
                    if (child.material) child.material.dispose();
                    if (child.geometry) child.geometry.dispose();
                }

                if (id === BLOCKS.AIR) return;
                const weapon = WEAPONS_STATS[id];
                if (weapon && UV_MAP[id]) {
                    const uv = UV_MAP[id].side;
                    const mat = new THREE.SpriteMaterial({ map: this.textureFromAtlas(uv[0], uv[1]), transparent: true });
                    const sprite = new THREE.Sprite(mat);
                    sprite.scale.set(0.85, 0.85, 1);
                    this.handGroup.add(sprite);
                    return;
                }

                if (id < 100) {
                    const geo = new THREE.BoxGeometry(0.34, 0.34, 0.34);
                    const mat = new THREE.MeshLambertMaterial({ color: getParticleColorForBlock(id) });
                    const mesh = new THREE.Mesh(geo, mat);
                    mesh.rotation.set(0.4, 0.75, 0.2);
                    this.handGroup.add(mesh);
                } else if (UV_MAP[id]) {
                    const uv = UV_MAP[id].side;
                    const mat = new THREE.SpriteMaterial({ map: this.textureFromAtlas(uv[0], uv[1]), transparent: true });
                    const sprite = new THREE.Sprite(mat);
                    sprite.scale.set(0.65, 0.65, 1);
                    this.handGroup.add(sprite);
                }
            },

            textureFromAtlas(u, v) {
                const canvas = document.createElement('canvas');
                canvas.width = 16;
                canvas.height = 16;
                const c = canvas.getContext('2d');
                c.imageSmoothingEnabled = false;
                c.drawImage(textureCanvas, u * 16, v * 16, 16, 16, 0, 0, 16, 16);
                const tex = new THREE.CanvasTexture(canvas);
                tex.magFilter = THREE.NearestFilter;
                tex.minFilter = THREE.NearestFilter;
                return tex;
            },

            playSwingAnimation() {
                if (!this.handGroup) return;
                this.handGroup.rotation.x = -Math.PI / 4;
                setTimeout(() => {
                    if (this.handGroup) this.handGroup.rotation.x = 0;
                }, 150);
            }
        };

        /**
         * ============================================================================
         * 10. ENGINE DE FÍSICA E INPUT
         * ============================================================================
         */
        const Engine = {
            scene: null, camera: null, renderer: null, world: null, dayNight: null,
            particles: null, drops: null, clock: null, simplex: null, 

            playerState: { 
                velocity: new THREE.Vector3(0, 0, 0), 
                onGround: false, 
                isCrouching: false, 
                isFlying: false, 
                lastJumpTime: 0,
                falling: false,
                fallStartY: 0,
                burningTime: 0,
                fireDamageTick: 0,
                wasInWater: false,
                waterSplashTimer: 0,
                sleeping: false,
                sleepTimer: 0,
                sleepZTimer: 0,
                sleepBed: null
            },
            playerDimensions: { width: 0.6, height: 1.98, crouchHeight: 1.5, depth: 0.6 },
            keys: { w: false, a: false, s: false, d: false, space: false, shift: false, q: false },
            mouseState: { left: false, right: false },
            yawObj: new THREE.Object3D(),
            pitchObj: new THREE.Object3D(),
            
            GRAVITY: 25.0, JUMP_FORCE: 9.0, SPEED: 4.8, FLY_SPEED: 12.0, ACTION_DELAY: 250, lastActionTime: 0,
            eatHoldTimer: 0,
            healthRegenTimer: 0,
            localPlayerShadow: null,

            init() {
                this.scene = new THREE.Scene();
                this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2500);
                
                this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
                this.renderer.setSize(window.innerWidth, window.innerHeight);
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                this.renderer.shadowMap.enabled = true;
                this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                document.body.appendChild(this.renderer.domElement);
                this.renderer.domElement.id = 'gameCanvas';

                this.world = new WorldManager();
                this.particles = new ParticleManager();
                this.drops = new ItemDropManager();
                this.mobs = new MobManager();
                this.dayNight = new DayNightManager(this.scene);
                this.clock = new THREE.Clock();

                this.yawObj.position.set(0, CHUNK_HEIGHT, 0); 
                this.yawObj.add(this.pitchObj);
                this.pitchObj.add(this.camera);
                this.scene.add(this.yawObj);
                this.ensureLocalPlayerShadow();
                CombatSystem.init();

                this.setupInputs();
                this.updateRenderDistance();

                window.addEventListener('resize', () => {
                    this.camera.aspect = window.innerWidth / window.innerHeight;
                    this.camera.updateProjectionMatrix();
                    this.renderer.setSize(window.innerWidth, window.innerHeight);
                });

                this.animate();
            },

            ensureLocalPlayerShadow() {
                if (this.localPlayerShadow || !this.scene) return;
                const canvas = document.createElement('canvas');
                canvas.width = 64;
                canvas.height = 64;
                const ctx = canvas.getContext('2d');
                const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
                grad.addColorStop(0, 'rgba(0,0,0,0.42)');
                grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, 64, 64);
                const tex = new THREE.CanvasTexture(canvas);
                const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
                this.localPlayerShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), mat);
                this.localPlayerShadow.rotation.x = -Math.PI / 2;
                this.localPlayerShadow.renderOrder = 8;
                this.scene.add(this.localPlayerShadow);
            },

            updateLocalPlayerShadow() {
                if (!this.localPlayerShadow || !this.world || !this.yawObj) return;
                const px = Math.floor(this.yawObj.position.x);
                const pz = Math.floor(this.yawObj.position.z);
                let groundY = null;
                for (let y = Math.floor(this.yawObj.position.y); y >= 0; y--) {
                    const b = this.world.getBlock(px, y - 1, pz);
                    if (b !== BLOCKS.AIR && b < 100 && !DOOR.isDoorBlock(b) && b !== BLOCKS.WATER_STILL && b !== BLOCKS.WATER_FLOW && b !== BLOCKS.WATER_WARM) {
                        groundY = y;
                        break;
                    }
                }
                if (groundY === null || this.playerState.isFlying) {
                    this.localPlayerShadow.visible = false;
                    return;
                }
                const height = this.yawObj.position.y - groundY;
                const opacity = clamp(0.38 - height * 0.08, 0.05, 0.38);
                this.localPlayerShadow.visible = height < 4.2;
                this.localPlayerShadow.position.set(this.yawObj.position.x, groundY + 0.035, this.yawObj.position.z);
                this.localPlayerShadow.material.opacity = opacity;
                const s = clamp(1.0 + height * 0.22, 0.8, 1.8);
                this.localPlayerShadow.scale.set(s, s, 1);
            },

            updateRenderDistance() {
                RENDER_DISTANCE = Math.min(MAX_RENDER_DISTANCE, parseInt(document.getElementById('cfg-render-dist').value) || 12);
                document.getElementById('cfg-render-dist').value = RENDER_DISTANCE;
                this.scene.fog = new THREE.Fog(0x87CEEB, Math.max(0, (RENDER_DISTANCE - 1.5) * CHUNK_SIZE), RENDER_DISTANCE * CHUNK_SIZE);
            },

            loadWorldData(data) {
                if (typeof NetworkManager !== 'undefined') NetworkManager.disconnect();
                this.world.clearAll();
                FireSystem.fires.clear();
                gameState.modifiedBlocks = data.modifiedBlocks || {};
                gameState.blockStates = data.blockStates || {};
                gameState.seed = data.seed || Math.floor(Math.random() * 1000000);
                
                if (data.inventory && Array.isArray(data.inventory) && data.inventory.length >= 46) {
                    gameState.inventory = normalizeInventory(data.inventory);
                } else {
                    gameState.inventory = getDefaultInventory();
                }
                ensureCreativeSpawnEggs();
                ensureAdvancedCreativeItems();
                
                // Reseta Status em carregamento
                gameState.player.health = 20;
                gameState.player.hunger = 20;
                gameState.player.hungerExhaustion = 0;
                gameState.player.isDead = false;

                UI.renderInventory();
                UI.renderStatusBars();
                
                this.simplex = new SeededSimplexNoise(gameState.seed);
                document.getElementById('worldSeed').innerText = gameState.seed;
                
                if (data.playerPos) {
                    this.yawObj.position.copy(data.playerPos);
                    const camDir = new THREE.Vector3();
                    this.camera.getWorldDirection(camDir);
                    camDir.y = 0;
                    if (camDir.lengthSq() < 1e-6) camDir.set(0, 0, -1);
                    camDir.normalize();
                    this.world.update(this.yawObj.position, this.simplex, camDir);
                } else {
                    let spawnX = 8, spawnZ = 8;
                    this.world.update(new THREE.Vector3(spawnX, CHUNK_HEIGHT, spawnZ), this.simplex, new THREE.Vector3(0, 0, -1));
                    
                    let safeY = CHUNK_HEIGHT;
                    for (let y = CHUNK_HEIGHT - 1; y >= 0; y--) {
                        let block = this.world.getBlock(spawnX, y, spawnZ);
                        if (block !== BLOCKS.AIR && !isLeafBlock(block) && !isWoodBlock(block) && block < 100) {
                            safeY = y + 1; break;
                        }
                    }
                    this.yawObj.position.set(spawnX, safeY, spawnZ);
                }

                this.playerState.velocity.set(0, 0, 0);
                this.playerState.isFlying = (data.mode === GAME_MODES.CREATIVE);
                this.playerState.burningTime = 0;
                this.playerState.fireDamageTick = 0;
                this.ensureLocalPlayerShadow();

                // Spawna mobs por mundo carregado
                if (this.mobs) {
                    this.mobs.clear();
                    this.mobs.spawnInitial(this.yawObj.position);
                }
            },

            setupInputs() {
                document.addEventListener('contextmenu', (e) => {
                    if (gameState.inGame) e.preventDefault();
                });

                document.addEventListener('pointerlockchange', () => {
                    if (typeof MobileUI !== 'undefined' && MobileUI.isMobile) return;
                    if (document.pointerLockElement !== document.body && gameState.inGame && !gameState.isPaused && !gameState.isInventoryOpen && !gameState.player.isDead) {
                        UI.pauseGame();
                    }
                });

                document.addEventListener('mousemove', (e) => {
                    if (typeof Chat !== 'undefined' && Chat.isOpen) return;
                    if (document.pointerLockElement !== document.body) return;
                    if (gameState.isPaused || !gameState.inGame || gameState.isInventoryOpen || gameState.player.isDead) return;
                    let sensBase = document.getElementById('cfg-sensibility').value;
                    const sensitivity = sensBase * 0.0004;

                    this.yawObj.rotation.y -= (e.movementX || 0) * sensitivity;
                    this.pitchObj.rotation.x -= (e.movementY || 0) * sensitivity;
                    this.pitchObj.rotation.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, this.pitchObj.rotation.x));
                });

                document.addEventListener('keydown', (e) => {
                    if (typeof Chat !== 'undefined' && Chat.isOpen) return;
                    if (gameState.isPaused || gameState.player.isDead) return;

                    if (e.code === 'KeyT' && gameState.inGame && !gameState.isInventoryOpen) {
                        Chat.open();
                        return;
                    }
                    
                    if (e.code === 'KeyE') {
                        if (gameState.inGame) UI.toggleInventory();
                        return;
                    }

                    if (e.code === 'KeyQ') {
                        if (gameState.inGame && !gameState.isInventoryOpen) {
                            let slotItem = gameState.inventory[currentSlot];
                            if (slotItem.id !== BLOCKS.AIR && slotItem.count > 0) {
                                slotItem.count--;
                                
                                let rayPos = new THREE.Vector3();
                                let rayDir = new THREE.Vector3();
                                this.camera.getWorldPosition(rayPos);
                                this.camera.getWorldDirection(rayDir);
                                
                                let spawnPos = rayPos.clone().add(rayDir.clone().multiplyScalar(0.5));
                                this.drops.spawn(spawnPos.x, spawnPos.y - 0.2, spawnPos.z, slotItem.id, rayDir);

                                if (slotItem.count <= 0) {
                                    slotItem.id = BLOCKS.AIR;
                                    slotItem.count = 0;
                                }
                                UI.renderInventory();
                            }
                        }
                        return;
                    }

                    if (gameState.isInventoryOpen) return;

                    if (e.code === 'KeyW') this.keys.w = true; 
                    else if (e.code === 'KeyA') this.keys.a = true; 
                    else if (e.code === 'KeyS') this.keys.s = true; 
                    else if (e.code === 'KeyD') this.keys.d = true; 
                    else if (e.code === 'ShiftLeft') this.keys.shift = true; 
                    else if (e.code === 'Space') {
                        this.keys.space = true; 
                        if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE) {
                            let now = performance.now();
                            if (now - this.playerState.lastJumpTime < 300) {
                                this.playerState.isFlying = !this.playerState.isFlying;
                                this.playerState.velocity.set(0,0,0); 
                            }
                            this.playerState.lastJumpTime = now;
                        }
                    }
                    if (e.key >= '1' && e.key <= '9') {
                        currentSlot = parseInt(e.key) - 1;
                        UI.renderInventory();
                    }
                });

                document.addEventListener('keyup', (e) => {
                    if (typeof Chat !== 'undefined' && Chat.isOpen) return;
                    if (e.code === 'KeyW') this.keys.w = false; 
                    else if (e.code === 'KeyA') this.keys.a = false; 
                    else if (e.code === 'KeyS') this.keys.s = false; 
                    else if (e.code === 'KeyD') this.keys.d = false; 
                    else if (e.code === 'Space') this.keys.space = false; 
                    else if (e.code === 'ShiftLeft') this.keys.shift = false; 
                });

                document.addEventListener('mousedown', (e) => {
                    if (gameState.isPaused || !gameState.inGame || gameState.isInventoryOpen || gameState.player.isDead) return;
                    if (e.button === 0) this.mouseState.left = true;
                    else if (e.button === 2) this.mouseState.right = true;
                });

                document.addEventListener('mouseup', (e) => {
                    if (e.button === 0) this.mouseState.left = false;
                    else if (e.button === 2) this.mouseState.right = false;
                });

                document.addEventListener('wheel', (e) => {
                    if (gameState.isPaused || !gameState.inGame || gameState.isInventoryOpen || gameState.player.isDead) return;
                    if (e.deltaY > 0) currentSlot = (currentSlot + 1) % 9;
                    else currentSlot = (currentSlot - 1 + 9) % 9;
                    UI.renderInventory();
                });

                document.addEventListener('keydown', e => {
                    if (e.code === 'Escape' && gameState.inGame && !gameState.isPaused && !gameState.player.isDead) {
                        if (typeof Chat !== 'undefined' && Chat.isOpen) Chat.close();
                        else if (gameState.isInventoryOpen) UI.toggleInventory();
                        else UI.pauseGame();
                    }
                });
            },

            checkCollision(position, velocity, dt) {
                let newPos = position.clone();
                let height = this.playerState.isCrouching ? this.playerDimensions.crouchHeight : this.playerDimensions.height;
                let halfW = this.playerDimensions.width / 2;

                const isColliding = (p) => {
                    let minX = Math.floor(p.x - halfW); let maxX = Math.floor(p.x + halfW);
                    let minY = Math.floor(p.y); let maxY = Math.floor(p.y + height);
                    let minZ = Math.floor(p.z - halfW); let maxZ = Math.floor(p.z + halfW);

                    for (let x = minX; x <= maxX; x++) {
                        for (let y = minY; y <= maxY; y++) {
                            for (let z = minZ; z <= maxZ; z++) {
                                let b = this.world.getBlock(x, y, z);
                                if (b !== BLOCKS.AIR && b < 100) {
                                    if (b === BLOCKS.FIRE || b === BLOCKS.TORCH || b === BLOCKS.WATER_STILL || b === BLOCKS.WATER_FLOW || b === BLOCKS.WATER_WARM) continue;
                                    if (DOOR.isDoorBlock(b)) {
                                        const ly = DOOR.lowerYForBlock(b, y);
                                        const st = DOOR.getState(x, ly, z);
                                        if (!st.open) return true;
                                    } else {
                                        return true;
                                    }
                                }
                            }
                        }
                    }
                    return false;
                };

                newPos.y += velocity.y * dt;
                if (isColliding(newPos)) {
                    // Cáculo Dinâmico de Dano de Queda Baseado no Vetor Vertical de Impacto
                    if (velocity.y < 0) {
                        this.playerState.onGround = true;
                        
                        let fallDist = this.playerState.fallStartY - position.y;
                        if (fallDist >= 4.0 && gameState.currentWorld.mode === GAME_MODES.SURVIVAL && this.playerState.falling) {
                            let damage = Math.floor(fallDist - 3); // Escala exata pedida nas regras
                            this.applyDamage(damage);
                        }
                        this.playerState.falling = false;
                    } 
                    velocity.y = 0; newPos.y = position.y; 
                } else {
                    this.playerState.onGround = false;
                }
                position.y = newPos.y;

                newPos.x += velocity.x * dt;
                if (isColliding(newPos)) { velocity.x = 0; newPos.x = position.x; }
                position.x = newPos.x;

                newPos.z += velocity.z * dt;
                if (isColliding(newPos)) { velocity.z = 0; newPos.z = position.z; }
                position.z = newPos.z;
            },

            /**
             * Método controlador de saúde principal da Engine
             */
            applyDamage(amount) {
                if (gameState.currentWorld.mode !== GAME_MODES.SURVIVAL || gameState.player.isDead) return;
                
                gameState.player.health -= amount;
                if (gameState.player.health < 0) gameState.player.health = 0;
                
                UI.flashDamage();
                this.particles.spawnBlood(this.yawObj.position);
                
                // Exaustão metabólica
                gameState.player.hungerExhaustion += 1.0;
                this.updateHunger();

                UI.renderStatusBars();

                if (gameState.player.health <= 0) {
                    this.die();
                }
            },

            updateHunger() {
                if (gameState.player.hungerExhaustion >= 4.0) {
                    gameState.player.hungerExhaustion -= 4.0;
                    if (gameState.player.hunger > 0) {
                        gameState.player.hunger -= 1;
                        UI.renderStatusBars();
                    }
                }
            },

            updateNaturalRegeneration(dt) {
                if (!gameState.currentWorld || gameState.currentWorld.mode !== GAME_MODES.SURVIVAL || gameState.player.isDead) return;
                if (gameState.player.health >= gameState.player.maxHealth) {
                    this.healthRegenTimer = 0;
                    return;
                }
                if (gameState.player.hunger < 16) {
                    this.healthRegenTimer = 0;
                    return;
                }
                this.healthRegenTimer += dt;
                if (this.healthRegenTimer >= 2.0) {
                    this.healthRegenTimer = 0;
                    gameState.player.health = Math.min(gameState.player.maxHealth, gameState.player.health + 1);
                    UI.renderStatusBars();
                }
            },

            updateFireEffects(dt) {
                if (!gameState.currentWorld) return;
                const px = Math.floor(this.yawObj.position.x);
                const py = Math.floor(this.yawObj.position.y);
                const pz = Math.floor(this.yawObj.position.z);
                const feet = this.world.getBlock(px, py, pz);
                const body = this.world.getBlock(px, py + 1, pz);
                const inWater = (
                    feet === BLOCKS.WATER_STILL || feet === BLOCKS.WATER_FLOW || feet === BLOCKS.WATER_WARM ||
                    body === BLOCKS.WATER_STILL || body === BLOCKS.WATER_FLOW || body === BLOCKS.WATER_WARM
                );
                const touchingFire = (feet === BLOCKS.FIRE || body === BLOCKS.FIRE);

                if (inWater) {
                    this.playerState.burningTime = 0;
                    this.playerState.fireDamageTick = 0;
                    return;
                }
                if (touchingFire && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                    this.playerState.burningTime = Math.max(this.playerState.burningTime, 5.0);
                }

                if (gameState.currentWorld.mode !== GAME_MODES.SURVIVAL) return;
                if (this.playerState.burningTime <= 0) return;

                this.playerState.burningTime -= dt;
                this.playerState.fireDamageTick += dt;
                if (this.playerState.fireDamageTick >= 1.0) {
                    this.playerState.fireDamageTick = 0;
                    const speed = Math.sqrt(this.playerState.velocity.x * this.playerState.velocity.x + this.playerState.velocity.z * this.playerState.velocity.z);
                    const dmg = (touchingFire && speed < 0.15) ? 2 : 1;
                    this.applyDamage(dmg);
                }
            },

            updateWaterVision(dt) {
                if (!gameState.currentWorld) return;
                const px = Math.floor(this.yawObj.position.x);
                const py = Math.floor(this.yawObj.position.y);
                const pz = Math.floor(this.yawObj.position.z);
                const head = this.world.getBlock(px, py + 1, pz);
                const body = this.world.getBlock(px, py, pz);
                const inWater = this.isWaterBlock(head) || this.isWaterBlock(body);
                const overlay = document.getElementById('water-vision-overlay');
                if (!overlay) return;

                if (inWater) {
                    this.playerState.waterSplashTimer = 0;
                } else if (this.playerState.wasInWater) {
                    this.playerState.waterSplashTimer = 3.0;
                } else if (this.playerState.waterSplashTimer > 0) {
                    this.playerState.waterSplashTimer = Math.max(0, this.playerState.waterSplashTimer - dt);
                }

                overlay.classList.toggle('in-water', inWater);
                overlay.classList.toggle('splash', !inWater && this.playerState.waterSplashTimer > 0);
                this.playerState.wasInWater = inWater;
            },

            isWaterBlock(id) {
                return id === BLOCKS.WATER_STILL || id === BLOCKS.WATER_FLOW || id === BLOCKS.WATER_WARM;
            },

            hasAdjacentWater(x, y, z) {
                const dirs = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
                return dirs.some(d => this.isWaterBlock(this.world.getBlock(x + d[0], y + d[1], z + d[2])));
            },

            findFirstWater(rayPos, rayDir, maxDist = 5.0) {
                for (let dist = 0; dist < maxDist; dist += 0.05) {
                    const p = rayPos.clone().add(rayDir.clone().multiplyScalar(dist));
                    const x = Math.floor(p.x), y = Math.floor(p.y), z = Math.floor(p.z);
                    const id = this.world.getBlock(x, y, z);
                    if (this.isWaterBlock(id)) return { pos: { x, y, z }, id };
                    if (id !== BLOCKS.AIR && id < 100) return null;
                }
                return null;
            },

            spreadWater(x, y, z, waterId = BLOCKS.WATER_STILL) {
                const queue = [{ x, y, z, depth: 0 }];
                const seen = new Set();
                while (queue.length) {
                    const n = queue.shift();
                    const key = `${n.x},${n.y},${n.z}`;
                    if (seen.has(key) || n.depth > 6) continue;
                    seen.add(key);
                    const existing = this.world.getBlock(n.x, n.y, n.z);
                    if (existing !== BLOCKS.AIR && !this.isWaterBlock(existing)) continue;
                    this.world.setBlock(n.x, n.y, n.z, n.depth === 0 ? waterId : BLOCKS.WATER_FLOW, true);
                    if (n.depth < 6) {
                        queue.push({ x: n.x + 1, y: n.y, z: n.z, depth: n.depth + 1 });
                        queue.push({ x: n.x - 1, y: n.y, z: n.z, depth: n.depth + 1 });
                        queue.push({ x: n.x, y: n.y, z: n.z + 1, depth: n.depth + 1 });
                        queue.push({ x: n.x, y: n.y, z: n.z - 1, depth: n.depth + 1 });
                        if (this.world.getBlock(n.x, n.y - 1, n.z) === BLOCKS.AIR) {
                            queue.push({ x: n.x, y: n.y - 1, z: n.z, depth: n.depth + 1 });
                        }
                    }
                }
            },

            tryConsumeHeldFood(dt) {
                if (!this.mouseState.right || gameState.isPaused || gameState.isInventoryOpen || gameState.player.isDead) {
                    this.eatHoldTimer = 0;
                    return;
                }
                const slotItem = gameState.inventory[currentSlot];
                if (!slotItem || (slotItem.id !== ITEMS.RAW_PORKCHOP && slotItem.id !== ITEMS.COOKED_PORKCHOP) || slotItem.count <= 0) {
                    this.eatHoldTimer = 0;
                    return;
                }

                this.eatHoldTimer += dt;
                if (this.eatHoldTimer < 3.0) return;
                this.eatHoldTimer = 0;

                if (gameState.player.hunger < gameState.player.maxHunger) {
                    gameState.player.hunger = Math.min(gameState.player.maxHunger, gameState.player.hunger + (slotItem.id === ITEMS.COOKED_PORKCHOP ? 8 : 6));
                    slotItem.count--;
                    if (slotItem.count <= 0) {
                        slotItem.id = BLOCKS.AIR;
                        slotItem.count = 0;
                    }
                    UI.renderInventory();
                    UI.renderStatusBars();
                }
            },

            startPlayerSleep(bedPos) {
                if (!this.dayNight || !this.dayNight.isNight()) return false;
                this.playerState.sleeping = true;
                this.playerState.sleepTimer = 5.0;
                this.playerState.sleepZTimer = 0;
                this.playerState.sleepBed = bedPos;
                this.playerState.velocity.set(0, 0, 0);
                this.yawObj.position.set(bedPos.x + 0.5, bedPos.y + 0.75, bedPos.z + 0.5);
                this.pitchObj.rotation.x = -0.55;
                return true;
            },

            updatePlayerSleep(dt) {
                if (!this.playerState.sleeping) return false;
                this.playerState.sleepTimer -= dt;
                this.playerState.sleepZTimer -= dt;
                if (this.playerState.sleepBed) {
                    const b = this.playerState.sleepBed;
                    this.yawObj.position.set(b.x + 0.5, b.y + 0.75, b.z + 0.5);
                }
                if (this.playerState.sleepZTimer <= 0) {
                    this.playerState.sleepZTimer = 1.0;
                    if (this.particles) this.particles.spawnSleepZ(this.yawObj.position.clone().add(new THREE.Vector3(0, 1.2, 0)));
                }
                if (this.playerState.sleepTimer <= 0) {
                    this.playerState.sleeping = false;
                    this.playerState.sleepBed = null;
                    if (this.dayNight) this.dayNight.skipToDay();
                    this.pitchObj.rotation.x = 0;
                    return false;
                }
                return true;
            },

            /**
             * Destituição de personagem. "Explode" o inventário, trava os controles
             * e chama a tela de menu fatal.
             */
            die() {
                gameState.player.isDead = true;
                document.exitPointerLock();
                
                // Limpeza compulsória do Inventário para o chão
                for (let i = 0; i < 46; i++) {
                    let item = gameState.inventory[i];
                    if (item.id !== BLOCKS.AIR && item.count > 0) {
                        for(let c = 0; c < item.count; c++) {
                            let randDir = new THREE.Vector3((Math.random()-0.5)*2, Math.random(), (Math.random()-0.5)*2).normalize();
                            this.drops.spawn(this.yawObj.position.x, this.yawObj.position.y, this.yawObj.position.z, item.id, randDir);
                        }
                        item.id = BLOCKS.AIR;
                        item.count = 0;
                    }
                }
                
                UI.renderInventory();
                
                // Remove a HUD padrão durante o Menu de Morto
                document.getElementById('hud-status-bars').classList.add('hud-hidden');
                document.getElementById('hotbar-container').classList.add('hud-hidden');
                document.getElementById('crosshair').classList.add('hud-hidden');
                if (typeof MobileUI !== 'undefined') MobileUI.hideHUD();
                
                UI.showScreen('screen-death');
            },

            /**
             * Revitalização de parâmetros e teletransporte à área de nascimento original.
             */
            respawn() {
                gameState.player.health = 20;
                gameState.player.hunger = 20;
                gameState.player.hungerExhaustion = 0;
                gameState.player.isDead = false;
                
                let spawnX = 8, spawnZ = 8;
                let safeY = CHUNK_HEIGHT;
                for (let y = CHUNK_HEIGHT - 1; y >= 0; y--) {
                    let block = this.world.getBlock(spawnX, y, spawnZ);
                    if (block !== BLOCKS.AIR && !isLeafBlock(block) && !isWoodBlock(block) && block < 100) {
                        safeY = y + 1; break;
                    }
                }
                
                this.yawObj.position.set(spawnX, safeY, spawnZ);
                this.playerState.velocity.set(0, 0, 0);
                this.playerState.burningTime = 0;
                this.playerState.fireDamageTick = 0;
                this.pitchObj.rotation.x = 0;
                
                document.getElementById('hud-status-bars').classList.remove('hud-hidden');
                document.getElementById('hotbar-container').classList.remove('hud-hidden');
                document.getElementById('crosshair').classList.remove('hud-hidden');
                
                UI.renderStatusBars();
                UI.resumeGame();
            },

            handleContinuousActions() {
                if (!this.mouseState.left && !this.mouseState.right) return;
                
                let now = performance.now();
                if (now - this.lastActionTime < this.ACTION_DELAY) return;

                let rayPos = new THREE.Vector3(); let rayDir = new THREE.Vector3();
                this.camera.getWorldPosition(rayPos); this.camera.getWorldDirection(rayDir);
                const heldItem = gameState.inventory[currentSlot];

                if (this.mouseState.right && heldItem && heldItem.id === ITEMS.BUCKET) {
                    const waterHit = this.findFirstWater(rayPos, rayDir);
                    if (waterHit) {
                        this.world.setBlock(waterHit.pos.x, waterHit.pos.y, waterHit.pos.z, BLOCKS.AIR, true);
                        heldItem.id = ITEMS.WATER_BUCKET;
                        heldItem.count = 1;
                        UI.renderInventory();
                        this.lastActionTime = now;
                        return;
                    }
                }

                // Ataque em mob pode acontecer mesmo sem "hit" em bloco
                if (this.mouseState.right && this.mobs) {
                    const slotItem = gameState.inventory[currentSlot];
                    const mobHit = this.mobs.rayHit(rayPos, rayDir, 5.0);
                    if (mobHit && mobHit.mob.type === 'allay' && slotItem && slotItem.id !== BLOCKS.AIR && slotItem.count > 0) {
                        mobHit.mob.receiveItem(slotItem.id);
                        if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                            slotItem.count--;
                            if (slotItem.count <= 0) { slotItem.id = BLOCKS.AIR; slotItem.count = 0; }
                            UI.renderInventory();
                        }
                        this.lastActionTime = now;
                        return;
                    }
                    if (
                        slotItem && slotItem.id === ITEMS.FLINT_STEEL &&
                        gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE
                    ) {
                        if (mobHit && mobHit.mob.type === 'creeper') {
                            mobHit.mob.primeFuseFromFlint();
                            this.lastActionTime = now;
                            return;
                        }
                    }
                }

                // Ataque em mob pode acontecer mesmo sem "hit" em bloco
                if (this.mouseState.left && this.mobs) {
                    const mobHit = this.mobs.rayHit(rayPos, rayDir, 5.0);
                    if (mobHit) {
                        const slotItem = gameState.inventory[currentSlot];
                        if (
                            slotItem && slotItem.id === ITEMS.FLINT_STEEL &&
                            gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE &&
                            mobHit.mob.type === 'creeper'
                        ) {
                            mobHit.mob.primeFuseFromFlint();
                        } else {
                            if (!CombatSystem.attackMob(mobHit.mob)) return;
                        }
                        this.lastActionTime = now;
                        return;
                    }
                }

                let step = 0.05; let maxDist = 5.0; 
                let previousPos = null; let hit = false;

                for (let dist = 0; dist < maxDist; dist += step) {
                    let currentPos = rayPos.clone().add(rayDir.clone().multiplyScalar(dist));
                    let blockX = Math.floor(currentPos.x), blockY = Math.floor(currentPos.y), blockZ = Math.floor(currentPos.z);
                    let blockId = this.world.getBlock(blockX, blockY, blockZ);

                    if (this.isWaterBlock(blockId)) {
                        previousPos = { x: blockX, y: blockY, z: blockZ };
                        continue;
                    }
                    if (blockId !== BLOCKS.AIR && blockId < 100) { 
                        hit = { pos: {x: blockX, y: blockY, z: blockZ}, adj: previousPos, id: blockId };
                        break;
                    }
                    previousPos = { x: blockX, y: blockY, z: blockZ };
                }

                if (hit) {
                    if (this.mouseState.left) {
                        if (hit.id !== BLOCKS.BEDROCK) {
                            if (hit.id === BLOCKS.FIRE) {
                                this.world.setBlock(hit.pos.x, hit.pos.y, hit.pos.z, BLOCKS.AIR, true);
                                FireSystem.fires.delete(FireSystem.key(hit.pos.x, hit.pos.y, hit.pos.z));
                                this.lastActionTime = now;
                                return;
                            }
                            if (DOOR.isDoorBlock(hit.id)) {
                                const ly = DOOR.lowerYForBlock(hit.id, hit.pos.y);
                                // remove as 2-blocos
                                this.world.setBlock(hit.pos.x, ly, hit.pos.z, BLOCKS.AIR);
                                this.world.setBlock(hit.pos.x, ly + 1, hit.pos.z, BLOCKS.AIR);
                                DOOR.deleteState(hit.pos.x, ly, hit.pos.z);
                                this.particles.spawn(hit.pos.x, ly, hit.pos.z, BLOCKS.PLANKS);
                                this.drops.spawn(hit.pos.x, ly, hit.pos.z, BLOCKS.OAK_DOOR_LOWER);
                                this.lastActionTime = now;
                                return;
                            }
                            
                            // Definição Biológica Especial para Drops
                            let dropId = hit.id;
                            let shouldDrop = true;

                            if (
                                hit.id === BLOCKS.GLASS || isLeafBlock(hit.id) ||
                                hit.id === BLOCKS.FIRE || hit.id === BLOCKS.WATER_STILL ||
                                hit.id === BLOCKS.WATER_FLOW || hit.id === BLOCKS.WATER_WARM
                            ) {
                                shouldDrop = false; // Não renderiza nada para cacos ou folhagens sensíveis
                            } else if (hit.id === BLOCKS.GRASS) {
                                dropId = BLOCKS.DIRT; // A relva se destrói com o rompimento manual
                            }
                            if (ORE_DROP_MAP[hit.id]) dropId = ORE_DROP_MAP[hit.id];

                            CombatSystem.playSwingAnimation();
                            const refillWater = this.hasAdjacentWater(hit.pos.x, hit.pos.y, hit.pos.z);
                            this.world.setBlock(hit.pos.x, hit.pos.y, hit.pos.z, refillWater ? BLOCKS.WATER_STILL : BLOCKS.AIR);
                            this.particles.spawn(hit.pos.x, hit.pos.y, hit.pos.z, hit.id);
                            
                            if (shouldDrop) {
                                this.drops.spawn(hit.pos.x, hit.pos.y, hit.pos.z, dropId);
                            }

                            // Dispara sistema de avaliação para blocos subjacentes
                            GrassGrowthSystem.checkExposure(hit.pos.x, hit.pos.y - 1, hit.pos.z);
                            
                            this.lastActionTime = now;
                        }
                    } else if (this.mouseState.right) {
                        if (hit.id === BLOCKS.BED) {
                            this.startPlayerSleep(hit.pos);
                            this.lastActionTime = now;
                            return;
                        }
                        if (hit.id === BLOCKS.CRAFTING_TABLE) {
                            UI.openWorkstation('crafting_table');
                            this.lastActionTime = now;
                            return;
                        }
                        if (hit.id === BLOCKS.FURNACE) {
                            UI.openWorkstation('furnace');
                            this.lastActionTime = now;
                            return;
                        }
                        if (DOOR.isDoorBlock(hit.id)) {
                            const ly = DOOR.lowerYForBlock(hit.id, hit.pos.y);
                            const st = DOOR.getState(hit.pos.x, ly, hit.pos.z);
                            DOOR.setState(hit.pos.x, ly, hit.pos.z, { ...st, open: !st.open });
                            // Força rebuild do chunk (sem alterar o ID)
                            this.world.setBlock(hit.pos.x, ly, hit.pos.z, this.world.getBlock(hit.pos.x, ly, hit.pos.z));
                            this.world.setBlock(hit.pos.x, ly + 1, hit.pos.z, this.world.getBlock(hit.pos.x, ly + 1, hit.pos.z));
                            this.lastActionTime = now;
                            return;
                        }
                        let slotItem = gameState.inventory[currentSlot];
                        const isSpawnEgg = (
                            slotItem.id === ITEMS.SPAWN_EGG_CREEPER ||
                            slotItem.id === ITEMS.SPAWN_EGG_PIG ||
                            slotItem.id === ITEMS.SPAWN_EGG_ZOMBIE ||
                            slotItem.id === ITEMS.SPAWN_EGG_SHEEP ||
                            slotItem.id === ITEMS.SPAWN_EGG_CHICKEN ||
                            slotItem.id === ITEMS.SPAWN_EGG_COW ||
                            slotItem.id === ITEMS.SPAWN_EGG_SPIDER ||
                            slotItem.id === ITEMS.SPAWN_EGG_SKELETON ||
                            slotItem.id === ITEMS.SPAWN_EGG_VILLAGER ||
                            slotItem.id === ITEMS.SPAWN_EGG_VILLAGER_ARCHER ||
                            slotItem.id === ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN ||
                            slotItem.id === ITEMS.SPAWN_EGG_IRON_GOLEM ||
                            slotItem.id === ITEMS.SPAWN_EGG_PILLAGER ||
                            slotItem.id === ITEMS.SPAWN_EGG_VINDICATOR ||
                            slotItem.id === ITEMS.SPAWN_EGG_EVOKER ||
                            slotItem.id === ITEMS.SPAWN_EGG_VEX ||
                            slotItem.id === ITEMS.SPAWN_EGG_ALLAY
                        );
                        if (isSpawnEgg) {
                            if (hit.adj) {
                                const sx = hit.adj.x + 0.5, sy = hit.adj.y, sz = hit.adj.z + 0.5;
                                const spawned = this.mobs.spawnFromEgg(slotItem.id, new THREE.Vector3(sx, sy, sz));
                                if (spawned && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                                    slotItem.count--;
                                    if (slotItem.count <= 0) { slotItem.id = BLOCKS.AIR; slotItem.count = 0; }
                                    UI.renderInventory();
                                }
                                this.lastActionTime = now;
                            }
                            return;
                        }
                        if (slotItem.id === ITEMS.FLINT_STEEL && hit.adj) {
                            FireSystem.ignite(hit.adj.x, hit.adj.y, hit.adj.z, 'flint');
                            this.lastActionTime = now;
                            return;
                        }
                        if (slotItem.id === ITEMS.WATER_BUCKET && hit.adj) {
                            this.spreadWater(hit.adj.x, hit.adj.y, hit.adj.z, BLOCKS.WATER_STILL);
                            slotItem.id = ITEMS.BUCKET;
                            slotItem.count = 1;
                            UI.renderInventory();
                            this.lastActionTime = now;
                            return;
                        }
                        if (slotItem.id !== BLOCKS.AIR && slotItem.count > 0 && hit.adj && slotItem.id < 100) { 
                            let blockAtTarget = this.world.getBlock(hit.adj.x, hit.adj.y, hit.adj.z);
                            
                            if (blockAtTarget === BLOCKS.AIR || blockAtTarget >= 100 || this.isWaterBlock(blockAtTarget)) {
                                let px = Math.floor(this.yawObj.position.x), py = Math.floor(this.yawObj.position.y), pz = Math.floor(this.yawObj.position.z);
                                let isInsidePlayer = false;
                                
                                if (hit.adj.x === px && hit.adj.z === pz) {
                                    if (hit.adj.y === py || hit.adj.y === py + 1) isInsidePlayer = true;
                                }

                                if (!isInsidePlayer) {
                                    // Porta: ocupa 2 blocos e salva estado (direção/fechado)
                                    if (slotItem.id === BLOCKS.OAK_DOOR_LOWER) {
                                        if (hit.adj.y + 1 < CHUNK_HEIGHT) {
                                            const above = this.world.getBlock(hit.adj.x, hit.adj.y + 1, hit.adj.z);
                                            if (above === BLOCKS.AIR || above >= 100) {
                                                // evita prender o jogador (2 blocos)
                                                let isInsidePlayer2 = false;
                                                if (hit.adj.x === px && hit.adj.z === pz) {
                                                    if (hit.adj.y === py || hit.adj.y === py + 1 || hit.adj.y + 1 === py || hit.adj.y + 1 === py + 1) isInsidePlayer2 = true;
                                                }
                                                if (!isInsidePlayer2) {
                                                    this.world.setBlock(hit.adj.x, hit.adj.y, hit.adj.z, BLOCKS.OAK_DOOR_LOWER);
                                                    this.world.setBlock(hit.adj.x, hit.adj.y + 1, hit.adj.z, BLOCKS.OAK_DOOR_UPPER);
                                                    DOOR.setState(hit.adj.x, hit.adj.y, hit.adj.z, {
                                                        open: false,
                                                        facing: DOOR.yawToFacing(this.yawObj.rotation.y)
                                                    });
                                                    if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                                                        slotItem.count--;
                                                        if (slotItem.count <= 0) { slotItem.id = BLOCKS.AIR; slotItem.count = 0; }
                                                        UI.renderInventory();
                                                    }
                                                    this.lastActionTime = now;
                                                }
                                            }
                                        }
                                        return;
                                    }

                                    this.world.setBlock(hit.adj.x, hit.adj.y, hit.adj.z, slotItem.id);
                                    
                                    // Se semeou terra no solo exposto
                                    if (slotItem.id === BLOCKS.DIRT) {
                                        GrassGrowthSystem.checkExposure(hit.adj.x, hit.adj.y, hit.adj.z);
                                    }

                                    if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                                        slotItem.count--;
                                        if (slotItem.count <= 0) { slotItem.id = BLOCKS.AIR; slotItem.count = 0; }
                                        UI.renderInventory();
                                    }
                                    this.lastActionTime = now;
                                }
                            }
                        }
                    }
                }
            },

            animate() {
                requestAnimationFrame(this.animate.bind(this));

                let dt = this.clock.getDelta();
                if (dt > 0.1) dt = 0.1;

                if (!gameState.isPaused && gameState.inGame && !gameState.isInventoryOpen && !gameState.player.isDead) {
                    const sleepingNow = this.updatePlayerSleep(dt);
                    if (sleepingNow) {
                        this.keys.w = false;
                        this.keys.a = false;
                        this.keys.s = false;
                        this.keys.d = false;
                        this.keys.space = false;
                        this.mouseState.left = false;
                        this.mouseState.right = false;
                    }
                    
                    // Rastreia a vertigem Y descendente para acumular dano inercial
                    if (this.playerState.velocity.y < 0 && !this.playerState.onGround) {
                        if (!this.playerState.falling) {
                            this.playerState.falling = true;
                            this.playerState.fallStartY = this.yawObj.position.y;
                        }
                    } else if (this.playerState.velocity.y > 0) {
                        this.playerState.falling = false;
                    }

                    this.playerState.isCrouching = (this.keys.shift && !this.playerState.isFlying);
                    let targetEyeHeight = this.playerState.isCrouching ? this.playerDimensions.crouchHeight : 1.7; 
                    this.pitchObj.position.y += (targetEyeHeight - this.pitchObj.position.y) * 10 * dt;

                    let moveDir = new THREE.Vector3(0, 0, 0);
                    if (this.keys.w) moveDir.z -= 1;
                    if (this.keys.s) moveDir.z += 1;
                    if (this.keys.a) moveDir.x -= 1;
                    if (this.keys.d) moveDir.x += 1;
                    moveDir.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yawObj.rotation.y);

                    if (this.playerState.isFlying) {
                        let flySpeed = this.FLY_SPEED;
                        let targetVel = new THREE.Vector3(moveDir.x * flySpeed, 0, moveDir.z * flySpeed);
                        if (this.keys.space) targetVel.y += flySpeed;
                        if (this.keys.shift) targetVel.y -= flySpeed;
                        this.checkCollision(this.yawObj.position, targetVel, dt);
                        this.playerState.velocity.set(0, 0, 0); 
                    } else {
                        let currentSpeed = this.SPEED;
                        if (this.playerState.isCrouching) currentSpeed *= 0.5;

                        this.playerState.velocity.x += (moveDir.x * currentSpeed - this.playerState.velocity.x) * 10 * dt;
                        this.playerState.velocity.z += (moveDir.z * currentSpeed - this.playerState.velocity.z) * 10 * dt;
                        this.playerState.velocity.y -= this.GRAVITY * dt;

                        if (this.keys.space && this.playerState.onGround) {
                            this.playerState.velocity.y = this.JUMP_FORCE;
                            this.playerState.onGround = false;
                            
                            // Fadiga de Salto
                            if (Math.abs(moveDir.x) > 0 || Math.abs(moveDir.z) > 0) {
                                gameState.player.hungerExhaustion += 0.2;
                            }
                        }

                        this.checkCollision(this.yawObj.position, this.playerState.velocity, dt);

                        if (this.yawObj.position.y < -10) {
                            if (gameState.currentWorld.mode === GAME_MODES.SURVIVAL) {
                                this.applyDamage(20);
                            } else {
                                this.yawObj.position.set(0, CHUNK_HEIGHT, 0); 
                                this.playerState.velocity.set(0, 0, 0);
                            }
                        }

                        // Monitoramento de Fadiga contínua devido ao deslocamento cinético
                        if (this.playerState.onGround && (Math.abs(this.playerState.velocity.x) > 0.5 || Math.abs(this.playerState.velocity.z) > 0.5)) {
                            gameState.player.hungerExhaustion += dt * 0.05;
                            this.updateHunger();
                        }
                    }

                    this.handleContinuousActions();
                    CombatSystem.updateUI();
                    CombatSystem.updateHandItem();
                    const camDir = new THREE.Vector3();
                    this.camera.getWorldDirection(camDir);
                    camDir.y = 0;
                    if (camDir.lengthSq() < 1e-6) camDir.set(0, 0, -1);
                    camDir.normalize();
                    this.world.update(this.yawObj.position, this.simplex, camDir);
                    this.particles.update(dt);
                    this.drops.update(dt, this.yawObj.position);
                    if (this.mobs) this.mobs.update(dt, this.yawObj.position);
                    this.dayNight.update(dt, this.yawObj.position);
                    this.updateLocalPlayerShadow();
                    FireSystem.update(dt);
                    this.updateWaterVision(dt);
                    UI.updateFurnace(dt);
                    if (typeof NetworkManager !== 'undefined') NetworkManager.update(dt);
                    this.updateFireEffects(dt);
                    this.tryConsumeHeldFood(dt);
                    this.updateNaturalRegeneration(dt);
                    GrassGrowthSystem.update();
                }

                if (gameState.inGame) {
                    this.renderer.render(this.scene, this.camera);
                    
                    UI.frames++;
                    let timeNow = performance.now();
                    if (timeNow - UI.lastFPS >= 1000) {
                        document.getElementById('fps').innerText = UI.frames;
                        UI.frames = 0; UI.lastFPS = timeNow;
                    }
                    
                    let pX = Math.floor(this.yawObj.position.x), pY = Math.floor(this.yawObj.position.y), pZ = Math.floor(this.yawObj.position.z);
                    document.getElementById('posXYZ').innerText = `${pX}, ${pY}, ${pZ}`;
                }
            }
        };

        /**
         * ============================================================================
         * SISTEMA DE MOD LOADER AVANÇADO
         * ============================================================================
         */
        const ModLoader = {
            installedGlobalMods: JSON.parse(localStorage.getItem('blockcraft_global_mods') || '{}'),
            currentModToInstall: null,
            editingWorldIndex: -1,

            handleFileUpload(event) {
                const file = event.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (e) => {
                    const modCode = e.target.result;
                    const modId = 'mod_' + Date.now();
                    
                    // Extrai o nome do mod baseado no comentário inicial, se existir
                    let modName = file.name;
                    const match = modCode.match(/\* MOD:\s*(.*)/i);
                    if (match) modName = match[1].trim();

                    this.installedGlobalMods[modId] = { id: modId, name: modName, code: modCode };
                    localStorage.setItem('blockcraft_global_mods', JSON.stringify(this.installedGlobalMods));
                    this.renderModList();
                    event.target.value = '';
                };
                reader.readAsText(file);
            },

            deleteGlobalMod(modId) {
                delete this.installedGlobalMods[modId];
                localStorage.setItem('blockcraft_global_mods', JSON.stringify(this.installedGlobalMods));
                this.renderModList();
            },

            openInstallScreen(modId) {
                this.currentModToInstall = modId;
                UI.showScreen('screen-mod-install');
                
                const container = document.getElementById('install-world-container');
                container.innerHTML = '';
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                worlds.forEach((w, index) => {
                    const item = document.createElement('div');
                    item.className = 'world-item';
                    item.innerHTML = `<div class="world-item-title">${w.name}</div>`;
                    item.onclick = () => this.installModToWorld(index);
                    container.appendChild(item);
                });
            },

            installModToWorld(worldIndex) {
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                if (!worlds[worldIndex].activeMods) worlds[worldIndex].activeMods = [];
                
                if (!worlds[worldIndex].activeMods.includes(this.currentModToInstall)) {
                    worlds[worldIndex].activeMods.push(this.currentModToInstall);
                    localStorage.setItem('blockcraft_worlds_v1', JSON.stringify(worlds));
                }
                
                UI.showScreen('screen-title');
                setTimeout(() => {
                    UI.playWorld(worldIndex);
                    Chat.addLog("Mod instalado e mundo carregado automaticamente!", "#55ff55");
                }, 100);
            },

            removeModFromWorld(modId) {
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                let world = worlds[this.editingWorldIndex];
                if (world && world.activeMods) {
                    world.activeMods = world.activeMods.filter(id => id !== modId);
                    localStorage.setItem('blockcraft_worlds_v1', JSON.stringify(worlds));
                    UI.renderEditWorldMods();
                }
            },

            renderModList() {
                const container = document.getElementById('mod-list-container');
                container.innerHTML = '';
                Object.values(this.installedGlobalMods).forEach(mod => {
                    container.innerHTML += `
                        <div class="mod-card">
                            <div style="color: #FFFF00; font-size: 12px; margin-bottom: 10px;">${mod.name}</div>
                            <div style="font-size: 40px; margin-bottom: 10px;">📦</div>
                            <div style="color: #00FF00; font-size: 10px;">Banco Global ✔️</div>
                            <div class="mod-actions">
                                <div class="mod-action-btn" title="Excluir Mod" onclick="ModLoader.deleteGlobalMod('${mod.id}')">🗑️</div>
                                <div class="mod-action-btn" title="Instalar no Mundo" onclick="ModLoader.openInstallScreen('${mod.id}')">⬆️</div>
                                <div class="mod-action-btn" title="Modificar" onclick="UI.showScreen('screen-mod-dev')">⚒️</div>
                            </div>
                        </div>
                    `;
                });
            },

            injectWorldMods(worldData) {
                if (!worldData.activeMods) return;
                worldData.activeMods.forEach(modId => {
                    const mod = this.installedGlobalMods[modId];
                    if (mod) {
                        try {
                            // Injeta o código dinamicamente. O eval é usado pois estamos carregando strings do localStorage local
                            eval(mod.code);
                            console.log(`Mod ${mod.name} injetado com sucesso!`);
                        } catch (e) {
                            console.error(`Erro ao injetar mod ${mod.name}:`, e);
                        }
                    }
                });
            }
        };

        const UI = {
            history: [], current: 'screen-title', creationModeTemp: GAME_MODES.SURVIVAL,
            frames: 0, lastFPS: 0,
            dragData: null,
            iconsBase64: {},

            init() {
                this.extractUIIcons();
                this.buildInventoryHTML();
                this.buildCreativeInventory();
                this.setupDragAndDrop();
                this.renderInventory();
            },

            extractUIIcons() {
                this.iconsBase64.heartFull = this.getTextureCanvasURL(0, 2);
                this.iconsBase64.heartHalf = this.getTextureCanvasURL(1, 2);
                this.iconsBase64.heartEmpty = this.getTextureCanvasURL(2, 2);
                this.iconsBase64.meatFull = this.getTextureCanvasURL(3, 2);
                this.iconsBase64.meatHalf = this.getTextureCanvasURL(4, 2);
                this.iconsBase64.meatEmpty = this.getTextureCanvasURL(5, 2);
            },

            getTextureCanvasURL(u, v) {
                let tx = u * 16, ty = v * 16;
                let tempCanvas = document.createElement('canvas');
                tempCanvas.width = 16; tempCanvas.height = 16;
                tempCanvas.getContext('2d').drawImage(textureCanvas, tx, ty, 16, 16, 0, 0, 16, 16);
                return `url(${tempCanvas.toDataURL()})`;
            },

            getItemTextureURL(blockId) {
                if (blockId === BLOCKS.AIR || !UV_MAP[blockId]) return 'none';
                let uv = UV_MAP[blockId].side || UV_MAP[blockId].top; 
                return this.getTextureCanvasURL(uv[0], uv[1]);
            },

            buildInventoryHTML() {
                const mainGrid = document.getElementById('inv-main-grid');
                mainGrid.innerHTML = '';
                for (let i = 9; i <= 35; i++) {
                    const slot = document.createElement('div');
                    slot.className = 'inv-slot-common';
                    slot.dataset.slot = i;
                    const span = document.createElement('span');
                    span.className = 'item-count';
                    slot.appendChild(span);
                    mainGrid.appendChild(slot);
                }

                const hotbarGrid = document.getElementById('inv-hotbar-grid');
                hotbarGrid.innerHTML = '';
                for (let i = 0; i < 9; i++) {
                    const slot = document.createElement('div');
                    slot.className = 'inv-slot-common';
                    slot.dataset.slot = i;
                    const span = document.createElement('span');
                    span.className = 'item-count';
                    slot.appendChild(span);
                    hotbarGrid.appendChild(slot);
                }

                const workstation = document.getElementById('workstation-panel');
                if (workstation) {
                    workstation.innerHTML = `
                        <div class="workbench-ui" id="workbench-ui">
                            <div class="inv-title">Crafting Table</div>
                            <div style="display:flex;align-items:center;gap:18px;margin-top:12px;">
                                <div class="workbench-grid-3">
                                    ${CRAFTING_TABLE_SLOTS.map(slot => `<div class="inv-slot-common" data-slot="${slot}"><span class="item-count"></span></div>`).join('')}
                                </div>
                                <div class="inv-crafting-arrow">➔</div>
                                <div class="inv-result-slot inv-slot-common" data-slot="${CRAFTING_TABLE_RESULT_SLOT}"><span class="item-count"></span></div>
                            </div>
                        </div>
                        <div class="furnace-ui" id="furnace-ui">
                            <div class="inv-title">Fornalha</div>
                            <div class="furnace-panel" style="margin-top:12px;">
                                <div class="inv-slot-common furnace-input" data-slot="${FURNACE_INPUT_SLOT}"><span class="item-count"></span></div>
                                <div class="furnace-fire" id="furnace-fire"></div>
                                <div class="inv-slot-common furnace-fuel" data-slot="${FURNACE_FUEL_SLOT}"><span class="item-count"></span></div>
                                <div class="furnace-progress" id="furnace-progress"></div>
                                <div class="inv-result-slot inv-slot-common furnace-result" data-slot="${FURNACE_RESULT_SLOT}"><span class="item-count"></span></div>
                            </div>
                        </div>
                    `;
                }
            },

            buildCreativeInventory() {
                this.creativeCategory = this.creativeCategory || 'building';
                const tabs = document.getElementById('creative-tabs');
                if (!tabs) return;
                tabs.innerHTML = '';
                CREATIVE_CATEGORIES.forEach(category => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'creative-tab';
                    btn.dataset.category = category.id;
                    btn.innerText = category.icon;
                    btn.title = category.title;
                    btn.onclick = () => {
                        this.creativeCategory = category.id;
                        this.renderCreativeInventory();
                    };
                    tabs.appendChild(btn);
                });
                this.renderCreativeInventory();
            },

            renderCreativeInventory() {
                const panel = document.getElementById('creative-inventory-panel');
                const title = document.getElementById('creative-title');
                const items = document.getElementById('creative-items');
                if (!panel || !title || !items) return;

                const isCreative = gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE;
                panel.classList.toggle('active', !!isCreative);
                if (!isCreative) return;

                const category = CREATIVE_CATEGORIES.find(c => c.id === this.creativeCategory) || CREATIVE_CATEGORIES[0];
                this.creativeCategory = category.id;
                title.innerText = category.title;
                document.querySelectorAll('.creative-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.category === category.id);
                });

                items.innerHTML = '';
                category.groups.forEach(group => {
                    const label = document.createElement('div');
                    label.className = 'creative-section-label';
                    label.innerText = group.title;
                    items.appendChild(label);

                    group.items.forEach(itemId => {
                        const item = document.createElement('button');
                        item.type = 'button';
                        item.className = 'creative-item';
                        item.style.backgroundImage = this.getItemTextureURL(itemId);
                        item.title = this.getCreativeItemName(itemId);
                        item.onclick = () => this.collectCreativeItem(itemId);
                        items.appendChild(item);
                    });
                });
            },

            renderStationUI() {
                const station = document.getElementById('workstation-panel');
                const player = document.querySelector('#screen-inventory .inv-player-section');
                const crafting = document.querySelector('#screen-inventory .inv-crafting-section');
                const workbench = document.getElementById('workbench-ui');
                const furnace = document.getElementById('furnace-ui');
                const isWorkbench = gameState.openStation === 'crafting_table';
                const isFurnace = gameState.openStation === 'furnace';
                const active = isWorkbench || isFurnace;
                if (station) station.classList.toggle('active', active);
                if (player) player.style.display = active ? 'none' : 'flex';
                if (crafting) crafting.style.display = active ? 'none' : 'flex';
                if (workbench) workbench.style.display = isWorkbench ? 'block' : 'none';
                if (furnace) furnace.style.display = isFurnace ? 'block' : 'none';
                this.updateFurnaceBars();
            },

            openWorkstation(type) {
                gameState.openStation = type;
                if (!gameState.isInventoryOpen) gameState.isInventoryOpen = true;
                const invScreen = document.getElementById('screen-inventory');
                invScreen.classList.remove('menu-hidden');
                document.exitPointerLock();
                if (typeof MobileUI !== 'undefined') MobileUI.hideHUD();
                this.renderInventory();
            },

            updateFurnaceBars() {
                const fire = document.getElementById('furnace-fire');
                const progress = document.getElementById('furnace-progress');
                const burnPct = gameState.furnace.maxBurnTime > 0 ? (gameState.furnace.burnTime / gameState.furnace.maxBurnTime) * 100 : 0;
                const cookPct = Math.min(100, (gameState.furnace.cookTime / 2) * 100);
                if (fire) fire.style.setProperty('--fire-fill', `${burnPct}%`);
                if (progress) progress.style.setProperty('--smelt-fill', `${cookPct}%`);
            },

            updateFurnace(dt) {
                const input = gameState.inventory[FURNACE_INPUT_SLOT];
                const fuel = gameState.inventory[FURNACE_FUEL_SLOT];
                const result = gameState.inventory[FURNACE_RESULT_SLOT];
                const outputId = input && SMELTING_RECIPES[input.id];
                const canOutput = outputId && (result.id === BLOCKS.AIR || (result.id === outputId && result.count < MAX_STACK_SIZE));

                if (gameState.furnace.burnTime > 0) {
                    gameState.furnace.burnTime = Math.max(0, gameState.furnace.burnTime - dt);
                }

                if (gameState.furnace.burnTime <= 0 && outputId && canOutput && fuel && FUEL_ITEMS[fuel.id] && fuel.count > 0) {
                    gameState.furnace.maxBurnTime = FUEL_ITEMS[fuel.id];
                    gameState.furnace.burnTime = gameState.furnace.maxBurnTime;
                    fuel.count--;
                    if (fuel.count <= 0) {
                        fuel.id = BLOCKS.AIR;
                        fuel.count = 0;
                    }
                    this.renderInventory();
                }

                if (gameState.furnace.burnTime > 0 && outputId && canOutput) {
                    gameState.furnace.cookTime += dt;
                    if (gameState.furnace.cookTime >= 2) {
                        gameState.furnace.cookTime = 0;
                        input.count--;
                        if (input.count <= 0) {
                            input.id = BLOCKS.AIR;
                            input.count = 0;
                        }
                        if (result.id === BLOCKS.AIR) {
                            result.id = outputId;
                            result.count = 1;
                        } else {
                            result.count++;
                        }
                        this.renderInventory();
                    }
                } else {
                    gameState.furnace.cookTime = 0;
                }

                this.updateFurnaceBars();
            },

            getCreativeItemName(itemId) {
                const names = {
                    [BLOCKS.GRASS]: 'Grama', [BLOCKS.DIRT]: 'Terra', [BLOCKS.STONE]: 'Pedra',
                    [BLOCKS.COBBLE]: 'Pedregulho', [BLOCKS.WOOD]: 'Tronco', [BLOCKS.LEAVES]: 'Folhas',
                    [BLOCKS.DARK_OAK_WOOD]: 'Tronco de carvalho escuro', [BLOCKS.DARK_OAK_LEAVES]: 'Folhas de carvalho escuro',
                    [BLOCKS.BIRCH_WOOD]: 'Tronco de betula', [BLOCKS.BIRCH_LEAVES]: 'Folhas de betula',
                    [BLOCKS.PINE_WOOD]: 'Tronco de pinheiro', [BLOCKS.PINE_LEAVES]: 'Folhas de pinheiro',
                    [BLOCKS.PLANKS]: 'Tabuas', [BLOCKS.BRICKS]: 'Tijolos', [BLOCKS.GLASS]: 'Vidro',
                    [BLOCKS.OAK_DOOR_LOWER]: 'Porta', [BLOCKS.CRAFTING_TABLE]: 'Crafting Table', [BLOCKS.FURNACE]: 'Fornalha',
                    [BLOCKS.BED]: 'Cama',
                    [BLOCKS.SAND]: 'Areia', [BLOCKS.CLAY_BLOCK]: 'Argila',
                    [BLOCKS.GRAVEL]: 'Cascalho', [BLOCKS.COAL_ORE]: 'Minerio de carvao',
                    [BLOCKS.IRON_ORE]: 'Minerio de ferro', [BLOCKS.GOLD_ORE]: 'Minerio de ouro',
                    [BLOCKS.DIAMOND_ORE]: 'Minerio de diamante', [BLOCKS.REDSTONE_ORE]: 'Minerio de redstone',
                    [BLOCKS.COPPER_ORE]: 'Minerio de cobre', [BLOCKS.TORCH]: 'Tocha',
                    [BLOCKS.COBBLE_STAIRS]: 'Escada de pedregulho', [BLOCKS.COBBLE_SLAB]: 'Laje de pedregulho',
                    [BLOCKS.OAK_WOOD_STAIRS]: 'Escada de tronco de carvalho', [BLOCKS.OAK_WOOD_SLAB]: 'Laje de tronco de carvalho',
                    [BLOCKS.OAK_PLANKS_STAIRS]: 'Escada de tabuas de carvalho', [BLOCKS.OAK_PLANKS_SLAB]: 'Laje de tabuas de carvalho',
                    [BLOCKS.BRICKS_STAIRS]: 'Escada de tijolos', [BLOCKS.BRICKS_SLAB]: 'Laje de tijolos',
                    [BLOCKS.GLASS_STAIRS]: 'Escada de vidro', [BLOCKS.GLASS_SLAB]: 'Laje de vidro',
                    [BLOCKS.DARK_OAK_STAIRS]: 'Escada de carvalho escuro', [BLOCKS.DARK_OAK_SLAB]: 'Laje de carvalho escuro',
                    [BLOCKS.BIRCH_STAIRS]: 'Escada de betula', [BLOCKS.BIRCH_SLAB]: 'Laje de betula',
                    [BLOCKS.PINE_STAIRS]: 'Escada de pinheiro', [BLOCKS.PINE_SLAB]: 'Laje de pinheiro',
                    [ITEMS.BUCKET]: 'Balde', [ITEMS.WATER_BUCKET]: 'Balde de agua', [ITEMS.FLINT_STEEL]: 'Isqueiro',
                    [ITEMS.IRON_INGOT]: 'Barra de ferro', [ITEMS.GOLD_INGOT]: 'Barra de ouro',
                    [ITEMS.COPPER_INGOT]: 'Barra de cobre', [ITEMS.COOKED_PORKCHOP]: 'Carne cozida',
                    [ITEMS.HELMET_IRON]: 'Capacete de ferro', [ITEMS.CHEST_IRON]: 'Peitoral de ferro',
                    [ITEMS.LEGS_IRON]: 'Calcas de ferro', [ITEMS.BOOTS_IRON]: 'Botas de ferro',
                    [ITEMS.SHIELD]: 'Escudo', [ITEMS.SPAWN_EGG_CREEPER]: 'Ovo de Creeper',
                    [ITEMS.SPAWN_EGG_PIG]: 'Ovo de Porco', [ITEMS.SPAWN_EGG_ZOMBIE]: 'Ovo de Zumbi',
                    [ITEMS.SPAWN_EGG_SHEEP]: 'Ovo de Ovelha', [ITEMS.SPAWN_EGG_CHICKEN]: 'Ovo de Galinha',
                    [ITEMS.SPAWN_EGG_COW]: 'Ovo de Vaca', [ITEMS.SPAWN_EGG_SPIDER]: 'Ovo de Aranha',
                    [ITEMS.SPAWN_EGG_SKELETON]: 'Ovo de Esqueleto', [ITEMS.SPAWN_EGG_VILLAGER]: 'Ovo de Aldeao',
                    [ITEMS.SPAWN_EGG_VILLAGER_ARCHER]: 'Ovo de Aldeao arqueiro',
                    [ITEMS.SPAWN_EGG_VILLAGER_SWORDSMAN]: 'Ovo de Aldeao espadachim',
                    [ITEMS.SPAWN_EGG_IRON_GOLEM]: 'Ovo de Golem de ferro',
                    [ITEMS.SPAWN_EGG_PILLAGER]: 'Ovo de Saqueador',
                    [ITEMS.SPAWN_EGG_VINDICATOR]: 'Ovo de Vingador',
                    [ITEMS.SPAWN_EGG_EVOKER]: 'Ovo de Evocador',
                    [ITEMS.SPAWN_EGG_VEX]: 'Ovo de Vex',
                    [ITEMS.SPAWN_EGG_ALLAY]: 'Ovo de Allay'
                };
                if (WEAPONS_STATS[itemId]) {
                    const weapon = WEAPONS_STATS[itemId];
                    const mats = { stone: 'Pedra', iron: 'Ferro', gold: 'Ouro', diamond: 'Diamante', netherite: 'Netherite' };
                    const types = { sword: 'Espada', axe: 'Machado', pickaxe: 'Picareta' };
                    return `${types[weapon.type]} de ${mats[weapon.mat]}`;
                }
                return names[itemId] || 'Item';
            },

            getCreativeStackSize(itemId) {
                return WEAPONS_STATS[itemId] || itemId === ITEMS.FLINT_STEEL || itemId === ITEMS.BUCKET || itemId === ITEMS.WATER_BUCKET ||
                    ITEM_CATEGORIES[itemId] || itemId === ITEMS.SHIELD || (itemId >= 110 && itemId <= 130) ? 1 : 64;
            },

            collectCreativeItem(itemId) {
                if (!gameState.currentWorld || gameState.currentWorld.mode !== GAME_MODES.CREATIVE) return;
                const amount = this.getCreativeStackSize(itemId);
                if (amount === 1) {
                    const empty = gameState.inventory.findIndex((it, idx) => idx < 36 && (it.id === BLOCKS.AIR || it.count <= 0));
                    if (empty >= 0) gameState.inventory[empty] = { id: itemId, count: 1 };
                    else this.dragData = { id: itemId, count: 1 };
                } else {
                    let remaining = amount;
                    for (let i = 0; i < 36 && remaining > 0; i++) {
                        const slot = gameState.inventory[i];
                        if (slot.id === itemId && slot.count < MAX_STACK_SIZE) {
                            const add = Math.min(MAX_STACK_SIZE - slot.count, remaining);
                            slot.count += add;
                            remaining -= add;
                        }
                    }
                    for (let i = 0; i < 36 && remaining > 0; i++) {
                        const slot = gameState.inventory[i];
                        if (slot.id === BLOCKS.AIR || slot.count <= 0) {
                            const add = Math.min(MAX_STACK_SIZE, remaining);
                            gameState.inventory[i] = { id: itemId, count: add };
                            remaining -= add;
                        }
                    }
                    if (remaining > 0) this.dragData = { id: itemId, count: remaining };
                }
                this.updateDragVisuals();
                this.renderInventory();
            },

            flashDamage() {
                const overlay = document.getElementById('damage-overlay');
                overlay.classList.add('damage-flash');
                setTimeout(() => {
                    overlay.classList.remove('damage-flash');
                }, 300);
            },

            renderStatusBars() {
                const statusContainer = document.getElementById('hud-status-bars');
                if (gameState.currentWorld && gameState.currentWorld.mode === GAME_MODES.CREATIVE) {
                    statusContainer.classList.add('hud-hidden');
                    return;
                }
                statusContainer.classList.remove('hud-hidden');

                let hp = gameState.player.health;
                let maxHp = gameState.player.maxHealth;
                let heartHtml = '';
                for (let i = 0; i < maxHp / 2; i++) {
                    let style = '';
                    if (hp >= (i * 2) + 2) style = this.iconsBase64.heartFull;
                    else if (hp === (i * 2) + 1) style = this.iconsBase64.heartHalf;
                    else style = this.iconsBase64.heartEmpty;
                    
                    heartHtml += `<div class="status-icon" style="background-image: ${style};"></div>`;
                }
                document.getElementById('health-bar').innerHTML = heartHtml;

                let hg = gameState.player.hunger;
                let maxHg = gameState.player.maxHunger;
                let meatHtml = '';
                for (let i = 0; i < maxHg / 2; i++) {
                    let style = '';
                    if (hg >= (i * 2) + 2) style = this.iconsBase64.meatFull;
                    else if (hg === (i * 2) + 1) style = this.iconsBase64.meatHalf;
                    else style = this.iconsBase64.meatEmpty;
                    
                    meatHtml += `<div class="status-icon" style="background-image: ${style};"></div>`;
                }
                document.getElementById('hunger-bar').innerHTML = meatHtml;
            },

            renderInventory() {
                this.renderStationUI();
                this.renderCreativeInventory();
                document.querySelectorAll('[data-slot]').forEach(el => {
                    let slotIndex = parseInt(el.getAttribute('data-slot'));
                    let item = gameState.inventory[slotIndex];
                    let countEl = el.querySelector('.item-count');
                    
                    if (item.id !== BLOCKS.AIR && item.count > 0) {
                        el.style.backgroundImage = this.getItemTextureURL(item.id);
                        if (countEl) countEl.innerText = item.count > 1 ? item.count : '';
                        el.classList.add('has-item');
                    } else {
                        el.style.backgroundImage = 'none';
                        if (countEl) countEl.innerText = '';
                        el.classList.remove('has-item');
                    }
                });

                for (let i = 0; i < 9; i++) {
                    let hudSlot = document.getElementById(`slot-${i}`);
                    let item = gameState.inventory[i];
                    
                    if (i === currentSlot) hudSlot.classList.add('active');
                    else hudSlot.classList.remove('active');

                    if (item.id !== BLOCKS.AIR && item.count > 0) {
                        hudSlot.style.backgroundImage = this.getItemTextureURL(item.id);
                        document.getElementById(`count-${i}`).innerText = item.count > 1 ? item.count : '';
                    } else {
                        hudSlot.style.backgroundImage = 'none';
                        document.getElementById(`count-${i}`).innerText = '';
                    }
                }

                let offhandSlot = document.getElementById('slot-40');
                let offhandItem = gameState.inventory[40];
                if (offhandItem.id !== BLOCKS.AIR && offhandItem.count > 0) {
                    offhandSlot.style.backgroundImage = this.getItemTextureURL(offhandItem.id);
                    document.getElementById('count-40').innerText = offhandItem.count > 1 ? offhandItem.count : '';
                    offhandSlot.style.display = 'flex';
                } else {
                    offhandSlot.style.backgroundImage = 'none';
                    document.getElementById('count-40').innerText = '';
                    offhandSlot.style.display = 'none'; 
                }
            },

            evaluateCrafting() {
                if (gameState.openStation === 'crafting_table') {
                    const p = CRAFTING_TABLE_SLOTS.map(slot => gameState.inventory[slot].id);
                    const resultSlot = gameState.inventory[CRAFTING_TABLE_RESULT_SLOT];
                    const recipe = WORKBENCH_RECIPES.find(r => r.pattern.every((id, i) => id === p[i]));
                    if (recipe) {
                        resultSlot.id = recipe.result.id;
                        resultSlot.count = recipe.result.count;
                    } else {
                        resultSlot.id = BLOCKS.AIR;
                        resultSlot.count = 0;
                    }
                    this.renderInventory();
                    return;
                }

                let p = [
                    gameState.inventory[41].id, gameState.inventory[42].id,
                    gameState.inventory[43].id, gameState.inventory[44].id
                ];

                let resultSlot = gameState.inventory[45];
                let foundRecipe = false;

                for (let r of RECIPES) {
                    let match = true;
                    for(let i=0; i<4; i++) {
                        if (r.pattern[i] !== p[i]) { match = false; break; }
                    }
                    if (match) {
                        resultSlot.id = r.result.id;
                        resultSlot.count = r.result.count;
                        foundRecipe = true;
                        break;
                    }
                }

                if (!foundRecipe) {
                    resultSlot.id = BLOCKS.AIR;
                    resultSlot.count = 0;
                }
                
                this.renderInventory();
            },

            consumeCraftingIngredients() {
                if (gameState.openStation === 'crafting_table') {
                    for (const slot of CRAFTING_TABLE_SLOTS) {
                        if (gameState.inventory[slot].id !== BLOCKS.AIR) {
                            gameState.inventory[slot].count--;
                            if (gameState.inventory[slot].count <= 0) {
                                gameState.inventory[slot].id = BLOCKS.AIR;
                                gameState.inventory[slot].count = 0;
                            }
                        }
                    }
                    this.evaluateCrafting();
                    return;
                }

                for(let i=41; i<=44; i++) {
                    if (gameState.inventory[i].id !== BLOCKS.AIR) {
                        gameState.inventory[i].count--;
                        if (gameState.inventory[i].count <= 0) {
                            gameState.inventory[i].id = BLOCKS.AIR;
                            gameState.inventory[i].count = 0;
                        }
                    }
                }
                this.evaluateCrafting();
            },

            setupDragAndDrop() {
                const dragCursor = document.getElementById('drag-item-cursor');
                const dragCount = document.getElementById('drag-item-count');
                
                document.addEventListener('mousemove', (e) => {
                    if (this.dragData) {
                        dragCursor.style.left = `${e.clientX - 26}px`;
                        dragCursor.style.top = `${e.clientY - 26}px`;
                    }
                });

                document.addEventListener('mousedown', (e) => {
                    if (!gameState.isInventoryOpen) return;
                    if (e.target.closest('#inventory-trash')) {
                        if (this.dragData) {
                            this.dragData = null;
                            this.updateDragVisuals();
                            this.renderInventory();
                        }
                        return;
                    }
                    let target = e.target.closest('[data-slot]');
                    if (!target) return;

                    let slotIndex = parseInt(target.getAttribute('data-slot'));
                    let clickedItem = gameState.inventory[slotIndex];
                    const isCraftResult = slotIndex === 45 || slotIndex === CRAFTING_TABLE_RESULT_SLOT;
                    const isAnyResult = isCraftResult || slotIndex === FURNACE_RESULT_SLOT;

                    if (e.button === 0) {
                        if (!this.dragData) {
                            if (clickedItem.id !== BLOCKS.AIR) {
                                if (isCraftResult) { 
                                    this.dragData = { id: clickedItem.id, count: clickedItem.count };
                                    this.consumeCraftingIngredients();
                                } else {
                                    this.dragData = { id: clickedItem.id, count: clickedItem.count };
                                    clickedItem.id = BLOCKS.AIR; clickedItem.count = 0;
                                }
                            }
                        } else {
                            if (this.canPlaceInSlot(this.dragData.id, target)) {
                                if (isAnyResult) return; 
                                
                                if (clickedItem.id === BLOCKS.AIR) {
                                    clickedItem.id = this.dragData.id;
                                    clickedItem.count = this.dragData.count;
                                    this.dragData = null;
                                } else if (clickedItem.id === this.dragData.id && clickedItem.count < MAX_STACK_SIZE) {
                                    let space = MAX_STACK_SIZE - clickedItem.count;
                                    if (this.dragData.count <= space) {
                                        clickedItem.count += this.dragData.count;
                                        this.dragData = null;
                                    } else {
                                        clickedItem.count = MAX_STACK_SIZE;
                                        this.dragData.count -= space;
                                    }
                                } else {
                                    let temp = { id: clickedItem.id, count: clickedItem.count };
                                    clickedItem.id = this.dragData.id;
                                    clickedItem.count = this.dragData.count;
                                    this.dragData = temp;
                                }
                                
                                if ((slotIndex >= 41 && slotIndex <= 44) || CRAFTING_TABLE_SLOTS.includes(slotIndex)) this.evaluateCrafting();
                            }
                        }
                    }
                    else if (e.button === 2) {
                        if (!this.dragData) {
                            if (clickedItem.id !== BLOCKS.AIR && !isAnyResult) {
                                let half = Math.ceil(clickedItem.count / 2);
                                let remainder = clickedItem.count - half;
                                this.dragData = { id: clickedItem.id, count: half };
                                clickedItem.count = remainder;
                                if (remainder === 0) clickedItem.id = BLOCKS.AIR;
                            }
                        } else {
                            if (this.canPlaceInSlot(this.dragData.id, target) && !isAnyResult) {
                                if (clickedItem.id === BLOCKS.AIR) {
                                    clickedItem.id = this.dragData.id;
                                    clickedItem.count = 1;
                                    this.dragData.count--;
                                    if (this.dragData.count <= 0) this.dragData = null;
                                } else if (clickedItem.id === this.dragData.id && clickedItem.count < MAX_STACK_SIZE) {
                                    clickedItem.count++;
                                    this.dragData.count--;
                                    if (this.dragData.count <= 0) this.dragData = null;
                                }
                                if ((slotIndex >= 41 && slotIndex <= 44) || CRAFTING_TABLE_SLOTS.includes(slotIndex)) this.evaluateCrafting();
                            }
                        }
                    }

                    this.updateDragVisuals();
                    this.renderInventory();
                });
            },

            canPlaceInSlot(itemId, slotElement) {
                let requiredType = slotElement.getAttribute('data-type');
                if (!requiredType) return true; 
                
                if (requiredType === 'helmet' && ITEM_CATEGORIES[itemId] === 'helmet') return true;
                if (requiredType === 'chest' && ITEM_CATEGORIES[itemId] === 'chest') return true;
                if (requiredType === 'legs' && ITEM_CATEGORIES[itemId] === 'legs') return true;
                if (requiredType === 'boots' && ITEM_CATEGORIES[itemId] === 'boots') return true;
                if (requiredType === 'shield') return true; 
                
                return false;
            },

            updateDragVisuals() {
                const dragCursor = document.getElementById('drag-item-cursor');
                const dragCount = document.getElementById('drag-item-count');
                
                if (this.dragData) {
                    dragCursor.style.display = 'block';
                    dragCursor.style.backgroundImage = this.getItemTextureURL(this.dragData.id);
                    dragCount.innerText = this.dragData.count > 1 ? this.dragData.count : '';
                } else {
                    dragCursor.style.display = 'none';
                }
            },

            toggleInventory() {
                if (!gameState.inGame || gameState.player.isDead) return;
                if (!gameState.isInventoryOpen) gameState.openStation = null;
                gameState.isInventoryOpen = !gameState.isInventoryOpen;
                
                const invScreen = document.getElementById('screen-inventory');
                if (gameState.isInventoryOpen) {
                    invScreen.classList.remove('menu-hidden');
                    document.exitPointerLock();
                    if (typeof MobileUI !== 'undefined') MobileUI.hideHUD();
                    this.renderInventory();
                } else {
                    gameState.openStation = null;
                    if (this.dragData) {
                        let pos = Engine.yawObj.position;
                        let rayDir = new THREE.Vector3();
                        Engine.camera.getWorldDirection(rayDir);
                        let throwPos = pos.clone().add(rayDir.clone().multiplyScalar(0.5));

                        for(let i=0; i<this.dragData.count; i++) {
                            Engine.drops.spawn(throwPos.x, throwPos.y - 0.2, throwPos.z, this.dragData.id, rayDir);
                        }
                        this.dragData = null;
                        this.updateDragVisuals();
                    }
                    invScreen.classList.add('menu-hidden');
                    if (typeof MobileUI !== 'undefined' && MobileUI.isMobile) {
                        MobileUI.showHUD();
                    } else {
                        document.body.requestPointerLock();
                    }
                }
            },

            showScreen(id) {
                document.querySelectorAll('.overlay').forEach(el => el.classList.add('menu-hidden'));
                document.getElementById(id).classList.remove('menu-hidden');
                if (id !== this.current) this.history.push(this.current);
                this.current = id;
                if (id === 'screen-worlds') this.renderWorldList();
                if (id === 'screen-mods') ModLoader.renderModList();
                if (id === 'screen-settings') this.switchSettingsTab('geral');
                if (id === 'screen-friends') FriendsSystem.render();
                if (id === 'screen-account' && typeof AccountSystem !== 'undefined') AccountSystem.render();
                document.exitPointerLock();
            },

            goBack() {
                if (this.history.length > 0) {
                    let prev = this.history.pop();
                    document.querySelectorAll('.overlay').forEach(el => el.classList.add('menu-hidden'));
                    document.getElementById(prev).classList.remove('menu-hidden');
                    this.current = prev;
                }
            },

            switchEditTab(ev, tab) {
                document.getElementById('edit-content-geral').style.display = tab === 'geral' ? 'block' : 'none';
                document.getElementById('edit-content-mods').style.display = tab === 'mods' ? 'block' : 'none';
                document.querySelectorAll('#screen-edit-world .edit-tab-btn').forEach(el => el.classList.remove('active'));
                const btn = ev && ev.currentTarget;
                if (btn) btn.classList.add('active');
            },

            openEditWorld(index, ev) {
                if (ev) ev.stopPropagation();
                ModLoader.editingWorldIndex = index;
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                const w = worlds[index];
                if (!w) return;
                document.getElementById('edit-world-name').value = w.name;
                document.getElementById('edit-world-mode').innerText = `MODO: ${w.mode}`;
                this.creationModeTemp = w.mode;
                this.renderEditWorldMods();
                this.showScreen('screen-edit-world');
            },

            renderEditWorldMods() {
                const container = document.getElementById('edit-world-mods-list');
                container.innerHTML = '';
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                const w = worlds[ModLoader.editingWorldIndex];
                if (!w) return;

                if (!w.activeMods || w.activeMods.length === 0) {
                    container.innerHTML = '<div style="color:#aaa; font-size:12px;">Nenhum mod instalado neste mundo.</div>';
                    return;
                }

                w.activeMods.forEach(modId => {
                    const mod = ModLoader.installedGlobalMods[modId];
                    if (mod) {
                        container.innerHTML += `
                        <div style="background: rgba(40,40,40,0.8); border: 2px solid #555; padding: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="color:var(--mc-yellow); font-size: 12px;">${mod.name}</span>
                            <div class="mod-action-btn" title="Remover do Mundo" onclick="ModLoader.removeModFromWorld('${modId}')">🗑️</div>
                        </div>`;
                    }
                });
            },

            toggleEditMode() {
                this.creationModeTemp = this.creationModeTemp === GAME_MODES.SURVIVAL ? GAME_MODES.CREATIVE : GAME_MODES.SURVIVAL;
                document.getElementById('edit-world-mode').innerText = `MODO: ${this.creationModeTemp}`;
            },

            saveWorldEdits() {
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                const idx = ModLoader.editingWorldIndex;
                if (idx < 0 || !worlds[idx]) return;
                worlds[idx].name = document.getElementById('edit-world-name').value;
                worlds[idx].mode = this.creationModeTemp;
                localStorage.setItem('blockcraft_worlds_v1', JSON.stringify(worlds));
                if (gameState.worldIndex === idx && gameState.currentWorld) {
                    gameState.currentWorld.name = worlds[idx].name;
                    gameState.currentWorld.mode = worlds[idx].mode;
                }
                this.showScreen('screen-worlds');
            },

            toggleCreationMode() {
                this.creationModeTemp = this.creationModeTemp === GAME_MODES.SURVIVAL ? GAME_MODES.CREATIVE : GAME_MODES.SURVIVAL;
                document.getElementById('btn-create-mode').innerText = `MODO: ${this.creationModeTemp}`;
            },

            toggleInGameMode() {
                if (!gameState.currentWorld) return;
                gameState.currentWorld.mode = gameState.currentWorld.mode === GAME_MODES.SURVIVAL ? GAME_MODES.CREATIVE : GAME_MODES.SURVIVAL;
                document.getElementById('btn-ingame-mode').innerText = `MODO: ${gameState.currentWorld.mode}`;
                document.getElementById('debugMode').innerText = gameState.currentWorld.mode;
                Engine.playerState.isFlying = (gameState.currentWorld.mode === GAME_MODES.CREATIVE);
                ensureCreativeSpawnEggs();
                ensureAdvancedCreativeItems();
                this.renderInventory();
                this.renderStatusBars(); 
            },

            toggleParticles() {
                gameState.settings.particlesEnabled = !gameState.settings.particlesEnabled;
                const status = gameState.settings.particlesEnabled ? 'LIGADO' : 'DESLIGADO';
                document.getElementById('btn-toggle-particles').innerText = `PARTÍCULAS: ${status}`;
            },

            toggleFullscreen() {
                const doc = window.document;
                const docEl = doc.documentElement;
                const requestFullScreen = docEl.requestFullscreen || docEl.mozRequestFullScreen || docEl.webkitRequestFullScreen || docEl.msRequestFullscreen;
                const cancelFullScreen = doc.exitFullscreen || doc.mozCancelFullScreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
                if (!requestFullScreen || !cancelFullScreen) return;

                if (!doc.fullscreenElement && !doc.mozFullScreenElement && !doc.webkitFullscreenElement && !doc.msFullscreenElement) {
                    Promise.resolve(requestFullScreen.call(docEl)).then(() => {
                        if (screen.orientation && screen.orientation.lock) {
                            screen.orientation.lock('portrait').catch(() => {});
                        }
                    }).catch(err => console.log("Erro ao entrar em tela cheia:", err));
                } else {
                    cancelFullScreen.call(doc);
                }
            },

            switchSettingsTab(tab) {
                const geral = document.getElementById('tab-geral');
                const controles = document.getElementById('tab-controles');
                if (geral) geral.classList.toggle('hidden-tab', tab !== 'geral');
                if (controles) controles.classList.toggle('hidden-tab', tab !== 'controles');

                const gmSelect = document.getElementById('setting-gamemode');
                const gmWarning = document.getElementById('gamemode-warning');
                if (gmSelect && gmWarning) {
                    gmSelect.value = gameState.currentWorld ? gameState.currentWorld.mode : GAME_MODES.SURVIVAL;
                    gmSelect.disabled = !gameState.inGame;
                    gmWarning.style.display = gameState.inGame ? 'none' : 'block';
                }
            },

            applySettingsGamemode() {
                const gmSelect = document.getElementById('setting-gamemode');
                if (!gmSelect || !gameState.inGame || !gameState.currentWorld) return;
                gameState.currentWorld.mode = gmSelect.value;
                document.getElementById('btn-ingame-mode').innerText = `MODO: ${gameState.currentWorld.mode}`;
                document.getElementById('debugMode').innerText = gameState.currentWorld.mode;
                Engine.playerState.isFlying = (gameState.currentWorld.mode === GAME_MODES.CREATIVE);
                this.renderInventory();
                this.renderStatusBars();
            },

            setControlType(type) {
                gameState.controlType = type;
                const mobileHud = document.getElementById('mobile-controls-container') || document.getElementById('mobile-hud');
                if (mobileHud) mobileHud.style.display = type === 'mobile' ? 'block' : 'none';
                if (typeof Chat !== 'undefined') Chat.addLog(`Controles alterados para ${type}`, '#aaffaa');
            },

            renderWorldList() {
                const container = document.getElementById('world-container');
                container.innerHTML = '';
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                if (worlds.length === 0) {
                    container.innerHTML = '<div style="color:#aaa; text-align:center; padding:20px; font-size:12px;">Nenhum mundo encontrado</div>';
                    return;
                }
                worlds.forEach((w, index) => {
                    const item = document.createElement('div');
                    item.className = 'world-item';
                    item.innerHTML = `
                    <div class="world-item-play" onclick="UI.playWorld(${index})">
                        <div class="world-item-title">${w.name}</div>
                        <div class="world-item-details"><span>${w.mode} | Semente: ${w.seed}</span><span>${new Date(w.timestamp).toLocaleDateString()}</span></div>
                    </div>
                    <div class="world-edit-btn" title="Modificar Mundo" onclick="UI.openEditWorld(${index}, event)">✏️</div>`;
                    container.appendChild(item);
                });
            },

            createWorld() {
                const name = document.getElementById('world-name-input').value || "Novo Mundo";
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                
                let fixedSeed = Math.floor(Math.random() * 1000000);
                
                const newWorld = {
                    name: name, mode: this.creationModeTemp, seed: fixedSeed, timestamp: Date.now(),
                    activeMods: [],
                    playerPos: null, modifiedBlocks: {}, blockStates: {},
                    inventory: this.creationModeTemp === GAME_MODES.CREATIVE ? getDefaultInventory() : getEmptyInventory()
                };
                
                worlds.push(newWorld);
                localStorage.setItem('blockcraft_worlds_v1', JSON.stringify(worlds));
                this.playWorld(worlds.length - 1);
            },

            playWorld(index) {
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                gameState.currentWorld = worlds[index];
                gameState.worldIndex = index;
                document.getElementById('btn-ingame-mode').innerText = `MODO: ${gameState.currentWorld.mode}`;
                document.getElementById('debugMode').innerText = gameState.currentWorld.mode;
                
                if (!Engine.scene) Engine.init();
                ModLoader.installedGlobalMods = JSON.parse(localStorage.getItem('blockcraft_global_mods') || '{}');
                ModLoader.injectWorldMods(gameState.currentWorld);
                Engine.loadWorldData(gameState.currentWorld);

                gameState.inGame = true;
                this.resumeGame();
                
                document.getElementById('hotbar-container').classList.remove('hud-hidden');
                document.getElementById('crosshair').classList.remove('hud-hidden');
                document.getElementById('debug').classList.remove('hud-hidden');
                
                this.renderStatusBars(); 
            },

            pauseGame() {
                if (!gameState.inGame || gameState.player.isDead) return;
                gameState.isPaused = true;
                document.exitPointerLock();
                if (typeof MobileUI !== 'undefined') MobileUI.hideHUD();
                this.showScreen('screen-pause');
            },

            resumeGame() {
                gameState.isPaused = false;
                document.querySelectorAll('.overlay').forEach(el => el.classList.add('menu-hidden'));
                if (typeof MobileUI !== 'undefined' && MobileUI.isMobile) {
                    MobileUI.showHUD();
                } else {
                    document.body.requestPointerLock();
                }
            },

            saveAndQuit() {
                if (gameState.currentWorld && gameState.worldIndex >= 0) {
                    const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                    gameState.currentWorld.playerPos = { x: Engine.yawObj.position.x, y: Engine.yawObj.position.y, z: Engine.yawObj.position.z };
                    gameState.currentWorld.modifiedBlocks = gameState.modifiedBlocks;
                    gameState.currentWorld.blockStates = gameState.blockStates || {};
                    gameState.currentWorld.timestamp = Date.now();
                    gameState.currentWorld.inventory = gameState.inventory; 
                    worlds[gameState.worldIndex] = gameState.currentWorld;
                    localStorage.setItem('blockcraft_worlds_v1', JSON.stringify(worlds));
                }
                location.reload();
            }
        };

        /**
         * ============================================================================
         * SISTEMA MULTIPLAYER CLIENT-SIDE E RENDERIZACAO DO STEVE
         * ============================================================================
         */
        const AccountSystem = {
            storageKey: 'blockcraft_account_v1',
            nickRegistryKey: 'blockcraft_account_nicks_v1',
            thumbnails: ['thumb-forest', 'thumb-mountain', 'thumb-desert', 'thumb-night'],
            current: JSON.parse(localStorage.getItem('blockcraft_account_v1') || localStorage.getItem('blockcraft_mp_user') || 'null'),

            open() {
                UI.showScreen('screen-account');
                this.render();
                this.toggleCreateModal(!this.hasAccount());
            },

            hasAccount() {
                return !!(this.current && this.current.nick && this.current.email);
            },

            save() {
                localStorage.setItem(this.storageKey, JSON.stringify(this.current));
                localStorage.setItem('blockcraft_mp_user', JSON.stringify({
                    nick: this.current.nick,
                    email: this.current.email
                }));
                if (typeof MultiplayerUI !== 'undefined') MultiplayerUI.currentUser = this.current;
            },

            getNickRegistry() {
                return JSON.parse(localStorage.getItem(this.nickRegistryKey) || '[]');
            },

            setNickRegistry(list) {
                localStorage.setItem(this.nickRegistryKey, JSON.stringify(list));
            },

            isNickTaken(nick) {
                const lower = String(nick).trim().toLowerCase();
                return this.getNickRegistry().some(n => String(n).toLowerCase() === lower);
            },

            createAccount() {
                const nick = document.getElementById('account-create-nick').value.trim().replace(/['"]/g, '').slice(0, 24);
                const email = document.getElementById('account-create-email').value.trim().slice(0, 80);
                const error = document.getElementById('account-create-error');
                error.textContent = '';
                if (!nick || !email) {
                    error.textContent = 'Preencha nick e email.';
                    return;
                }
                if (this.isNickTaken(nick)) {
                    error.textContent = 'Desculpe, esse playernick já está em uso, tente outro nome';
                    return;
                }
                const registry = this.getNickRegistry();
                registry.push(nick);
                this.setNickRegistry(registry);
                this.current = {
                    nick,
                    email,
                    thumbnail: this.thumbnails[0],
                    skinData: null
                };
                this.save();
                this.toggleCreateModal(false);
                this.render();
            },

            switchAccount() {
                if (this.current?.nick) {
                    this.setNickRegistry(this.getNickRegistry().filter(n => String(n).toLowerCase() !== String(this.current.nick).toLowerCase()));
                }
                this.current = null;
                localStorage.removeItem(this.storageKey);
                localStorage.removeItem('blockcraft_mp_user');
                if (typeof MultiplayerUI !== 'undefined') MultiplayerUI.currentUser = null;
                this.render();
                this.toggleCreateModal(true);
            },

            toggleCreateModal(show) {
                const modal = document.getElementById('account-create-modal');
                if (modal) modal.classList.toggle('hidden-tab', !show);
            },

            render() {
                const nickEl = document.getElementById('account-nick-view');
                const emailEl = document.getElementById('account-email-view');
                const thumb = document.getElementById('account-thumb');
                const skin = document.getElementById('account-skin-preview');
                const content = document.getElementById('account-content');
                const locked = !this.hasAccount();
                if (nickEl) nickEl.textContent = this.current?.nick || '---';
                if (emailEl) emailEl.textContent = this.current?.email || '---';
                if (thumb) {
                    thumb.className = `account-thumbnail ${this.current?.thumbnail || this.thumbnails[0]}`;
                }
                if (skin) {
                    skin.style.backgroundImage = this.current?.skinData ? `url("${this.current.skinData}")` : '';
                }
                document.getElementById('btn-account-worlds')?.classList.toggle('disabled', locked);
                document.getElementById('btn-account-captures')?.classList.toggle('disabled', locked);
                if (content && locked) content.innerHTML = '<div style="color:#aaa;">Crie uma conta para liberar seus mundos e capturas.</div>';
                else if (content && !content.innerHTML.trim()) this.showWorlds();
            },

            cycleThumbnail() {
                if (!this.hasAccount()) return this.toggleCreateModal(true);
                const idx = this.thumbnails.indexOf(this.current.thumbnail);
                this.current.thumbnail = this.thumbnails[(idx + 1) % this.thumbnails.length];
                this.save();
                this.render();
            },

            showWorlds() {
                if (!this.hasAccount()) return this.toggleCreateModal(true);
                const content = document.getElementById('account-content');
                const worlds = JSON.parse(localStorage.getItem('blockcraft_worlds_v1') || '[]');
                if (!worlds.length) {
                    content.innerHTML = '<div style="color:#aaa;">Nenhum mundo salvo ainda.</div>';
                    return;
                }
                content.innerHTML = worlds.map((w, index) => `
                    <div class="world-item" onclick="UI.playWorld(${index})">
                        <div class="world-item-title">${MultiplayerUI.escapeHTML(w.name || 'Mundo')}</div>
                        <div class="world-item-details"><span>${MultiplayerUI.escapeHTML(w.mode || '')} | Semente: ${w.seed}</span><span>${new Date(w.timestamp || Date.now()).toLocaleDateString()}</span></div>
                    </div>
                `).join('');
            },

            showCaptures() {
                if (!this.hasAccount()) return this.toggleCreateModal(true);
                document.getElementById('account-content').innerHTML = '<div style="color:#aaa;">Em desenvolvimento</div>';
            },

            openSkinPanel() {
                if (!this.hasAccount()) return this.toggleCreateModal(true);
                document.getElementById('account-skin-modal')?.classList.remove('hidden-tab');
            },

            closeSkinPanel() {
                document.getElementById('account-skin-modal')?.classList.add('hidden-tab');
            },

            importSkin(event) {
                const file = event.target.files && event.target.files[0];
                if (!file || file.type !== 'image/png') return;
                const reader = new FileReader();
                reader.onload = () => {
                    this.current.skinData = reader.result;
                    this.save();
                    this.render();
                    this.closeSkinPanel();
                };
                reader.readAsDataURL(file);
            }
        };

        const MultiplayerUI = {
            currentUser: AccountSystem.current,
            friendsList: JSON.parse(localStorage.getItem('blockcraft_mp_friends') || '[]'),
            serversList: JSON.parse(localStorage.getItem('blockcraft_mp_servers') || '[]'),
            pendingRequests: JSON.parse(localStorage.getItem('blockcraft_mp_requests') || '[]'),
            onlinePlayers: {},

            escapeHTML(value) {
                return String(value).replace(/[&<>"']/g, (char) => ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;'
                })[char]);
            },

            checkLogin() {
                AccountSystem.current = JSON.parse(localStorage.getItem(AccountSystem.storageKey) || localStorage.getItem('blockcraft_mp_user') || 'null');
                this.currentUser = AccountSystem.current;
                if (!AccountSystem.hasAccount()) {
                    UI.showScreen('screen-mp-login');
                } else {
                    this.renderLists();
                    NetworkManager.ensureLobbyConnection(() => {
                        if (NetworkManager.socket && NetworkManager.socket.readyState === WebSocket.OPEN) {
                            NetworkManager.socket.send(JSON.stringify({ type: 'presence_request' }));
                        }
                    });
                    UI.showScreen('screen-mp-main');
                }
            },

            saveLogin() {
                AccountSystem.open();
            },

            addServer() {
                const nameInput = document.getElementById('mp-server-name');
                const codeInput = document.getElementById('mp-server-code');
                const name = nameInput.value.trim();
                const code = codeInput.value.trim();

                if (!name || !code) {
                    alert("Preencha o nome e o codigo do servidor!");
                    return;
                }

                this.serversList.push({ name, code });
                localStorage.setItem('blockcraft_mp_servers', JSON.stringify(this.serversList));
                nameInput.value = '';
                codeInput.value = '';
                this.renderLists();
                UI.showScreen('screen-mp-main');
            },

            addFriend() {
                if (!AccountSystem.hasAccount()) {
                    UI.showScreen('screen-mp-login');
                    return;
                }

                const nickInput = document.getElementById('mp-friend-nick');
                const emailInput = document.getElementById('mp-friend-email');
                const nick = nickInput.value.trim();
                const email = emailInput.value.trim();

                if (!nick || !email) {
                    alert("Preencha o Nick e o E-mail do amigo!");
                    return;
                }

                if (this.currentUser && this.currentUser.nick && nick.toLowerCase() === this.currentUser.nick.toLowerCase()) {
                    alert("Voce nao pode adicionar voce mesmo.");
                    return;
                }

                if (this.findFriend(nick)) {
                    alert("Esse jogador ja esta na sua lista de amigos.");
                    return;
                }

                NetworkManager.sendFriendRequest(nick, email);
                nickInput.value = '';
                emailInput.value = '';
                this.renderLists();
                UI.showScreen('screen-mp-main');
            },

            joinFriendWorld(nick) {
                const presence = this.onlinePlayers[String(nick || '').toLowerCase()];
                if (!presence || !presence.world) {
                    alert("Esse amigo nao esta jogando em um mundo agora.");
                    return;
                }
                const worldName = presence.world.name ? presence.world.name : `Mundo de ${nick}`;
                NetworkManager.connect(NetworkManager.defaultServerCode(), worldName, { friendNick: nick });
            },

            saveFriends() {
                localStorage.setItem('blockcraft_mp_friends', JSON.stringify(this.friendsList));
            },

            saveRequests() {
                localStorage.setItem('blockcraft_mp_requests', JSON.stringify(this.pendingRequests));
            },

            findFriend(nick) {
                const wanted = String(nick || '').toLowerCase();
                return this.friendsList.find((friend) => String(friend.nick || '').toLowerCase() === wanted);
            },

            addFriendRecord(nick, email = '') {
                if (!nick || this.findFriend(nick)) return;
                this.friendsList.push({ nick, email, addedAt: Date.now() });
                this.saveFriends();
                this.renderLists();
            },

            receiveFriendRequest(fromNick, fromEmail = '') {
                if (!fromNick || this.findFriend(fromNick)) return;
                const exists = this.pendingRequests.some((req) => String(req.fromNick || '').toLowerCase() === String(fromNick).toLowerCase());
                if (!exists) {
                    this.pendingRequests.push({ fromNick, fromEmail, receivedAt: Date.now() });
                    this.saveRequests();
                }
                this.renderLists();
            },

            acceptFriendRequest(index) {
                const req = this.pendingRequests[index];
                if (!req) return;
                this.pendingRequests.splice(index, 1);
                this.saveRequests();
                this.addFriendRecord(req.fromNick, req.fromEmail);
                NetworkManager.sendFriendResponse(req.fromNick, true);
            },

            declineFriendRequest(index) {
                const req = this.pendingRequests[index];
                if (!req) return;
                this.pendingRequests.splice(index, 1);
                this.saveRequests();
                this.renderLists();
                NetworkManager.sendFriendResponse(req.fromNick, false);
            },

            markPresence(players) {
                this.onlinePlayers = {};
                (players || []).forEach((player) => {
                    if (!player || !player.nick) return;
                    this.onlinePlayers[String(player.nick).toLowerCase()] = player;
                });
                this.renderLists();
            },

            renderLists() {
                const container = document.getElementById('mp-list-container');
                if (!container) return;

                container.innerHTML = '';

                this.serversList.forEach((srv) => {
                    const item = document.createElement('div');
                    item.className = 'friend-item';
                    item.innerHTML = `
                        <div><span style="color:#55ffff;">[SERVER]</span> ${this.escapeHTML(srv.name)}</div>
                        <div style="font-size: 8px; color:#aaa;">${this.escapeHTML(srv.code)}</div>
                    `;
                    item.onclick = () => NetworkManager.connect(srv.code, srv.name);
                    container.appendChild(item);
                });

                this.pendingRequests.forEach((req, index) => {
                    const item = document.createElement('div');
                    item.className = 'friend-item pending';
                    const nick = this.escapeHTML(req.fromNick);
                    item.innerHTML = `
                        <div><span style="color:var(--mc-yellow);">[CONVITE]</span> ${nick}</div>
                        <div style="font-size: 8px; color:#ddd;">${nick} quer tornar seu amigo</div>
                        <div class="friend-request-actions">
                            <button class="friend-accept-btn" onclick="event.stopPropagation(); MultiplayerUI.acceptFriendRequest(${index})">tornar amigos</button>
                            <button class="friend-decline-btn" onclick="event.stopPropagation(); MultiplayerUI.declineFriendRequest(${index})">recusar</button>
                        </div>
                    `;
                    container.appendChild(item);
                });

                this.friendsList.forEach((friend) => {
                    const item = document.createElement('div');
                    const presence = this.onlinePlayers[String(friend.nick || '').toLowerCase()];
                    const isOnline = !!presence;
                    const isPlaying = !!(presence && presence.world);
                    item.className = `friend-item ${isOnline ? 'online' : ''}`;
                    const worldName = isPlaying && presence.world.name ? ` - ${this.escapeHTML(presence.world.name)}` : '';
                    const statusText = isPlaying
                        ? '<span style="color:#55ff55;">Online - Jogando</span>'
                        : isOnline
                            ? '<span style="color:#ffff55;">Online - Menu</span>'
                        : '<span style="color:#aaa;">Offline</span>';
                    item.innerHTML = `
                        <div><span style="color:var(--mc-yellow);">[AMIGO]</span> ${this.escapeHTML(friend.nick)}</div>
                        <div style="font-size: 8px;">${statusText}${worldName}</div>
                    `;
                    if (isPlaying) item.onclick = () => this.joinFriendWorld(friend.nick);
                    container.appendChild(item);
                });

                if (!this.serversList.length && !this.friendsList.length && !this.pendingRequests.length) {
                    const empty = document.createElement('div');
                    empty.className = 'friend-item-empty';
                    empty.textContent = 'Nenhum amigo ou servidor salvo ainda.';
                    container.appendChild(empty);
                }
            }
        };

        class NetworkPlayer {
            constructor(nick, startPos) {
                this.nick = nick;
                this.group = new THREE.Group();
                this.group.position.copy(startPos);

                const matSkin = new THREE.MeshLambertMaterial({ color: 0xeaa27f });
                const matShirt = new THREE.MeshLambertMaterial({ color: 0x00a8a8 });
                const matPants = new THREE.MeshLambertMaterial({ color: 0x3d3d99 });
                const matShoes = new THREE.MeshLambertMaterial({ color: 0x555555 });

                const addPart = (w, h, d, x, y, z, mat) => {
                    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
                    mesh.position.set(x, y, z);
                    this.group.add(mesh);
                    return mesh;
                };

                this.head = addPart(0.5, 0.5, 0.5, 0, 1.5, 0, matSkin);
                this.torso = addPart(0.5, 0.75, 0.25, 0, 0.875, 0, matShirt);
                this.armL = addPart(0.25, 0.75, 0.25, -0.375, 0.875, 0, matSkin);
                this.armR = addPart(0.25, 0.75, 0.25, 0.375, 0.875, 0, matSkin);
                this.legL = addPart(0.25, 0.5, 0.25, -0.125, 0.25, 0, matPants);
                this.legR = addPart(0.25, 0.5, 0.25, 0.125, 0.25, 0, matPants);
                this.shoeL = addPart(0.25, 0.08, 0.25, -0.125, -0.04, 0, matShoes);
                this.shoeR = addPart(0.25, 0.08, 0.25, 0.125, -0.04, 0, matShoes);

                this.group.traverse((obj) => {
                    if (!obj.isMesh) return;
                    obj.castShadow = true;
                    obj.receiveShadow = true;
                });

                this.nameTag = this.createNameTag(nick);
                this.nameTag.position.set(0, 2.0, 0);
                this.group.add(this.nameTag);

                this.targetPos = startPos.clone();
                this.targetRot = 0;
            }

            createNameTag(text) {
                const canvas = document.createElement('canvas');
                canvas.width = 256;
                canvas.height = 64;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                ctx.fillRect(0, 0, 256, 64);
                ctx.font = 'bold 24px "Press Start 2P", sans-serif, monospace';
                ctx.fillStyle = 'white';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(String(text).slice(0, 16), 128, 32);

                const texture = new THREE.CanvasTexture(canvas);
                const material = new THREE.SpriteMaterial({ map: texture, sizeAttenuation: true });
                const sprite = new THREE.Sprite(material);
                sprite.scale.set(1.5, 0.375, 1);
                return sprite;
            }

            updateNetworkState(dt) {
                this.group.position.lerp(this.targetPos, Math.min(1, 10 * dt));

                if (this.group.position.distanceTo(this.targetPos) > 0.05) {
                    const time = performance.now() * 0.01;
                    const swing = Math.sin(time) * 0.5;
                    this.legL.rotation.x = swing;
                    this.legR.rotation.x = -swing;
                    this.armL.rotation.x = -swing;
                    this.armR.rotation.x = swing;
                } else {
                    this.legL.rotation.x = 0;
                    this.legR.rotation.x = 0;
                    this.armL.rotation.x = 0;
                    this.armR.rotation.x = 0;
                }

                this.group.rotation.y += (this.targetRot - this.group.rotation.y) * Math.min(1, 8 * dt);
            }
        }

        const NetworkManager = {
            players: {},
            simulationTimers: [],
            socket: null,
            clientId: null,
            lastSend: 0,
            lobbyOnly: false,
            pendingOpenAction: null,
            targetFriendNick: null,

            disconnect() {
                if (this.socket) {
                    try { this.socket.close(); } catch {}
                    this.socket = null;
                }
                Object.values(this.players).forEach((player) => {
                    if (player.group && player.group.parent) {
                        player.group.parent.remove(player.group);
                    }
                });
                this.players = {};
                this.simulationTimers.forEach((timer) => clearInterval(timer));
                this.simulationTimers = [];
                this.lobbyOnly = false;
                this.targetFriendNick = null;
            },

            normalizeServerAddress(code) {
                const raw = String(code || '').trim();
                if (!raw) return this.normalizeServerAddress(this.defaultServerCode());
                if (raw.startsWith('ws://') || raw.startsWith('wss://')) return raw;
                if (raw.startsWith('http://')) return raw.replace(/^http:\/\//, 'ws://').replace(/\/$/, '') + '/mp';
                if (raw.startsWith('https://')) return raw.replace(/^https:\/\//, 'wss://').replace(/\/$/, '') + '/mp';
                return `ws://${raw.replace(/\/$/, '')}/mp`;
            },

            defaultServerCode() {
                return `${location.hostname || 'localhost'}:412`;
            },

            getCurrentWorldInfo() {
                if (!gameState.inGame) return null;
                const world = gameState.currentWorld || {};
                return {
                    name: world.name || 'Mundo BlockCraft',
                    seed: world.seed || 12345,
                    mode: world.mode || GAME_MODES.CREATIVE,
                    worldIndex: gameState.worldIndex
                };
            },

            connect(serverCode, label = 'Servidor LAN', options = {}) {
                this.disconnect();
                MultiplayerUI.currentUser = AccountSystem.current || MultiplayerUI.currentUser;
                const user = MultiplayerUI.currentUser || { nick: 'Player', email: '' };
                const url = this.normalizeServerAddress(serverCode);
                this.lobbyOnly = !!options.lobbyOnly;
                this.targetFriendNick = options.friendNick || null;
                if (!this.lobbyOnly && typeof Chat !== 'undefined') Chat.addLog(`Conectando em ${url}...`, '#ffff55');

                this.socket = new WebSocket(url);
                this.socket.onopen = () => {
                    this.socket.send(JSON.stringify({
                        type: 'hello',
                        nick: user.nick || 'Player',
                        email: user.email || '',
                        world: this.getCurrentWorldInfo()
                    }));
                };
                this.socket.onmessage = (event) => {
                    let data;
                    try { data = JSON.parse(event.data); } catch { return; }
                    this.handleMessage(data, label);
                };
                this.socket.onclose = () => {
                    if (!this.lobbyOnly && typeof Chat !== 'undefined') Chat.addLog('Conexão multiplayer encerrada.', '#ff7777');
                };
                this.socket.onerror = () => {
                    alert('Não foi possível conectar ao servidor multiplayer. Use algo como 192.168.3.251:412 e confirme que todos abriram o jogo pelo IP da rede.');
                };
            },

            handleMessage(data, label) {
                if (data.type === 'welcome') {
                    this.clientId = data.id;
                    if (this.lobbyOnly) {
                        MultiplayerUI.markPresence(data.players || []);
                        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
                            this.socket.send(JSON.stringify({ type: 'presence_request' }));
                        }
                        if (this.pendingOpenAction) {
                            const action = this.pendingOpenAction;
                            this.pendingOpenAction = null;
                            action();
                        }
                        return;
                    }
                    const mpWorld = {
                        name: `Multiplayer ${label}`,
                        mode: GAME_MODES.CREATIVE,
                        seed: data.seed || 12345,
                        modifiedBlocks: {},
                        blockStates: {},
                        timestamp: Date.now(),
                        activeMods: []
                    };
                    gameState.worldIndex = -1;
                    gameState.currentWorld = mpWorld;
                    Engine.loadWorldData(mpWorld);
                    gameState.inGame = true;
                    UI.resumeGame();
                    UI.renderInventory();
                    UI.renderStatusBars();
                    document.getElementById('hotbar-container').classList.remove('hud-hidden');
                    document.getElementById('crosshair').classList.remove('hud-hidden');
                    document.getElementById('debug').classList.remove('hud-hidden');
                    (data.players || []).forEach(p => this.upsertPlayer(p.id, p.nick, p.state));
                    if (typeof Chat !== 'undefined') Chat.addLog('Conectado ao multiplayer LAN.', '#55ff55');
                } else if (data.type === 'join') {
                    this.upsertPlayer(data.id, data.nick, data.state);
                    if (typeof Chat !== 'undefined') Chat.addLog(`${data.nick} entrou no jogo.`, '#ffff55');
                } else if (data.type === 'state') {
                    this.upsertPlayer(data.id, data.nick, data.state);
                } else if (data.type === 'leave') {
                    const player = this.players[data.id];
                    if (player && player.group && player.group.parent) player.group.parent.remove(player.group);
                    delete this.players[data.id];
                } else if (data.type === 'chat' && typeof Chat !== 'undefined') {
                    Chat.addLog(`<${data.nick}> ${data.text}`, '#aaffaa');
                } else if (data.type === 'presence') {
                    MultiplayerUI.markPresence(data.players || []);
                } else if (data.type === 'friend_request') {
                    MultiplayerUI.receiveFriendRequest(data.fromNick, data.fromEmail);
                } else if (data.type === 'friend_result') {
                    alert(data.message || (data.ok ? 'Convite enviado.' : 'Nao foi possivel enviar o convite.'));
                } else if (data.type === 'friend_response') {
                    if (data.accepted) {
                        MultiplayerUI.addFriendRecord(data.fromNick, data.fromEmail);
                        alert(`${data.fromNick} aceitou seu convite de amizade.`);
                    }
                } else if (data.type === 'login_error') {
                    alert(data.message || 'Não foi possível entrar no multiplayer.');
                    this.disconnect();
                    UI.showScreen('screen-title');
                }
            },

            ensureLobbyConnection(action) {
                if (this.socket && this.socket.readyState === WebSocket.OPEN) {
                    action();
                    return;
                }
                this.pendingOpenAction = action;
                this.connect(this.defaultServerCode(), 'Lobby', { lobbyOnly: true });
            },

            sendFriendRequest(nick, email) {
                this.ensureLobbyConnection(() => {
                    this.socket.send(JSON.stringify({ type: 'friend_request', toNick: nick, toEmail: email }));
                });
            },

            sendFriendResponse(nick, accepted) {
                this.ensureLobbyConnection(() => {
                    this.socket.send(JSON.stringify({ type: 'friend_response', toNick: nick, accepted: !!accepted }));
                });
            },

            upsertPlayer(id, nick, state) {
                if (!id || id === this.clientId || !Engine.scene) return;
                const pos = state && state.pos
                    ? new THREE.Vector3(state.pos.x, state.pos.y, state.pos.z)
                    : Engine.yawObj.position.clone().add(new THREE.Vector3(2, 0, 2));
                if (!this.players[id]) {
                    const entity = new NetworkPlayer(nick || `Player${id}`, pos);
                    Engine.scene.add(entity.group);
                    this.players[id] = entity;
                }
                if (state && state.pos) {
                    this.players[id].targetPos.set(state.pos.x, state.pos.y, state.pos.z);
                    this.players[id].targetRot = state.rot || 0;
                }
            },

            simulateConnection(friendNick) {
                this.disconnect();
                document.exitPointerLock();

                const mpWorld = {
                    name: `Mundo de ${friendNick}`,
                    mode: GAME_MODES.CREATIVE,
                    seed: 12345,
                    chunks: {},
                    modifiedBlocks: {},
                    blockStates: {},
                    timestamp: Date.now(),
                    activeMods: []
                };

                gameState.worldIndex = -1;
                gameState.currentWorld = mpWorld;
                Engine.loadWorldData(mpWorld);
                gameState.inGame = true;
                UI.resumeGame();
                UI.renderInventory();
                UI.renderStatusBars();
                document.getElementById('hotbar-container').classList.remove('hud-hidden');
                document.getElementById('crosshair').classList.remove('hud-hidden');
                document.getElementById('debug').classList.remove('hud-hidden');

                setTimeout(() => {
                    if (!gameState.inGame || !Engine.scene) return;

                    const startPos = new THREE.Vector3(
                        Engine.yawObj.position.x + 3,
                        Engine.yawObj.position.y,
                        Engine.yawObj.position.z - 3
                    );
                    const friendEntity = new NetworkPlayer(friendNick, startPos);
                    Engine.scene.add(friendEntity.group);
                    this.players[friendNick] = friendEntity;

                    if (typeof Chat !== 'undefined') Chat.addLog(`${friendNick} entrou no jogo.`, "#ffff55");

                    const timer = setInterval(() => {
                        if (!this.players[friendNick]) return;
                        const time = performance.now() * 0.001;
                        friendEntity.targetPos.x = startPos.x + Math.sin(time) * 3;
                        friendEntity.targetPos.z = startPos.z + Math.cos(time) * 3;
                        friendEntity.targetPos.y = startPos.y + Math.abs(Math.sin(time * 5)) * 0.8;
                        friendEntity.targetRot = Math.atan2(
                            friendEntity.targetPos.x - friendEntity.group.position.x,
                            friendEntity.targetPos.z - friendEntity.group.position.z
                        );
                    }, 50);
                    this.simulationTimers.push(timer);
                }, 2000);
            },

            update(dt) {
                if (this.socket && this.socket.readyState === WebSocket.OPEN && gameState.inGame && Engine.yawObj) {
                    this.lastSend += dt;
                    if (this.lastSend >= 0.05) {
                        this.lastSend = 0;
                        this.socket.send(JSON.stringify({
                            type: 'state',
                            world: this.getCurrentWorldInfo(),
                            state: {
                                pos: {
                                    x: Engine.yawObj.position.x,
                                    y: Engine.yawObj.position.y,
                                    z: Engine.yawObj.position.z
                                },
                                rot: Engine.yawObj.rotation.y
                            }
                        }));
                    }
                }
                for (const id in this.players) {
                    this.players[id].updateNetworkState(dt);
                }
            }
        };

        /**
         * ============================================================================
         * SISTEMA MOBILE: TOQUE NA TELA, D-PAD, TELA CHEIA E GESTOS
         * ============================================================================
         */
        const MobileUI = {
            isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || ('ontouchstart' in window),
            lookTouchId: null,
            lastTouchX: 0,
            lastTouchY: 0,
            blockTimer: null,
            isHolding: false,
            didLookMove: false,

            init() {
                if (!this.isMobile) return;

                const fullscreenButton = document.getElementById('mob-fullscreen');
                if (fullscreenButton) fullscreenButton.style.display = 'flex';

                this.setupControls();
                this.setupTouchScreen();
                this.setupHotbarTouch();
            },

            showHUD() {
                if (!this.isMobile) return;
                const hud = document.getElementById('mobile-hud');
                if (hud) hud.style.display = 'block';
            },

            hideHUD() {
                if (!this.isMobile) return;
                const hud = document.getElementById('mobile-hud');
                if (hud) hud.style.display = 'none';
                this.releaseMovement();
                Engine.mouseState.left = false;
                Engine.mouseState.right = false;
            },

            toggleFullscreen() {
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch((err) => console.log(err));
                } else {
                    document.exitFullscreen();
                }
            },

            releaseMovement() {
                Engine.keys.w = false;
                Engine.keys.a = false;
                Engine.keys.s = false;
                Engine.keys.d = false;
                Engine.keys.space = false;
                Engine.keys.shift = false;
            },

            setupControls() {
                const bindTouch = (id, keyName) => {
                    const btn = document.getElementById(id);
                    if (!btn) return;

                    const press = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        Engine.keys[keyName] = true;
                    };

                    const release = (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        Engine.keys[keyName] = false;
                    };

                    btn.addEventListener('touchstart', press, { passive: false });
                    btn.addEventListener('touchend', release, { passive: false });
                    btn.addEventListener('touchcancel', release, { passive: false });
                    btn.addEventListener('pointerdown', press);
                    btn.addEventListener('pointerup', release);
                    btn.addEventListener('pointerleave', release);
                };

                bindTouch('mob-up', 'w');
                bindTouch('mob-down', 's');
                bindTouch('mob-left', 'a');
                bindTouch('mob-right', 'd');
                bindTouch('mob-crouch', 'shift');
                bindTouch('mob-jump', 'space');
            },

            setupTouchScreen() {
                document.addEventListener('touchstart', (e) => {
                    if (!this.isMobile || !gameState.inGame || gameState.isPaused || gameState.isInventoryOpen) return;
                    if (e.target.closest('#mobile-hud') || e.target.closest('#hotbar') || e.target.closest('.overlay')) return;

                    const touch = e.changedTouches[0];
                    this.lookTouchId = touch.identifier;
                    this.lastTouchX = touch.pageX;
                    this.lastTouchY = touch.pageY;
                    this.isHolding = false;
                    this.didLookMove = false;
                    Engine.mouseState.left = false;
                    Engine.mouseState.right = false;

                    clearTimeout(this.blockTimer);
                    this.blockTimer = setTimeout(() => {
                        this.isHolding = true;
                        Engine.mouseState.left = true;
                    }, 350);
                }, { passive: false });

                document.addEventListener('touchmove', (e) => {
                    if (!this.isMobile || !gameState.inGame || gameState.isPaused || gameState.isInventoryOpen) return;

                    for (let i = 0; i < e.changedTouches.length; i++) {
                        const touch = e.changedTouches[i];
                        if (touch.identifier !== this.lookTouchId) continue;

                        const deltaX = touch.pageX - this.lastTouchX;
                        const deltaY = touch.pageY - this.lastTouchY;

                        if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
                            this.didLookMove = true;
                            clearTimeout(this.blockTimer);
                            Engine.mouseState.left = false;
                        }

                        Engine.yawObj.rotation.y -= deltaX * 0.005;
                        Engine.pitchObj.rotation.x -= deltaY * 0.005;
                        Engine.pitchObj.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, Engine.pitchObj.rotation.x));

                        this.lastTouchX = touch.pageX;
                        this.lastTouchY = touch.pageY;
                        e.preventDefault();
                    }
                }, { passive: false });

                document.addEventListener('touchend', (e) => {
                    if (!this.isMobile || !gameState.inGame || gameState.isPaused || gameState.isInventoryOpen) return;

                    for (let i = 0; i < e.changedTouches.length; i++) {
                        const touch = e.changedTouches[i];
                        if (touch.identifier !== this.lookTouchId) continue;

                        this.lookTouchId = null;
                        clearTimeout(this.blockTimer);
                        Engine.mouseState.left = false;

                        if (!this.isHolding && !this.didLookMove) {
                            Engine.mouseState.right = true;
                            setTimeout(() => {
                                Engine.mouseState.right = false;
                            }, 80);
                        }
                    }
                }, { passive: false });

                document.addEventListener('touchcancel', () => {
                    this.lookTouchId = null;
                    clearTimeout(this.blockTimer);
                    Engine.mouseState.left = false;
                    Engine.mouseState.right = false;
                }, { passive: false });
            },

            setupHotbarTouch() {
                document.addEventListener('pointerdown', (e) => {
                    if (!this.isMobile || !gameState.inGame || gameState.isPaused) return;
                    const slot = e.target.closest('#hotbar .slot');
                    if (!slot) return;

                    const match = slot.id.match(/^slot-(\d+)$/);
                    if (!match) return;

                    currentSlot = parseInt(match[1], 10);
                    UI.renderInventory();
                    e.preventDefault();
                });
            }
        };

        const FriendsSystem = {
            friends: [],
            requests: [],

            init() {
                const data = JSON.parse(localStorage.getItem('blockcraft_friends') || '{"friends":[],"requests":[]}');
                this.friends = Array.isArray(data.friends) ? data.friends : [];
                this.requests = Array.isArray(data.requests) ? data.requests : [];
                this.render();
            },

            escapeHTML(value) {
                return String(value).replace(/[&<>"']/g, char => ({
                    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
                })[char]);
            },

            save() {
                localStorage.setItem('blockcraft_friends', JSON.stringify({
                    friends: this.friends,
                    requests: this.requests
                }));
                this.render();
            },

            sendRequest() {
                const input = document.getElementById('friend-input');
                if (!input) return;
                const nick = input.value.trim().replace(/['"]/g, '').slice(0, 24);
                if (nick && !this.friends.includes(nick) && !this.requests.includes(nick)) {
                    this.requests.push(nick);
                    input.value = '';
                    this.save();
                    if (typeof Chat !== 'undefined') Chat.addLog(`Convite enviado para ${nick}!`, '#aaffaa');
                }
            },

            accept(nick) {
                this.requests = this.requests.filter(n => n !== nick);
                if (!this.friends.includes(nick)) this.friends.push(nick);
                this.save();
            },

            remove(nick, isRequest) {
                if (isRequest) this.requests = this.requests.filter(n => n !== nick);
                else this.friends = this.friends.filter(n => n !== nick);
                this.save();
            },

            render() {
                const reqList = document.getElementById('friend-requests-list');
                const frList = document.getElementById('friends-list');
                if (!reqList || !frList) return;

                reqList.innerHTML = this.requests.map(nick => {
                    const safe = this.escapeHTML(nick);
                    return `<div class="friend-row"><span><b>${safe}</b> quer ser seu amigo!</span><span><button onclick="FriendsSystem.accept('${safe}')">✅</button><button onclick="FriendsSystem.remove('${safe}', true)">🗑️</button></span></div>`;
                }).join('') || '<div class="friend-empty">Nenhum pedido pendente.</div>';

                frList.innerHTML = this.friends.map(nick => {
                    const safe = this.escapeHTML(nick);
                    return `<div class="friend-row"><span>🟩 ${safe}</span><button onclick="FriendsSystem.remove('${safe}', false)">🗑️</button></div>`;
                }).join('') || '<div class="friend-empty">Você ainda não tem amigos adicionados.</div>';
            }
        };

        const Chat = {
            isOpen: false,

            init() {
                const input = document.getElementById('chat-input');
                input.addEventListener('keydown', (e) => e.stopPropagation());
                input.addEventListener('keyup', (e) => {
                    if (e.key === 'Enter') {
                        this.send(input.value);
                    } else if (e.key === 'Escape') {
                        this.close();
                    }
                });
            },

            open() {
                if (!gameState.inGame) return;
                this.isOpen = true;
                document.getElementById('screen-chat').style.display = 'block';
                const input = document.getElementById('chat-input');
                input.value = '';
                setTimeout(() => input.focus(), 50);
            },

            close() {
                this.isOpen = false;
                document.getElementById('screen-chat').style.display = 'none';
                document.getElementById('chat-input').blur();
            },

            send(text) {
                if (!text.trim()) { this.close(); return; }
                if (text.startsWith('/')) {
                    this.processCommand(text);
                } else {
                    this.addLog(`[Player]: ${text}`, "white");
                }
                this.close();
            },

            addLog(text, color = "white") {
                const log = document.getElementById('chat-log');
                if (!log) return;
                const line = document.createElement('div');
                line.className = 'chat-line';
                line.style.color = color;
                line.textContent = text;
                log.appendChild(line);
                while (log.children.length > 100) log.removeChild(log.firstChild);
                log.scrollTop = log.scrollHeight;
            },

            processCommand(text) {
                const parts = text.slice(1).trim().split(/\s+/);
                const cmd = (parts[0] || '').toLowerCase();

                if (cmd === 'help') {
                    this.addLog("Comandos: /help, /gamemode <criativo|sobrevivencia>, /time <day|night>, /heal", "#aaaaaa");
                } else if (cmd === 'gamemode' || cmd === 'gm') {
                    if (!gameState.currentWorld) return;
                    const mode = (parts[1] || '').toLowerCase();
                    if (mode === 'creative' || mode === 'criativo' || mode === 'c') {
                        gameState.currentWorld.mode = GAME_MODES.CREATIVE;
                    } else if (mode === 'survival' || mode === 'sobrevivencia' || mode === 's') {
                        gameState.currentWorld.mode = GAME_MODES.SURVIVAL;
                    } else {
                        this.addLog("Uso: /gamemode criativo|sobrevivencia", "#ff5555");
                        return;
                    }
                    document.getElementById('btn-ingame-mode').innerText = `MODO: ${gameState.currentWorld.mode}`;
                    document.getElementById('debugMode').innerText = gameState.currentWorld.mode;
                    Engine.playerState.isFlying = (gameState.currentWorld.mode === GAME_MODES.CREATIVE);
                    ensureCreativeSpawnEggs();
                    ensureAdvancedCreativeItems();
                    UI.renderInventory();
                    UI.renderStatusBars();
                    this.addLog(`Modo alterado para ${gameState.currentWorld.mode}`, "#55ff55");
                } else if (cmd === 'time') {
                    if (!Engine.dayNight) return;
                    const arg = (parts[1] || '').toLowerCase();
                    if (arg === 'day' || arg === 'dia') Engine.dayNight.time = 0.25;
                    else if (arg === 'night' || arg === 'noite') Engine.dayNight.time = 0.55;
                    else {
                        this.addLog("Uso: /time day|night", "#ff5555");
                        return;
                    }
                    this.addLog("Horário alterado.", "#55ff55");
                } else if (cmd === 'heal') {
                    gameState.player.health = gameState.player.maxHealth;
                    gameState.player.hunger = gameState.player.maxHunger;
                    UI.renderStatusBars();
                    this.addLog("Vida e fome restauradas.", "#55ff55");
                } else {
                    this.addLog(`Comando desconhecido: /${cmd}`, "#ff5555");
                }
            }
        };

        window.onload = () => {
            Chat.init();
            FriendsSystem.init();
            UI.init();
            MobileUI.init();
            UI.showScreen('screen-title');
        };
