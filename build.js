/**
 * 构建脚本 - 将 EJS 模板编译为纯静态 HTML
 * 运行: node build.js
 * 输出: dist/index.html (无需服务器，直接双击打开可用)
 */

const ejs = require('ejs');
const fs = require('fs');
const path = require('path');

// 配置
const config = {
  viewsDir: path.join(__dirname, 'views'),
  dataDir: path.join(__dirname, 'data'),
  outputDir: path.join(__dirname, 'dist')
};

// 构建任务列表
const buildTasks = [
  { template: 'index.ejs', output: 'index.html' },
  { template: 'admin.ejs', output: 'admin.html' }
];

// 加载数据
function loadData() {
  const navData = require(path.join(config.dataDir, 'navData.js'));
  return navData;
}

// 确保 dist 目录存在
function ensureDistDir() {
  if (!fs.existsSync(config.outputDir)) {
    fs.mkdirSync(config.outputDir, { recursive: true });
    console.log('✅ 创建 dist 目录');
  }
}

// 编译单个模板
async function buildTemplate(templateName, outputName, data) {
  const templatePath = path.join(config.viewsDir, templateName);
  const template = fs.readFileSync(templatePath, 'utf-8');

  const html = await ejs.render(template, {
    site: data.site,
    categories: data.categories,
    links: data.links,
    filename: templatePath
  });

  const outputPath = path.join(config.outputDir, outputName);
  fs.writeFileSync(outputPath, html, 'utf-8');

  return outputPath;
}

// 编译 EJS 为 HTML
async function build() {
  console.log('🚀 开始构建...\n');

  try {
    // 1. 加载数据
    console.log('📦 加载数据...');
    const data = loadData();
    console.log(`   - 分类数量: ${data.categories.length}`);
    console.log(`   - 链接数量: ${data.links.length}\n`);

    // 2. 确保 dist 目录存在
    ensureDistDir();

    // 3. 编译所有模板
    console.log('🔨 编译模板...\n');
    for (const task of buildTasks) {
      console.log(`   📄 ${task.template} → ${task.output}`);
      const outputPath = await buildTemplate(task.template, task.output, data);
      console.log(`      ✅ ${outputPath}`);
    }

    // 4. 完成
    console.log('\n✨ 构建完成！\n');
    console.log('📂 输出目录:', config.outputDir);
    console.log('\n📄 输出文件:');
    for (const task of buildTasks) {
      console.log(`   - ${task.output}`);
    }
    console.log('\n💡 使用方式:');
    console.log('   - 直接双击 dist/index.html 在浏览器中打开');
    console.log('   - 管理后台: dist/admin.html');
    console.log('   - 或使用任意静态文件服务器托管 dist 目录');
    console.log('');

  } catch (error) {
    console.error('❌ 构建失败:', error.message);
    process.exit(1);
  }
}

// 执行构建
build();
