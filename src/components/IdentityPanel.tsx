import { motion } from 'framer-motion';
import { Identity } from '@/types/werewolf';

interface IdentityPanelProps {
  isOpen: boolean;
  identities: Identity[];
  onSelectIdentity: (identity: Identity) => void;
  onClose: () => void;
}

export const IdentityPanel = ({ isOpen, identities, onSelectIdentity, onClose }: IdentityPanelProps) => {
  if (!isOpen) return null;

  // 面板变体 - 优化版
  const panelVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.15, // 减少持续时间，使过渡更利索
        type: "spring",
        damping: 30,
        stiffness: 500 // 增加刚度使动画更干脆
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95,
      transition: { duration: 0.1 } // 减少退出动画时间
    }
  };

  // 按钮变体 - 优化版
  const buttonVariants = {
    hidden: { opacity: 0, y: 5 }, // 减少位移
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.02, // 减少延迟，使动画更紧凑
        duration: 0.15 // 减少持续时间
      }
    })
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }} // 减少过渡时间
        className="overlay active fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* 创建一个居中容器，确保菜单精确居中 */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="identity-panel active bg-gray-800 p-4 rounded-2xl shadow-2xl z-50 grid grid-cols-4 gap-2 border border-gray-700 w-[90vw] max-w-md pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
           {identities.map((identity, index) => (
            <motion.button
              key={index}
              // 移除标签的出现动画
              whileHover={{ scale: 1.05, brightness: 1.1 }}
              whileTap={{ scale: 0.95, transition: { duration: 0.05 } }}
              // 缩短标签宽度，减小水平内边距
              className={`identity-option py-2 sm:py-2.5 px-1 sm:px-1 rounded-lg text-xs font-bold text-white transition-all duration-100 flex items-center justify-center ${
                identity.syncAcrossBoards ? 'border-2 border-yellow-300' : ''
              }`}
              style={{ 
                backgroundColor: identity.color,
                // 增加愚者的文字颜色为黑色系的判断条件
                color: identity.color === '#ffd700' || identity.color === '#c0c0c0' || identity.color === '#ffb3c1' ? '#333' : 'white',
                minHeight: '36px',
                fontSize: '0.7rem'
              }}
              onClick={() => onSelectIdentity(identity)}
              title={identity.syncAcrossBoards ? `${identity.name} - 该标签会同步到所有记录页` : identity.name}
            >
              {identity.name}
              {identity.syncAcrossBoards && (
                <i className="fa-solid fa-link ml-1 text-xs"></i>
              )}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </>
  );
}