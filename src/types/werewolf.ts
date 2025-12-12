// 狼人杀游戏辅助工具类型定义

// 身份类型定义
export interface Identity {
  name: string;
  type: string;
  color: string;
  syncAcrossBoards?: boolean; // 是否同步到所有身份板，默认为false
}

// 玩家标签数据类型
export interface PlayerData {
  [playerId: string]: Identity[];
}

// 标签页数据类型
export interface TabData {
  [tabId: string]: PlayerData;
}

// 计时器状态类型
export interface TimerState {
  [tabId: string]: number | null;
}

// 标签页活动玩家状态类型
export interface ActivePlayersState {
  [tabId: string]: string[];
}