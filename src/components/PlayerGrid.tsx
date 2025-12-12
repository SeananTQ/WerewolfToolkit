import { motion } from 'framer-motion';
import { PlayerItem } from './PlayerItem';
import { Identity } from '@/types/werewolf';

interface PlayerGridProps {
  tabId: string;
  playerData: Record<string, Identity[]>;
  activePlayers: string[];
  onAvatarClick: (playerId: string) => void;
  onTagRemove: (playerId: string, tagIndex: number) => void;
  onItemClick: (playerId: string) => void;
}

export const PlayerGrid = ({
  tabId,
  playerData,
  activePlayers,
  onAvatarClick,
  onTagRemove,
  onItemClick,
}: PlayerGridProps) => {
  // 生成玩家1-12
  const players = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
  
  // 分割玩家为左右两列
  const leftColumnPlayers = players.slice(0, 6);
  const rightColumnPlayers = players.slice(6);

  // 使用framer-motion的自定义变体来创建列表动画 - 修改为同时出现
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      // 移除staggerChildren，确保所有元素同时开始动画
      transition: { duration: 0.15 }
    },
  };
  
  // 玩家身份板的出现动画配置
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98 }, // 初始状态：缩放至98%
    show: { 
      opacity: 1, 
      scale: 1, // 目标状态：100%
      transition: { 
        duration: 0.15, // 动画持续时间，比之前更短
        ease: "easeOut" // 缓动函数，让动画更自然
      }
    }
  };

  return (
     <div className="player-grid-container active p-4 md:p-6 relative pb-[20px] min-h-[calc(100%-100px)]">
      <motion.div 
        className="player-grid grid grid-cols-2 gap-3 md:gap-4 max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div 
          className="player-column flex flex-col gap-3 md:gap-4"
          variants={containerVariants}
        >
          {leftColumnPlayers.map((playerId) => (
            <motion.div key={playerId} variants={itemVariants}>
              <PlayerItem
                playerId={playerId}
                tags={playerData[playerId] || []}
                onAvatarClick={onAvatarClick}
                onTagRemove={onTagRemove}
                isActive={activePlayers.includes(playerId)}
                onItemClick={onItemClick}
              />
            </motion.div>
          ))}
        </motion.div>
        <motion.div 
          className="player-column flex flex-col gap-3 md:gap-4"
          variants={containerVariants}
        >
          {rightColumnPlayers.map((playerId) => (
            <motion.div key={playerId} variants={itemVariants}>
              <PlayerItem
                playerId={playerId}
                tags={playerData[playerId] || []}
                onAvatarClick={onAvatarClick}
                onTagRemove={onTagRemove}
                isActive={activePlayers.includes(playerId)}
                onItemClick={onItemClick}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}