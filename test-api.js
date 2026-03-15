const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/data',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`状态码: ${res.statusCode}`);
  console.log(`响应头: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const jsonData = JSON.parse(data);
      console.log('\nAPI 响应数据:');
      console.log('网站标题:', jsonData.site.title);
      console.log('网站副标题:', jsonData.site.subtitle);
      console.log('分类数量:', jsonData.categories.length);
      console.log('链接数量:', jsonData.links.length);
    } catch (e) {
      console.error('解析 JSON 失败:', e);
      console.log('原始响应:', data);
    }
  });
});

req.on('error', (e) => {
  console.error('请求失败:', e.message);
});

req.end();
