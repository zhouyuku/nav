/**
 * 获取网站Favicon的API
 * 从网站HTML中提取favicon链接
 */

module.exports = async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ success: false, error: '缺少URL参数' });
  }

  try {
    const urlObj = new URL(url);
    const origin = urlObj.origin;

    // 尝试获取网页内容
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
      },
      timeout: 5000
    });

    const html = await response.text();

    // 尝试从HTML中提取favicon
    const faviconPatterns = [
      /<link[^>]+rel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]+href=["']([^"']+)["']/i,
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:icon|shortcut icon|apple-touch-icon)["']/i,
      /<link[^>]+rel=["']icon["'][^>]+href=["']([^"']+)["']/i,
      /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']icon["']/i,
    ];

    let favicon = null;

    for (const pattern of faviconPatterns) {
      const match = html.match(pattern);
      if (match && match[1]) {
        let faviconUrl = match[1];
        
        // 处理相对路径
        if (faviconUrl.startsWith('//')) {
          faviconUrl = 'https:' + faviconUrl;
        } else if (faviconUrl.startsWith('/')) {
          faviconUrl = origin + faviconUrl;
        } else if (!faviconUrl.startsWith('http')) {
          faviconUrl = origin + '/' + faviconUrl;
        }

        favicon = faviconUrl;
        break;
      }
    }

    // 如果没找到，尝试默认路径
    if (!favicon) {
      const defaultPaths = ['/favicon.ico', '/favicon.png', '/apple-touch-icon.png'];
      for (const path of defaultPaths) {
        const checkUrl = origin + path;
        try {
          const checkRes = await fetch(checkUrl, { method: 'HEAD', timeout: 3000 });
          if (checkRes.ok) {
            favicon = checkUrl;
            break;
          }
        } catch (e) {
          // 忽略错误，继续尝试下一个
        }
      }
    }

    if (favicon) {
      res.json({ success: true, favicon });
    } else {
      res.json({ success: false, error: '未找到图标' });
    }

  } catch (error) {
    console.error('获取favicon失败:', error.message);
    res.json({ success: false, error: '获取失败: ' + error.message });
  }
};
