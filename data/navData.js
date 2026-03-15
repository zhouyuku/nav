/**
 * 导航链接数据配置
 * 所有导航链接、分类、图标统一在此文件管理
 */

const navData = {
  "site": {
    "title": "GZHTOOL",
    "subtitle": "公众号工具箱",
    "description": "一个简洁高效的导航页面，收录各类实用工具网站，包括AI对话、音视频处理、图片设计、文档协作、开发工具等多个分类，帮助您快速找到需要的在线工具。",
    "keywords": "导航,工具导航,网址导航,AI工具,在线工具,ChatGPT,效率工具",
    "author": "zhouyuku.com11"
  },
  "categories": [
    {
      "id": "all",
      "name": "全部",
      "icon": "🏠"
    },
    {
      "id": "chat",
      "name": "对话1",
      "icon": "💬"
    },
    {
      "id": "audio",
      "name": "音频",
      "icon": "🎵"
    },
    {
      "id": "video",
      "name": "视频",
      "icon": "🎬"
    },
    {
      "id": "image",
      "name": "图片",
      "icon": "🖼️"
    },
    {
      "id": "document",
      "name": "文档",
      "icon": "📄"
    },
    {
      "id": "dev",
      "name": "开发",
      "icon": "💻"
    },
    {
      "id": "design",
      "name": "设计",
      "icon": "🎨"
    },
    {
      "id": "tools",
      "name": "工具",
      "icon": "🔧"
    }
  ],
  "links": [
    {
      "id": 1,
      "name": "ChatGPT",
      "description": "强大的AI对话助手，支持问答、写作、编程等多种任务",
      "category": "video",
      "url": "https://chatgpt.com",
      "icon": "https://chatgpt.com/favicon.ico"
    },
    {
      "id": 2,
      "name": "Claude",
      "description": "Anthropic开发的AI助手，擅长长文本理解和分析",
      "category": "chat",
      "url": "https://claude.ai",
      "icon": "https://claude.ai/favicon.ico"
    },
    {
      "id": 3,
      "name": "Kimi",
      "description": "月之暗面开发的AI助手，支持超长文本处理",
      "category": "chat",
      "url": "https://kimi.moonshot.cn",
      "icon": "https://kimi.moonshot.cn/favicon.ico"
    },
    {
      "id": 4,
      "name": "智谱清言",
      "description": "智谱AI开发的对话模型，支持多轮对话和知识问答",
      "category": "chat",
      "url": "https://chatglm.cn",
      "icon": "https://chatglm.cn/favicon.ico"
    },
    {
      "id": 5,
      "name": "RecCloud",
      "description": "在线录音、音频转换、变声工具",
      "category": "audio",
      "url": "https://reccloud.com",
      "icon": "https://reccloud.com/favicon.ico"
    },
    {
      "id": 6,
      "name": "喜马拉雅",
      "description": "海量有声内容，听书听课听播客",
      "category": "audio",
      "url": "https://www.ximalaya.com",
      "icon": "https://www.ximalaya.com/favicon.ico"
    },
    {
      "id": 7,
      "name": "YouTube",
      "description": "全球最大的视频分享平台",
      "category": "video",
      "url": "https://www.youtube.com",
      "icon": "https://www.youtube.com/favicon.ico"
    },
    {
      "id": 8,
      "name": "B站",
      "description": "哔哩哔哩，年轻人的视频社区",
      "category": "video",
      "url": "https://www.bilibili.com",
      "icon": "https://www.bilibili.com/favicon.ico"
    },
    {
      "id": 9,
      "name": "抖音",
      "description": "短视频平台，记录美好生活",
      "category": "video",
      "url": "https://www.douyin.com",
      "icon": "https://www.douyin.com/favicon.ico"
    },
    {
      "id": 10,
      "name": "Pinterest",
      "description": "图片灵感收集和分享平台",
      "category": "image",
      "url": "https://www.pinterest.com",
      "icon": "https://www.pinterest.com/favicon.ico"
    },
    {
      "id": 11,
      "name": "Unsplash",
      "description": "免费高清图片素材库",
      "category": "image",
      "url": "https://unsplash.com",
      "icon": "https://unsplash.com/favicon.ico"
    },
    {
      "id": 12,
      "name": "Canva",
      "description": "在线设计工具，轻松创建精美图片",
      "category": "image",
      "url": "https://www.canva.com",
      "icon": "https://www.canva.com/favicon.ico"
    },
    {
      "id": 13,
      "name": "Notion",
      "description": "一体化工作空间，笔记、文档、知识库",
      "category": "document",
      "url": "https://www.notion.so",
      "icon": "https://www.notion.so/favicon.ico"
    },
    {
      "id": 14,
      "name": "飞书文档",
      "description": "企业协作办公平台",
      "category": "document",
      "url": "https://www.feishu.cn",
      "icon": "https://www.feishu.cn/favicon.ico"
    },
    {
      "id": 15,
      "name": "GitHub",
      "description": "全球最大的代码托管平台",
      "category": "dev",
      "url": "https://github.com",
      "icon": "https://github.com/favicon.ico"
    },
    {
      "id": 16,
      "name": "Stack Overflow",
      "description": "程序员问答社区",
      "category": "dev",
      "url": "https://stackoverflow.com",
      "icon": "https://stackoverflow.com/favicon.ico"
    },
    {
      "id": 17,
      "name": "CodePen",
      "description": "前端代码在线编辑和分享平台",
      "category": "dev",
      "url": "https://codepen.io",
      "icon": "https://codepen.io/favicon.ico"
    },
    {
      "id": 18,
      "name": "Figma",
      "description": "在线协作设计工具",
      "category": "design",
      "url": "https://www.figma.com",
      "icon": "https://www.figma.com/favicon.ico"
    },
    {
      "id": 19,
      "name": "Dribbble",
      "description": "设计师作品展示和灵感平台",
      "category": "design",
      "url": "https://dribbble.com",
      "icon": "https://dribbble.com/favicon.ico"
    },
    {
      "id": 20,
      "name": "TinyPNG",
      "description": "在线图片压缩工具",
      "category": "tools",
      "url": "https://tinypng.com",
      "icon": "https://tinypng.com/favicon.ico"
    },
    {
      "id": 21,
      "name": "Convertio",
      "description": "在线文件格式转换工具",
      "category": "tools",
      "url": "https://convertio.co",
      "icon": "https://convertio.co/favicon.ico"
    },
    {
      "id": 22,
      "name": "Remove.bg",
      "description": "AI自动抠图工具",
      "category": "tools",
      "url": "https://www.remove.bg",
      "icon": "https://www.remove.bg/favicon.ico"
    }
  ]
};

module.exports = navData;
