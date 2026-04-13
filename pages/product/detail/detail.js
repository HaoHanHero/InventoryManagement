const util = require('../../../utils/util.js')

Page({
  data: {
    product: null,
    stockQty: 0
  },

  onLoad(options) {
    if (options.id) {
      const products = wx.getStorageSync('products') || []
      const product = products.find(p => p.id === options.id)
      const stock = wx.getStorageSync('stock') || {}
      if (product) {
        this.setData({
          product: {
            ...product,
            priceStr: util.formatMoney(product.price),
            costStr: util.formatMoney(product.cost),
            profitStr: util.formatMoney(product.price - product.cost)
          },
          stockQty: stock[product.id] || 0
        })
      }
    }
  },

  onEdit() {
    wx.navigateTo({ url: '/pages/product/add/add?id=' + this.data.product.id })
  },

  async onDelete() {
    const confirmed = await util.confirm('确定删除该产品？删除后无法恢复。')
    if (!confirmed) return

    const id = this.data.product.id
    let products = wx.getStorageSync('products') || []
    products = products.filter(p => p.id !== id)
    wx.setStorageSync('products', products)

    let stock = wx.getStorageSync('stock') || {}
    delete stock[id]
    wx.setStorageSync('stock', stock)

    util.showSuccess('已删除')
    setTimeout(() => wx.navigateBack(), 1000)
  },

  onInbound() {
    wx.navigateTo({ url: '/pages/inventory/inbound/inbound?productId=' + this.data.product.id })
  },

  onOutbound() {
    wx.navigateTo({ url: '/pages/inventory/outbound/outbound?productId=' + this.data.product.id })
  }
})
