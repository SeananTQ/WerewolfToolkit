import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

// 部署步骤组件
function DeploymentStep({ 
  number, 
  title, 
  description, 
  code 
}: { 
  number: number; 
  title: string; 
  description: string; 
  code?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: number * 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-l-4 border-indigo-500"
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold text-lg">
          {number}
        </div>
        <div className="ml-4 flex-grow">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{description}</p>
          
          {code && (
            <div className="mt-3 bg-gray-100 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
              {code}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function DeploymentGuide() {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950 p-4">
      <div className="max-w-3xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 pt-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 dark:text-indigo-300">
            部署指南
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-3">
            如何将您的静态网站部署到扣子平台
          </p>
        </motion.div>

        {/* 部署步骤卡片 */}
        <div className="space-y-6">
          {/* 步骤1 */}
          <DeploymentStep 
            number={1}
            title="准备您的代码"
            description="确保您的项目已经完成开发，并且通过了本地测试。确保您已经创建了一个合理的.gitignore文件。"
          />
          
           {/* 步骤2 */}
          <DeploymentStep 
            number={2}
            title="安装依赖并构建项目"
            description="在您的项目根目录运行以下命令，安装所有依赖并构建生产版本的应用。"
            code="pnpm install && pnpm build"
          />
          
          {/* 步骤3 */}
          <DeploymentStep 
            number={3}
            title="准备部署文件"
            description="构建完成后，您的项目会在dist目录下生成可部署的文件。对于扣子平台，您可以直接上传dist目录中的所有内容。"
          />
          
          {/* 步骤4 */}
          <DeploymentStep 
            number={4}
            title="访问扣子平台"
            description="前往扣子平台（coze.cn）并登录您的账号。"
          />
          
           {/* 步骤5 */}
          <DeploymentStep 
            number={5}
            title="创建新的应用"
            description="在扣子平台上，点击'创建新应用'，选择'静态网站'类型。"
          />
          
          {/* 步骤6 */}
          <DeploymentStep 
            number={6}
            title="上传并部署"
            description="上传dist目录中的所有文件（不要上传dist文件夹本身），填写应用名称和描述，然后点击'部署'按钮。"
          />
          
          {/* 步骤7 */}
          <DeploymentStep 
            number={7}
            title="访问您的网站"
            description="部署完成后，扣子平台会为您分配一个唯一的URL，您可以通过这个URL访问您的网站并分享给朋友。"
          />
        </div>

        {/* 提示信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 p-6 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-100 dark:border-blue-800"
        >
          <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 flex items-center">
            <i className="fa-solid fa-circle-info mr-2"></i> 提示
          </h3>
           <ul className="mt-3 space-y-2 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>确保您的项目中包含正确的index.html文件作为入口点。</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>如果您的应用使用路由，确保配置了正确的重定向规则。</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>定期更新您的应用以获取最新功能和安全修复。</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>此项目已经过优化，可以直接在扣子平台部署使用。</span>
            </li>
          </ul>
        </motion.div>
        
        {/* 返回首页按钮 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-center"
        >
            <a 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full transition duration-300 shadow-lg"
          >
            <i className="fa-solid fa-arrow-left mr-2"></i> 返回狼人杀工具
          </a>
        </motion.div>
      </div>
    </div>
  );
}