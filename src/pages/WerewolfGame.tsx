import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TabManagement } from '@/components/TabManagement';
import { PlayerGrid } from '@/components/PlayerGrid';
import { IdentityPanel } from '@/components/IdentityPanel';
import { Identity, TabData, ActivePlayersState } from '@/types/werewolf';

// 导入交替显示的文本
import alternateTexts from '@/data/alternateTexts.json';
// 导入身份标签配置
import identities from '@/data/identities.json';
// 定义交替文本类型
interface AlternateText {
  text: string;
  delay: number;
  link: string;
}

// 历史记录状态类型
interface HistoryState {
  tabData: TabData;
  tabs: string[];
  currentTab: string;
  tabCount: number;
  startTime: number;
  formattedTime: string;
  globalDeadPlayers: string[];
}

export default function WerewolfGame() {
  // 状态管理
  const [currentTab, setCurrentTab] = useState('tab1');
  const [currentPlayer, setCurrentPlayer] = useState<string | null>(null);
  const [tabCount, setTabCount] = useState(1);
  const [tabs, setTabs] = useState<string[]>(['tab1']);
  const [tabData, setTabData] = useState<TabData>({
    'tab1': {}
  });
  const [isIdentityPanelOpen, setIsIdentityPanelOpen] = useState(false);
  // 全局死亡玩家状态 - 这个状态在所有标签页中共享
  const [globalDeadPlayers, setGlobalDeadPlayers] = useState<string[]>([]);
  // 存储每个标签页的活动玩家状态
  const [activePlayersState, setActivePlayersState] = useState<ActivePlayersState>({});
  // 操作历史记录
  const [history, setHistory] = useState<HistoryState[]>([]);
  // 当前显示的交替文本索引
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  // 文本切换计时器引用
  const textSwitchTimerRef = useRef<number | null>(null);
  // 全局计时器引用
  const timerRef = useRef<number | null>(null);
  // 全局计时器开始时间
  const [startTime, setStartTime] = useState(Date.now());
  // 全局计时器显示时间
  const [formattedTime, setFormattedTime] = useState('00:00:00');

  // 初始化应用
  useEffect(() => {
    // 启动全局计时器，传递当前时间
    const initialStartTime = Date.now();
    setStartTime(initialStartTime);
    startGlobalTimer(initialStartTime);
    
     // 启动文本切换计时器
    const startTextSwitchTimer = () => {
      if (textSwitchTimerRef.current) {
        clearInterval(textSwitchTimerRef.current);
      }
      
      const currentTextConfig = alternateTexts[currentTextIndex] as AlternateText;
      textSwitchTimerRef.current = window.setInterval(() => {
        setCurrentTextIndex(prev => (prev + 1) % alternateTexts.length);
      }, currentTextConfig.delay || 3000);
    };
    
    // 初始启动文本切换计时器
    startTextSwitchTimer();
    
    // 清理函数
    return () => {
      // 清理计时器
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      // 清理文本切换计时器
      if (textSwitchTimerRef.current) {
        clearInterval(textSwitchTimerRef.current);
        textSwitchTimerRef.current = null;
      }
    };
   }, []);

  // 监听文本索引变化，更新计时器
  useEffect(() => {
    const startTextSwitchTimer = () => {
      if (textSwitchTimerRef.current) {
        clearInterval(textSwitchTimerRef.current);
      }
      
      const currentTextConfig = alternateTexts[currentTextIndex] as AlternateText;
      textSwitchTimerRef.current = window.setInterval(() => {
        setCurrentTextIndex(prev => (prev + 1) % alternateTexts.length);
      }, currentTextConfig.delay || 3000);
    };
    
    // 当文本索引变化时，重新启动计时器
    startTextSwitchTimer();
    
    // 清理函数
    return () => {
      if (textSwitchTimerRef.current) {
        clearInterval(textSwitchTimerRef.current);
      }
    };
  }, [currentTextIndex]);

  // 启动全局计时器
  const startGlobalTimer = (customStartTime?: number) => {
    // 如果计时器已存在，先清除
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    // 使用自定义的开始时间或当前的startTime状态
    const effectiveStartTime = customStartTime !== undefined ? customStartTime : startTime;
    
    // 设置新的计时器
    timerRef.current = window.setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - effectiveStartTime) / 1000);
      const hours = Math.floor(elapsedSeconds / 3600);
      const minutes = Math.floor((elapsedSeconds % 3600) / 60);
      const seconds = elapsedSeconds % 60;
      
      const newFormattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      setFormattedTime(newFormattedTime);
    }, 1000);
  };

  // 停止全局计时器
  const stopGlobalTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // 添加新标签页 - 优化版，支持同步标签
  const addNewTab = () => {
    const newTabCount = tabCount + 1;
    const newTabId = `tab${newTabCount}`;
    
    // 立即添加标签到状态，提高响应速度
    setTabs(prev => [...prev, newTabId]);
    
    // 创建新标签页数据，并复制所有同步标签
    setTabData(prev => {
      const newTabData = { ...prev };
      // 初始化新标签页数据
      newTabData[newTabId] = {};
      
      // 从第一个有数据的标签页复制同步标签
      for (const existingTabId of tabs) {
        const existingTab = prev[existingTabId];
        if (existingTab) {
          // 遍历所有玩家
          for (const playerId in existingTab) {
            const tags = existingTab[playerId];
            if (tags && tags.length > 0) {
              // 筛选出需要同步的标签
              const syncTags = tags.filter(tag => tag.syncAcrossBoards);
              if (syncTags.length > 0) {
                newTabData[newTabId][playerId] = [...syncTags];
              }
            }
          }
        }
      }
      
      return newTabData;
    });
    
    setTabCount(newTabCount);
    
    // 立即切换到新标签页
    setCurrentTab(newTabId);
    
    // 保存当前状态到历史记录
    saveToHistory();
  };

  // 切换标签页 - 优化版
  const switchTab = (tabId: string) => {
    if (tabId === currentTab) return;
    
    // 立即更新当前标签状态，确保页签颜色正确切换
    setCurrentTab(tabId);
    
    // 保存当前标签页的活动玩家状态
    setActivePlayersState(prev => ({
      ...prev,
      [currentTab]: globalDeadPlayers
    }));
    
    // 对于新标签页，死亡状态应始终从全局状态获取
    setActivePlayersState(prev => ({
      ...prev,
      [tabId]: globalDeadPlayers
    }));
  };

  // 关闭标签页 - 优化版
  const closeTab = (tabId: string) => {
    // 确保至少保留一个标签页
    if (tabs.length <= 1) {
      alert('至少需要保留一个记录页');
      return;
    }
    
    // 保存当前状态到历史记录
    saveToHistory();
    
    // 获取要移除的标签索引
    const tabIndex = tabs.indexOf(tabId);
    
    // 从状态中移除标签页数据
    const updatedTabs = tabs.filter(tab => tab !== tabId);
    setTabs(updatedTabs);
    
    // 使用函数式更新确保状态一致性
    setTabData(prev => {
      const newData = { ...prev };
      delete newData[tabId];
      return newData;
    });
    
    // 选择新的当前标签页
    let newCurrentTab: string;
    if (currentTab === tabId) {
      // 如果关闭的是当前标签页，选择前一个标签或第一个标签
      newCurrentTab = tabIndex > 0 ? updatedTabs[tabIndex - 1] : updatedTabs[0];
      setCurrentTab(newCurrentTab);
      
      // 重置活动玩家状态
      setActivePlayersState(prev => ({
        ...prev,
        [newCurrentTab]: globalDeadPlayers
      }));
    }
  };

  // 保存当前状态到历史记录
  const saveToHistory = () => {
    // 深拷贝当前状态
    const currentState: HistoryState = {
      tabData: JSON.parse(JSON.stringify(tabData)),
      tabs: [...tabs],
      currentTab,
      tabCount,
      startTime,
      formattedTime,
      globalDeadPlayers: [...globalDeadPlayers]
    };
    
    // 添加到历史记录，限制历史记录数量以避免内存占用过多
    setHistory(prev => [...prev.slice(-50), currentState]);
  };

  // 重置页面到初始状态
  const resetPage = () => {
    // 停止全局计时器
    stopGlobalTimer();
    
    // 重置为初始状态
    setCurrentTab('tab1');
    setTabs(['tab1']);
    setTabCount(1);
    setTabData({ 'tab1': {} });
    setGlobalDeadPlayers([]);
    setActivePlayersState({});
    
    // 清空历史记录
    setHistory([]);
    
    // 重新开始计时
    const newStartTime = Date.now();
    setStartTime(newStartTime);
    setFormattedTime('00:00:00');
    
    // 重新启动计时器，传递新的开始时间
    startGlobalTimer(newStartTime);
  };

  // 还原上一步操作
  const undoLastAction = () => {
    if (history.length === 0) {
      // 没有可还原的操作
      return;
    }
    
    // 获取上一个状态
    const lastState = history[history.length - 1];
    
    // 停止当前计时器
    stopGlobalTimer();
    
    // 恢复到上一个状态
    setCurrentTab(lastState.currentTab);
    setTabs(lastState.tabs);
    setTabCount(lastState.tabCount);
    setTabData(lastState.tabData);
    setStartTime(lastState.startTime);
    setFormattedTime(lastState.formattedTime);
    
    // 恢复全局死亡玩家状态
    setGlobalDeadPlayers(lastState.globalDeadPlayers);
    
    // 更新历史记录（移除最后一个）
    setHistory(prev => prev.slice(0, -1));
    
    // 重新启动计时器
    startGlobalTimer();
    
    // 确保所有标签页的活动玩家状态与全局状态同步
    setActivePlayersState(prev => {
      const updatedState = { ...prev };
      tabs.forEach(tabId => {
        updatedState[tabId] = lastState.globalDeadPlayers;
      });
      return updatedState;
    });
  };

  // 显示身份面板 - 优化版
  const showIdentityPanel = (playerId: string) => {
    setCurrentPlayer(playerId);
    setIsIdentityPanelOpen(true);
  };

  // 隐藏身份面板 - 优化版
  const hideIdentityPanel = () => {
    setIsIdentityPanelOpen(false);
    // 延迟重置当前玩家，确保动画完成
    setTimeout(() => {
      setCurrentPlayer(null);
    }, 200);
  };

   // 添加身份标签 - 优化版
  const addIdentityTag = (identity: Identity) => {
    if (!currentPlayer) return;
    
     // 保存当前状态到历史记录
    saveToHistory();
    
      // 保存活动玩家状态
     setActivePlayersState(prev => ({
       ...prev,
       [currentTab]: globalDeadPlayers
     }));
    
    // 更新标签页数据
    setTabData(prev => {
      // 检查是否需要同步到所有身份板
      if (identity.syncAcrossBoards) {
        // 创建一个新的tabData对象
        const newTabData = { ...prev };
        
        // 遍历所有标签页
        tabs.forEach(tabId => {
          newTabData[tabId] = {
            ...newTabData[tabId],
            [currentPlayer]: [
              ...(newTabData[tabId][currentPlayer] || []),
              identity
            ]
          };
        });
        
        return newTabData;
      } else {
        // 只更新当前标签页
        return {
          ...prev,
          [currentTab]: {
            ...prev[currentTab],
            [currentPlayer]: [
              ...(prev[currentTab][currentPlayer] || []),
              identity
            ]
          }
        };
      }
    });
    
    // 隐藏身份面板
    hideIdentityPanel();
  };

  // 移除标签 - 优化版，支持同步标签删除
  const removeTag = (playerId: string, tagIndex: number) => {
     // 保存当前状态到历史记录
    saveToHistory();
    
     // 保存活动玩家状态
     setActivePlayersState(prev => ({
       ...prev,
       [currentTab]: globalDeadPlayers
     }));
    
    setTabData(prev => {
      // 获取要删除的标签
      const tagToRemove = prev[currentTab][playerId]?.[tagIndex];
      // 检查该标签是否需要同步到所有身份板
      const shouldSyncAcrossBoards = tagToRemove?.syncAcrossBoards || false;
      
      if (shouldSyncAcrossBoards) {
        // 创建一个新的tabData对象
        const newTabData = { ...prev };
        
        // 遍历所有标签页，删除相同的标签
        tabs.forEach(tabId => {
          const playerTags = [...(newTabData[tabId][playerId] || [])];
          // 查找相同的标签并删除
          const indexToRemove = playerTags.findIndex(tag => 
            tag.name === tagToRemove.name && 
            tag.color === tagToRemove.color && 
            tag.type === tagToRemove.type
          );
          
          if (indexToRemove !== -1) {
            playerTags.splice(indexToRemove, 1);
            newTabData[tabId][playerId] = playerTags;
          }
        });
        
        return newTabData;
      } else {
        // 只更新当前标签页
        const updatedPlayerTags = [...(prev[currentTab][playerId] || [])];
        updatedPlayerTags.splice(tagIndex, 1);
        
        return {
          ...prev,
          [currentTab]: {
            ...prev[currentTab],
            [playerId]: updatedPlayerTags
          }
        };
      }
    });
  };

   // 切换玩家项状态 - 现在支持全局同步
  const togglePlayerItemState = (playerId: string) => {
    // 先保存当前状态到历史记录
    saveToHistory();
    
    // 更新全局死亡玩家列表
    const updatedGlobalDeadPlayers = globalDeadPlayers.includes(playerId)
      ? globalDeadPlayers.filter(id => id !== playerId)
      : [...globalDeadPlayers, playerId];
    
    setGlobalDeadPlayers(updatedGlobalDeadPlayers);
    
    // 同步更新所有标签页的活动玩家状态
    setActivePlayersState(prev => {
      const updatedState = { ...prev };
      tabs.forEach(tabId => {
        updatedState[tabId] = updatedGlobalDeadPlayers;
      });
      return updatedState;
    });
  };

  return (
    <div className="min-h-screen bg-[#21427C] text-gray-100 p-2 sm:p-4">
       <div className="container max-w-5xl mx-auto bg-gray-800/95 rounded-xl shadow-2xl border border-gray-700 overflow-hidden min-h-[768px] relative">
        {/* 标签管理区域 */}
        <TabManagement
          tabs={tabs}
          activeTab={currentTab}
          onAddTab={addNewTab}
          onSwitchTab={switchTab}
          onCloseTab={closeTab}
        />

        {/* 玩家信息标注区域 - 固定高度容器 */}
         <div className="relative h-[calc(100%-154px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <PlayerGrid
               tabId={currentTab}
                playerData={tabData[currentTab]}
                activePlayers={globalDeadPlayers}
                onAvatarClick={showIdentityPanel}
                onTagRemove={removeTag}
                onItemClick={togglePlayerItemState}
              />
            </motion.div>
          </AnimatePresence>
        </div>

         {/* 底部信息区域 - 固定位置 */}
         <div className="bottom-info absolute bottom-0 left-0 right-0 bg-gray-800/90 p-3 border-t border-gray-700">
             <div className="flex items-center justify-center gap-3">
            {/* 左侧按钮组 - 重开和还原 */}
            <div className="flex items-center gap-2">
             <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="reset-btn bg-gray-600 hover:bg-gray-500 text-white font-bold py-1.5 px-3 rounded-md text-sm flex items-center gap-1 transition-all duration-100"
              onClick={resetPage}
            >
              重开</motion.button>
            
             <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`undo-btn ${history.length > 0 ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-600 cursor-not-allowed'} text-white font-bold py-1.5 px-3 rounded-md text-sm flex items-center gap-1 transition-all duration-100`}
              onClick={undoLastAction}
              disabled={history.length === 0}
            >
              撤销</motion.button>
            </div>
            
             {/* 中间计时器 */}
            <div className="timer text-xl font-bold text-blue-400 h-6">
              {formattedTime}
            </div>
            
            {/* 右侧留空，保持平衡 */}
            <div className="w-[120px]"></div>
          </div>
            <motion.div 
              className="hint-text text-sm text-blue-300 mt-2 h-5 flex items-center justify-center cursor-pointer hover:underline"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const currentTextConfig = alternateTexts[currentTextIndex] as AlternateText;
                if (currentTextConfig?.link) {
                  window.open(currentTextConfig.link, '_blank');
                }
              }}
            >
              {((alternateTexts[currentTextIndex] as AlternateText)?.text || alternateTexts[currentTextIndex])}
            </motion.div>
        </div>

        {/* 身份选择面板 */}
        <IdentityPanel
          isOpen={isIdentityPanelOpen}
          identities={identities}
          onSelectIdentity={addIdentityTag}
          onClose={hideIdentityPanel}
        />
      </div>
    </div>
  );
}