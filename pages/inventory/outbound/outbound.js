const util = require('../../../utils/util.js')

Page({
  data: {
    products: [],
    productIndex: 0,
    currentStock: 0,
    form: {
      productId: '',
      quantity: '',
      operator: '',
      remark: ''
    }
  },

  onLoad(options) {
    const products = wx.getStorageSync('products') || []
    const productNames = products.map(p => p.name + ' (' + p.id + ')')
    const stock = wx.getStorageSync('stock') || {}
    let productIndex = 0
    if (options.productId) {
      const idx = products.findIndex(p => p.id === options.productId)
      if (idx >= 0) productIndex = idx
    }
    const pid = products[productIndex] ? products[productIndex].id : ''
    this.setData({
      products,
      productNames,
      productIndex,
      currentStock: stock[pid] || 0,
      'form.productId': pid
    })
  },

  onProductChange(e) {
    const idx = e.detail.value
    const stock = wx.getStorageSync('stock') || {}
    const pid = this.data.products[idx].id
    this.setData({
      productIndex: idx,
      currentStock: stock[pid] || 0,
      'form.productId': pid
    })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ ['form.' + field]: e.detail.value })
  },

  async onSubmit() {
    const { form, products, productIndex, currentStock } = this.data
    if (!form.productId) { util.showError('请选择产品'); return }
    if (!form.quantity || parseInt(form.quantity) <= 0) { util.showError('请输入数量'); return }
    if (!form.operator) { util.showError('请输入操作人'); return }

    const qty = parseInt(form.quantity)
    if (qty > currentStock) {
      const confirmed = await util.confirm('出库数量(' + qty + ')大于当前库存(' + currentStock + ')，确定继续？')
      if (!confirmed) return
    }

    // 更新库存
    let stock = wx.getStorageSync('stock') || {}
    stock[form.productId] = Math.max(0, (stock[form.productId] || 0) - qty)
    wx.setStorageSync('stock', stock)

    // 添加记录
    let records = wx.getStorageSync('stockRecords') || []
    records.push({
      id: util.generateId('SR'),
      productId: form.productId,
      productName: products[productIndex].name,
      type: 'out',
      quantity: qty,
      date: util.formatDate(),
      operator: form.operator,
      remark: form.remark,
      balance: stock[form.productId]
    })
    wx.setStorageSync('stockRecords', records)

    util.showSuccess('出库成功')
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
