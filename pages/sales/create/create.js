const util = require('../../../utils/util.js')

Page({
  data: {
    customers: [],
    customerIndex: -1,
    products: [],
    form: {
      customerId: '',
      customerName: '',
      operator: '',
      remark: ''
    },
    items: [],
    totalAmount: 0,
    showAddItem: false,
    productIndex: 0,
    itemQty: '1'
  },

  onLoad() {
    const customers = wx.getStorageSync('customers') || []
    const products = wx.getStorageSync('products') || []
    this.setData({
      customers,
      customerNames: customers.map(c => c.name),
      products,
      productNames: products.map(p => p.name + ' ¥' + p.price)
    })
  },

  onCustomerChange(e) {
    const idx = e.detail.value
    const c = this.data.customers[idx]
    this.setData({
      customerIndex: idx,
      'form.customerId': c.id,
      'form.customerName': c.name
    })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ ['form.' + field]: e.detail.value })
  },

  // 添加商品
  onShowAddItem() {
    this.setData({ showAddItem: true, productIndex: 0, itemQty: '1' })
  },

  onHideAddItem() {
    this.setData({ showAddItem: false })
  },

  onProductSelect(e) {
    this.setData({ productIndex: e.detail.value })
  },

  onItemQtyInput(e) {
    this.setData({ itemQty: e.detail.value })
  },

  onAddItem() {
    const { products, productIndex, itemQty, items } = this.data
    const qty = parseInt(itemQty)
    if (!qty || qty <= 0) { util.showError('请输入数量'); return }

    const p = products[productIndex]
    // 检查是否已添加
    const existIdx = items.findIndex(i => i.productId === p.id)
    let newItems
    if (existIdx >= 0) {
      newItems = [...items]
      newItems[existIdx].quantity += qty
      newItems[existIdx].amount = newItems[existIdx].quantity * newItems[existIdx].price
    } else {
      newItems = [...items, {
        productId: p.id,
        productName: p.name,
        quantity: qty,
        price: p.price,
        amount: qty * p.price
      }]
    }

    const totalAmount = newItems.reduce((sum, i) => sum + i.amount, 0)
    this.setData({
      items: newItems,
      totalAmount,
      showAddItem: false
    })
  },

  onRemoveItem(e) {
    const idx = e.currentTarget.dataset.index
    const items = this.data.items.filter((_, i) => i !== idx)
    const totalAmount = items.reduce((sum, i) => sum + i.amount, 0)
    this.setData({ items, totalAmount })
  },

  async onSubmit() {
    const { form, items, totalAmount } = this.data
    if (!form.customerId) { util.showError('请选择客户'); return }
    if (items.length === 0) { util.showError('请添加商品'); return }
    if (!form.operator) { util.showError('请输入操作人'); return }

    const order = {
      id: 'SO' + util.generateId(''),
      customerId: form.customerId,
      customerName: form.customerName,
      items: items,
      totalAmount: totalAmount,
      status: '待发货',
      date: util.formatDate(),
      operator: form.operator,
      remark: form.remark
    }

    let orders = wx.getStorageSync('salesOrders') || []
    orders.push(order)
    wx.setStorageSync('salesOrders', orders)

    // 自动扣减库存
    let stock = wx.getStorageSync('stock') || {}
    let records = wx.getStorageSync('stockRecords') || []
    items.forEach(item => {
      stock[item.productId] = Math.max(0, (stock[item.productId] || 0) - item.quantity)
      records.push({
        id: util.generateId('SR'),
        productId: item.productId,
        productName: item.productName,
        type: 'out',
        quantity: item.quantity,
        date: util.formatDate(),
        operator: form.operator,
        remark: '销售出库 - ' + order.id,
        balance: stock[item.productId]
      })
    })
    wx.setStorageSync('stock', stock)
    wx.setStorageSync('stockRecords', records)

    util.showSuccess('开单成功')
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
