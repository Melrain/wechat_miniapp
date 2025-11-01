// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || [];
    logs.unshift(Date.now());
    wx.setStorageSync('logs', logs);

    // 登录
    wx.login({
      success: (res) => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('登录成功', res.code);
      },
    });
  },

  globalData: {
    userInfo: null,
    products: [
      {
        id: 1,
        name: '智能管理系统',
        description: '高效的企业管理解决方案',
        image: '/images/product1.jpg',
        price: '¥99,999',
        features: ['功能一', '功能二', '功能三'],
        detail: '这是一款功能强大的智能管理系统，能够帮助企业提高运营效率...',
      },
      {
        id: 2,
        name: '数据分析平台',
        description: '专业的业务数据分析工具',
        image: '/images/product2.jpg',
        price: '¥199,999',
        features: ['数据分析', '可视化报表', '智能预测'],
        detail:
          '数据分析平台提供全面的业务数据洞察，帮助决策者做出更明智的选择...',
      },
      {
        id: 3,
        name: '云端服务平台',
        description: '稳定可靠的云服务解决方案',
        image: '/images/product3.jpg',
        price: '¥299,999',
        features: ['高可用性', '弹性扩展', '安全保障'],
        detail: '云端服务平台为企业提供稳定、安全、高效的云基础设施...',
      },
      {
        id: 4,
        name: '人工智能解决方案',
        description: '专业的AI技术服务',
        image: '/images/product4.jpg',
        price: '¥399,999',
        features: ['AI语音识别', 'AI图像识别', 'AI自然语言处理'],
        detail:
          '人工智能解决方案为企业提供智能化的解决方案，帮助企业提高效率...',
      },
      {
        id: 5,
        name: '物联网解决方案',
        description: '专业的物联网技术服务',
        image: '/images/product5.jpg',
        price: '¥499,999',
        features: ['物联网设备管理', '物联网数据分析', '物联网安全保障'],
        detail: '物联网解决方案为企业提供智能化的解决方案，帮助企业提高效率...',
      },
    ],
  },
});
