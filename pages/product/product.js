const util = require('../../utils/util.js')

Page({
  data: {
    products: [],
    searchKey: ''
  },

  onShow() {
    this.loadProducts()
  },

  loadProducts() {
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    const list = products.map(p => ({
      ...p,
      stock: stock[p.id] || 0,
      priceStr: util.formatMoney(p.price)
    }))
    this.setData({ products: list })
  },

  onSearch(e) {
    const key = e.detail.value.toLowerCase()
    this.setData({ searchKey: key })
    if (!key) {
      this.loadProducts()
      return
    }
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    const list = products.filter(p =>
      p.name.toLowerCase().includes(key) ||
      p.id.toLowerCase().includes(key) ||
      (p.category && p.category.includes(key))
    ).map(p => ({
      ...p,
      stock: stock[p.id] || 0,
      priceStr: util.formatMoney(p.price)
    }))
    this.setData({ products: list })
  },

  onAdd() {
    wx.navigateTo({ url: '/pages/product/add/add' })
  },

  onDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product/detail/detail?id=' + id })
  },

  async onDelete(e) {
    const id = e.currentTarget.dataset.id
    const confirmed = await util.confirm('确定要删除这个产品吗？')
    if (!confirmed) return

    let products = wx.getStorageSync('products') || []
    products = products.filter(p => p.id !== id)
    wx.setStorageSync('products', products)

    let stock = wx.getStorageSync('stock') || {}
    delete stock[id]
    wx.setStorageSync('stock', stock)

    util.showSuccess('已删除')
    this.loadProducts()
  }
})
