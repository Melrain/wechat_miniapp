// pages/product-detail/product-detail.js
Page({
  data: {
    product: null,
    productId: null,
  },

  onLoad(options) {
    const productId = parseInt(options.id);
    const app = getApp();
    const product = app.globalData.products.find((p) => p.id === productId);

    if (product) {
      this.setData({
        product: product,
        productId: productId,
      });

      wx.setNavigationBarTitle({
        title: product.name,
      });
    } else {
      wx.showToast({
        title: '产品不存在',
        icon: 'error',
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  contactUs() {
    wx.switchTab({
      url: '/pages/contact/contact',
    });
  },

  shareProduct() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline'],
    });
  },

  onShareAppMessage() {
    return {
      title: this.data.product
        ? `${this.data.product.name} - ${this.data.product.description}`
        : '企业产品展示',
      path: `/pages/product-detail/product-detail?id=${this.data.productId}`,
    };
  },
});
