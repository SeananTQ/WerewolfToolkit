import { motion } from 'framer-motion';
import { Identity } from '@/types/werewolf';

interface PlayerItemProps {
  playerId: string;
  tags: Identity[];
  onAvatarClick: (playerId: string) => void;
  onTagRemove: (playerId: string, tagIndex: number) => void;
  isActive: boolean;
  onItemClick: (playerId: string) => void;
}

export const PlayerItem = ({ playerId, tags, onAvatarClick, onTagRemove, isActive, onItemClick }: PlayerItemProps) => {
  const handleAvatarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAvatarClick(playerId);
  };

  const handleTagRemove = (e: React.MouseEvent, tagIndex: number) => {
    e.stopPropagation();
    onTagRemove(playerId, tagIndex);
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
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="show"
        whileHover={{ y: -2 }} // 改为略微上升的效果
        transition={{ duration: 0.08 }}
       className={`player-item flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all duration-100 ${
        isActive 
          ? 'bg-gray-600 border-gray-400' // 死亡状态 - 对应颜色较暗的状态
          : 'bg-blue-100 dark:bg-blue-900/30 border-transparent hover:border-blue-500' // 存活状态 - 对应颜色较亮的状态
      }`}
      onClick={() => onItemClick(playerId)}
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.08 }}
        className="player-avatar w-14 h-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl cursor-pointer"
        onClick={handleAvatarClick}
      >
        {playerId}
      </motion.div>
      <div className="player-info flex-1 min-w-0">
        <div className="player-tags flex flex-wrap gap-1.5">
            {tags.map((tag, tagIndex) => (
              <motion.span
                key={tagIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                // 减小圆角弧度，从rounded-full改为rounded-lg
                className={`tag ${tag.type} text-xs rounded-lg px-2 py-1 flex items-center gap-1`}
                style={{ 
                  backgroundColor: tag.color, 
                  // 增加愚者的文字颜色为黑色系的判断条件
                  color: tag.color === '#ffd700' || tag.color === '#c0c0c0' || tag.color === '#ffb3c1' ? '#333' : 'white',
                  fontSize: '0.7rem'
                }}
              >
                {tag.name}
                <span
                  className="tag-remove text-[10px] font-bold cursor-pointer"
                  onClick={(e) => handleTagRemove(e, tagIndex)}
                >
                  ×
                </span>
              </motion.span>
            ))}
        </div>
      </div>
    </motion.div>
  );
}