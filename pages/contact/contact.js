// pages/contact/contact.js
Page({
  data: {
    contactInfo: {
      companyName: "科技企业有限公司",
      address: "北京市朝阳区XX街道XX号",
      phone: "400-123-4567",
      email: "contact@example.com",
      wechat: "企业微信号",
      workTime: "周一至周五 9:00-18:00"
    },
    mapLocation: {
      latitude: 39.908823,
      longitude: 116.397470
    }
  },

  onLoad() {
    // 可以在这里获取实际的公司信息
  },

  makePhoneCall() {
    wx.makePhoneCall({
      phoneNumber: this.data.contactInfo.phone,
      fail: (err) => {
        console.error('拨打电话失败', err)
        wx.showToast({
          title: '拨打失败',
          icon: 'error'
        })
      }
    })
  },

  copyWechat() {
    wx.setClipboardData({
      data: this.data.contactInfo.wechat,
      success: () => {
        wx.showToast({
          title: '微信号已复制',
          icon: 'success'
        })
      }
    })
  },

  copyEmail() {
    wx.setClipboardData({
      data: this.data.contactInfo.email,
      success: () => {
        wx.showToast({
          title: '邮箱已复制',
          icon: 'success'
        })
      }
    })
  },

  openLocation() {
    wx.openLocation({
      latitude: this.data.mapLocation.latitude,
      longitude: this.data.mapLocation.longitude,
      name: this.data.contactInfo.companyName,
      address: this.data.contactInfo.address
    })
  }
})

