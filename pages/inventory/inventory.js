const util = require('../../utils/util.js')

Page({
  data: {
    stockList: [],
    searchKey: '',
    totalValue: 0,
    totalQty: 0
  },

  onShow() {
    this.loadStock()
  },

  loadStock() {
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    let totalValue = 0
    let totalQty = 0
    const stockList = products.map(p => {
      const qty = stock[p.id] || 0
      const value = qty * p.cost
      totalValue += value
      totalQty += qty
      return {
        id: p.id,
        name: p.name,
        category: p.category,
        spec: p.spec,
        unit: p.unit,
        price: p.price,
        cost: p.cost,
        quantity: qty,
        value: value,
        valueStr: util.formatMoney(value),
        isLow: qty <= 5
      }
    })

    this.setData({
      stockList,
      totalValue: util.formatMoney(totalValue),
      totalQty
    })
  },

  onSearch(e) {
    const key = e.detail.value.toLowerCase()
    this.setData({ searchKey: key })
    if (!key) {
      this.loadStock()
      return
    }
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    const stockList = products.filter(p =>
      p.name.toLowerCase().includes(key) || p.id.toLowerCase().includes(key)
    ).map(p => {
      const qty = stock[p.id] || 0
      return {
        id: p.id, name: p.name, category: p.category,
        spec: p.spec, unit: p.unit, quantity: qty,
        value: qty * p.cost, valueStr: util.formatMoney(qty * p.cost),
        isLow: qty <= 5
      }
    })
    this.setData({ stockList })
  },

  onInbound() {
    wx.navigateTo({ url: '/pages/inventory/inbound/inbound' })
  },

  onOutbound() {
    wx.navigateTo({ url: '/pages/inventory/outbound/outbound' })
  },

  onRecord() {
    wx.navigateTo({ url: '/pages/inventory/record/record' })
  },

  onItemTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/product/detail/detail?id=' + id })
  }
})
