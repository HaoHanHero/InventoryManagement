const util = require('../../utils/util.js')

Page({
  data: {
    companyName: '莱卡镜头科技',
    productCount: 0,
    customerCount: 0,
    orderCount: 0,
    storageUsed: ''
  },

  onShow() {
    const products = wx.getStorageSync('products') || []
    const customers = wx.getStorageSync('customers') || []
    const orders = wx.getStorageSync('salesOrders') || []

    // 计算存储使用
    const info = wx.getStorageInfoSync()
    const used = (info.currentSize / 1024).toFixed(2)

    this.setData({
      productCount: products.length,
      customerCount: customers.length,
      orderCount: orders.length,
      storageUsed: used + ' MB'
    })
  },

  onStats() {
    wx.navigateTo({ url: '/pages/stats/stats' })
  },

  onProducts() {
    wx.navigateTo({ url: '/pages/product/product' })
  },

  onRecords() {
    wx.navigateTo({ url: '/pages/inventory/record/record' })
  },

  async onClearData() {
    const confirmed = await util.confirm('确定要清除所有数据吗？此操作不可恢复！', '危险操作')
    if (!confirmed) return
    const confirmed2 = await util.confirm('再次确认：清除后所有产品、库存、客户、订单数据将全部丢失！')
    if (!confirmed2) return

    wx.clearStorageSync()
    const app = getApp()
    app.initData()
    util.showSuccess('数据已清除')
  },

  async onResetDemo() {
    const confirmed = await util.confirm('确定要恢复演示数据吗？当前数据会被覆盖。')
    if (!confirmed) return

    wx.clearStorageSync()
    const app = getApp()
    app.initData()
    util.showSuccess('已恢复')
    this.onShow()
  },

  onAbout() {
    wx.showModal({
      title: '关于',
      content: '镜头进销存管理系统 v1.0.0\n专为莱卡镜头生产销售企业定制\n\n使用本地存储，数据安全可靠',
      showCancel: false,
      confirmColor: '#1a73e8'
    })
  }
})
