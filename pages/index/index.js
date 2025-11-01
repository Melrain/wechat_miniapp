// pages/index/index.js
Page({
  data: {
    products: [],
    companyCarousel: [
      {
        name: '科技企业有限公司',
        slogan: '专业 · 创新 · 值得信赖',
        description:
          '我们致力于为企业提供优质的产品和服务，帮助企业数字化转型，提升竞争力。',
      },
      {
        name: '科技企业有限公司',
        slogan: '创新驱动 · 质量为先',
        description:
          '通过持续的技术创新和严格的质量管理，为客户创造更大的价值。',
      },
      {
        name: '科技企业有限公司',
        slogan: '服务至上 · 合作共赢',
        description: '以客户为中心，建立长期稳定的合作关系，实现共同发展。',
      },
    ],
  },

  onLoad() {
    // 获取全局产品数据
    const app = getApp();
    this.setData({
      products: app.globalData.products,
    });
  },

  onPullDownRefresh() {
    // 下拉刷新
    setTimeout(() => {
      wx.stopPullDownRefresh();
      wx.showToast({
        title: '刷新成功',
        icon: 'success',
      });
    }, 1000);
  },

  onProductTap(e) {
    const productId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${productId}`,
    });
  },

  goToContact() {
    wx.switchTab({
      url: '/pages/contact/contact',
    });
  },
});
