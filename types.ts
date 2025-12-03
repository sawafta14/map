export enum Stage {
    PORTAL = 0,
    ARCHIVE = 1,
    MAP = 2,
    MEMORY_HALL = 3,
    FOG_LAKE = 4,
    CAVE_DELUSION = 5,
    CASTLE_CONTROL = 6,
    GAMER_ARENA = 7,
    TOWER = 8,
    FINAL_REALM = 9
}

export interface GameState {
    currentStage: Stage;
    unlockedStage: Stage; // The highest stage unlocked
    inventory: string[];
    delusionLevel: number;
}

export const SOUND_EFFECTS = {
    CLICK: 'click',
    SUCCESS: 'success',
    ERROR: 'error',
    AMBIENT: 'ambient'
};