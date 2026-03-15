/**
 * 数据管理 API
 * 处理链接和分类的增删改操作
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/navData.js');

// 读取数据
function readData() {
  delete require.cache[require.resolve(DATA_FILE)];
  return require(DATA_FILE);
}

// 写入数据
function writeData(data) {
  const content = `/**
 * 导航链接数据配置
 * 所有导航链接、分类、图标统一在此文件管理
 */

const navData = ${JSON.stringify(data, null, 2)};

module.exports = navData;
`;
  fs.writeFileSync(DATA_FILE, content, 'utf-8');
}

// ========== 链接 API ==========

// 获取所有链接
exports.getLinks = (req, res) => {
  const data = readData();
  res.json({ success: true, links: data.links });
};

// 添加链接
exports.addLink = (req, res) => {
  try {
    const data = readData();
    const newLink = req.body;
    
    // 确保 ID 唯一
    const maxId = Math.max(...data.links.map(l => l.id), 0);
    newLink.id = maxId + 1;
    
    data.links.push(newLink);
    writeData(data);
    
    res.json({ success: true, link: newLink });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 更新链接
exports.updateLink = (req, res) => {
  try {
    const data = readData();
    const { id, ...updates } = req.body;
    
    const index = data.links.findIndex(l => l.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: '链接不存在' });
    }
    
    data.links[index] = { ...data.links[index], ...updates };
    writeData(data);
    
    res.json({ success: true, link: data.links[index] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 删除链接
exports.deleteLink = (req, res) => {
  try {
    const data = readData();
    const { id } = req.params;
    
    const index = data.links.findIndex(l => l.id === parseInt(id));
    if (index === -1) {
      return res.status(404).json({ success: false, error: '链接不存在' });
    }
    
    data.links.splice(index, 1);
    writeData(data);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ========== 分类 API ==========

// 获取所有分类
exports.getCategories = (req, res) => {
  const data = readData();
  res.json({ success: true, categories: data.categories });
};

// 添加分类
exports.addCategory = (req, res) => {
  try {
    const data = readData();
    const { id, name, icon } = req.body;
    
    // 检查 ID 是否已存在
    if (data.categories.some(c => c.id === id)) {
      return res.status(400).json({ success: false, error: '分类ID已存在' });
    }
    
    data.categories.push({ id, name, icon: icon || '📁' });
    writeData(data);
    
    res.json({ success: true, category: { id, name, icon } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 更新分类
exports.updateCategory = (req, res) => {
  try {
    const data = readData();
    const { originalId, id, name, icon } = req.body;
    
    const index = data.categories.findIndex(c => c.id === originalId);
    if (index === -1) {
      return res.status(404).json({ success: false, error: '分类不存在' });
    }
    
    // 如果修改了 ID，需要更新相关链接
    if (originalId !== id) {
      data.links.forEach(link => {
        if (link.category === originalId) {
          link.category = id;
        }
      });
    }
    
    data.categories[index] = { id, name, icon: icon || '📁' };
    writeData(data);
    
    res.json({ success: true, category: data.categories[index] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 删除分类
exports.deleteCategory = (req, res) => {
  try {
    const data = readData();
    const { id } = req.params;
    
    // 不允许删除 'all' 分类
    if (id === 'all') {
      return res.status(400).json({ success: false, error: '不能删除"全部"分类' });
    }
    
    const index = data.categories.findIndex(c => c.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: '分类不存在' });
    }
    
    // 将该分类下的链接移到 'tools' 分类
    data.links.forEach(link => {
      if (link.category === id) {
        link.category = 'tools';
      }
    });
    
    data.categories.splice(index, 1);
    writeData(data);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ========== 网站信息 API ==========

// 更新网站信息
exports.updateSiteInfo = (req, res) => {
  try {
    const data = readData();
    const { title, subtitle, author, description, keywords } = req.body;
    
    // 更新网站信息
    data.site = {
      ...data.site,
      title: title || data.site.title,
      subtitle: subtitle || data.site.subtitle,
      author: author || data.site.author,
      description: description || data.site.description,
      keywords: keywords || data.site.keywords
    };
    
    writeData(data);
    
    res.json({ success: true, site: data.site });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
