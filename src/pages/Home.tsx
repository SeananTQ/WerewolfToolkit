import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Home() {
  // 计时器状态
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // 格式化时间显示
  const formatTime = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // 开始计时
  const startTimer = () => {
    if (!isRunning) {
      startTimeRef.current = Date.now() - time;
      timerRef.current = window.setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
      setIsRunning(true);
    }
  };

  // 暂停计时
  const pauseTimer = () => {
    if (isRunning && timerRef.current !== null) {
      clearInterval(timerRef.current);
      setIsRunning(false);
    }
  };

  // 重置计时
  const resetTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
    }
    setTime(0);
    setIsRunning(false);
    setLaps([]);
  };

  // 记录圈速
  const recordLap = () => {
    if (isRunning) {
      setLaps([...laps, time]);
      toast(`圈速记录: ${formatTime(time)}`);
    }
  };

  // 组件卸载时清理计时器
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // 计算每圈的时间差
  const getLapDifference = (index: number) => {
    if (index === 0) return '';
    const diff = laps[index] - laps[index - 1];
    return formatTime(diff);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
      >
        {/* 标题栏 */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 text-center">
          <h1 className="text-2xl font-bold">精准计时器</h1>
          <p className="text-indigo-100 mt-1">记录每一秒的精彩</p>
        </div>

        {/* 计时器显示 */}
        <div className="p-8">
          <motion.div 
            animate={{ 
              scale: isRunning ? [1, 1.02, 1] : 1
            }}
            transition={{ 
              duration: 1, 
              repeat: isRunning ? Infinity : 0 
            }}
            className="text-center mb-8"
          >
            <div className="text-6xl font-mono font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
              {formatTime(time)}
            </div>
          </motion.div>

          {/* 控制按钮 */}
          <div className="flex justify-center gap-4 mb-8">
            {!isRunning ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTimer}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 shadow-lg"
              >
                <i className="fa-solid fa-play"></i> 开始
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={pauseTimer}
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 shadow-lg"
              >
                <i className="fa-solid fa-pause"></i> 暂停
              </motion.button>
            )}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetTimer}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 shadow-lg"
            >
              <i className="fa-solid fa-rotate"></i> 重置
            </motion.button>
            
            {isRunning && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={recordLap}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 shadow-lg"
              >
                <i className="fa-solid fa-flag"></i> 圈速
              </motion.button>
            )}
          </div>

          {/* 圈速记录 */}
          {laps.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center">
                <i className="fa-solid fa-list-ol mr-2"></i> 圈速记录
              </h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 max-h-60 overflow-y-auto">
                {laps.map((lapTime, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600 last:border-0"
                  >
                    <span className="text-gray-600 dark:text-gray-300 font-medium">第 {index + 1} 圈</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">{formatTime(lapTime)}</span>
                    {index > 0 && (
                      <span className="text-sm text-gray-500 dark:text-gray-400">+{getLapDifference(index)}</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

       {/* 底部部署说明按钮 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center"
      >
        <a 
          href="/deployment-guide" 
          className="inline-flex items-center px-5 py-2 bg-indigo-100 dark:bg-indigo-900/50 hover:bg-indigo-200 dark:hover:bg-indigo-800/50 text-indigo-600 dark:text-indigo-300 font-medium rounded-full transition duration-300 shadow-md"
        >
          <i className="fa-solid fa-circle-info mr-2"></i> 如何分享给朋友？
        </a>
      </motion.div>
    </div>
  );
}