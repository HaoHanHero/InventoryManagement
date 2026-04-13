const util = require('../../../utils/util.js')

Page({
  data: {
    products: [],
    productIndex: 0,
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
    let productIndex = 0
    if (options.productId) {
      const idx = products.findIndex(p => p.id === options.productId)
      if (idx >= 0) productIndex = idx
    }
    this.setData({
      products,
      productNames,
      productIndex,
      'form.productId': products[productIndex] ? products[productIndex].id : ''
    })
  },

  onProductChange(e) {
    const idx = e.detail.value
    this.setData({
      productIndex: idx,
      'form.productId': this.data.products[idx].id
    })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ ['form.' + field]: e.detail.value })
  },

  onSubmit() {
    const { form, products, productIndex } = this.data
    if (!form.productId) { util.showError('请选择产品'); return }
    if (!form.quantity || parseInt(form.quantity) <= 0) { util.showError('请输入数量'); return }
    if (!form.operator) { util.showError('请输入操作人'); return }

    const qty = parseInt(form.quantity)

    // 更新库存
    let stock = wx.getStorageSync('stock') || {}
    stock[form.productId] = (stock[form.productId] || 0) + qty
    wx.setStorageSync('stock', stock)

    // 添加记录
    let records = wx.getStorageSync('stockRecords') || []
    records.push({
      id: util.generateId('SR'),
      productId: form.productId,
      productName: products[productIndex].name,
      type: 'in',
      quantity: qty,
      date: util.formatDate(),
      operator: form.operator,
      remark: form.remark,
      balance: stock[form.productId]
    })
    wx.setStorageSync('stockRecords', records)

    util.showSuccess('入库成功')
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
