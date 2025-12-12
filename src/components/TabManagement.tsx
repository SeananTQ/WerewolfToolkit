import { motion } from 'framer-motion';

interface TabManagementProps {
  tabs: string[];
  activeTab: string;
  onAddTab: () => void;
  onSwitchTab: (tabId: string) => void;
  onCloseTab: (tabId: string) => void;
}

export const TabManagement = ({ tabs, activeTab, onAddTab, onSwitchTab, onCloseTab }: TabManagementProps) => {
  // 优化版的标签切换动画配置
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.02
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: -3 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.15 }
    }
  };

  // 从tabId中提取固定的页码
  const getTabNumber = (tabId: string): string => {
    // 从"tab1"、"tab2"等格式中提取数字
    const match = tabId.match(/\d+/);
    return match ? match[0] : '';
  };

  return (
    <div className="tab-management bg-gray-800 p-2 border-b-2 border-gray-700 min-h-[52px]">
      {/* 标签容器 - 改为可以换行的flex容器，确保新增页按钮排在最后 */}
      <div className="flex flex-wrap items-center gap-2 p-1">
        {/* 记录页标签 - 使用wrap布局 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tabId, index) => {
            // 从tabId中提取固定的页码，而不是使用索引
            const tabNumber = getTabNumber(tabId);
            return (
              <motion.div
                key={tabId}
                custom={index}
                variants={itemVariants}
                layoutId={`tab-${tabId}`} // 添加layoutId以优化切换动画
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.08 }}
                className={`tab px-3 py-1 rounded-md cursor-pointer text-sm font-bold transition-all duration-100 whitespace-nowrap h-7 flex items-center ${
                  activeTab === tabId 
                    ? 'bg-blue-500 text-white'  // 焦点状态 - 蓝色
                    : 'bg-gray-700 text-gray-300' // 非焦点状态 - 灰色
                }`}
                onClick={() => onSwitchTab(tabId)}
              >
    视角 {tabNumber}
                {/* 只在焦点状态显示删除按钮 */}
                {activeTab === tabId && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="tab-close ml-1.5 cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseTab(tabId);
                    }}
                  >
                    <i className="fa-solid fa-times text-xs"></i>
                  </motion.span>
                )}
              </motion.div>
            );
          })}

          {/* 新增页按钮 - 与标签页样式保持一致，放在所有标签页后面 */}
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: '#4a6572' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.08 }}
            className="add-tab-btn bg-gray-700 text-white py-1 px-3 rounded-md text-sm font-bold flex items-center gap-1.5 transition-all duration-100 h-7 min-w-[75px] shrink-0"
            onClick={onAddTab}
          >
            <i className="fa-solid fa-plus text-xs"></i> 新增视角
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};