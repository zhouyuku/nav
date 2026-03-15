/**
 * Express 开发服务器
 * 用于开发模式下实时预览 EJS 模板渲染效果
 * 运行: pnpm start 或 node server.js
 */

const express = require('express');
const path = require('path');
const ejs = require('ejs');

// 加载数据
const navData = require('./data/navData');
const fetchFavicon = require('./api/fetch-favicon');
const dataApi = require('./api/data');

// 创建 Express 应用
const app = express();
const PORT = process.env.PORT || 5000;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 配置
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// ========== 页面路由 ==========

// 首页
app.get('/', (req, res) => {
  // 清除缓存，重新加载数据
  delete require.cache[require.resolve('./data/navData')];
  const freshData = require('./data/navData');
  res.render('index', {
    site: freshData.site,
    categories: freshData.categories,
    links: freshData.links
  });
});

// 管理后台
app.get('/admin', (req, res) => {
  // 清除缓存，重新加载数据
  delete require.cache[require.resolve('./data/navData')];
  const freshData = require('./data/navData');
  res.render('admin', {
    site: freshData.site,
    categories: freshData.categories,
    links: freshData.links
  });
});

// ========== API 路由 ==========

// 获取数据
app.get('/api/data', (req, res) => {
  // 清除缓存，重新加载数据
  delete require.cache[require.resolve('./data/navData')];
  const freshData = require('./data/navData');
  res.json(freshData);
});

// 获取网站 Favicon
app.get('/api/fetch-favicon', fetchFavicon);

// ========== 链接 API ==========

// 获取所有链接
app.get('/api/links', dataApi.getLinks);

// 添加链接
app.post('/api/links', dataApi.addLink);

// 更新链接
app.put('/api/links', dataApi.updateLink);

// 删除链接
app.delete('/api/links/:id', dataApi.deleteLink);

// ========== 分类 API ==========

// 获取所有分类
app.get('/api/categories', dataApi.getCategories);

// 添加分类
app.post('/api/categories', dataApi.addCategory);

// 更新分类
app.put('/api/categories', dataApi.updateCategory);

// 删除分类
app.delete('/api/categories/:id', dataApi.deleteCategory);

// ========== 网站信息 API ==========

// 更新网站信息
app.post('/api/site-info', dataApi.updateSiteInfo);

// ========== 启动服务器 ==========

app.listen(PORT, () => {
  console.log('\n🚀 服务器已启动！');
  console.log(`📍 首页地址: http://localhost:${PORT}`);
  console.log(`📍 管理后台: http://localhost:${PORT}/admin`);
  console.log('💡 按 Ctrl+C 停止服务器\n');
});
