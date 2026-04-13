const util = require('../../../utils/util.js')

Page({
  data: {
    order: null
  },

  onLoad(options) {
    if (options.id) {
      const orders = wx.getStorageSync('salesOrders') || []
      const order = orders.find(o => o.id === options.id)
      if (order) {
        this.setData({
          order: {
            ...order,
            totalAmountStr: util.formatMoney(order.totalAmount),
            items: order.items.map(i => ({
              ...i,
              amountStr: util.formatMoney(i.amount)
            }))
          }
        })
      }
    }
  },

  onShow() {
    // Refresh when coming back
    if (this.data.order) {
      const orders = wx.getStorageSync('salesOrders') || []
      const order = orders.find(o => o.id === this.data.order.id)
      if (order) {
        this.setData({
          order: {
            ...order,
            totalAmountStr: util.formatMoney(order.totalAmount),
            items: order.items.map(i => ({
              ...i,
              amountStr: util.formatMoney(i.amount)
            }))
          }
        })
      }
    }
  },

  async onChangeStatus(e) {
    const status = e.currentTarget.dataset.status
    const confirmed = await util.confirm('确定将订单状态改为"' + status + '"？')
    if (!confirmed) return

    let orders = wx.getStorageSync('salesOrders') || []
    const idx = orders.findIndex(o => o.id === this.data.order.id)
    if (idx >= 0) {
      orders[idx].status = status
      wx.setStorageSync('salesOrders', orders)

      // 如果取消订单，恢复库存
      if (status === '已取消') {
        let stock = wx.getStorageSync('stock') || {}
        orders[idx].items.forEach(item => {
          stock[item.productId] = (stock[item.productId] || 0) + item.quantity
        })
        wx.setStorageSync('stock', stock)
      }

      this.setData({ 'order.status': status })
      util.showSuccess('状态已更新')
    }
  },

  async onDelete() {
    const confirmed = await util.confirm('确定删除此订单？')
    if (!confirmed) return

    let orders = wx.getStorageSync('salesOrders') || []
    orders = orders.filter(o => o.id !== this.data.order.id)
    wx.setStorageSync('salesOrders', orders)
    util.showSuccess('已删除')
    setTimeout(() => wx.navigateBack(), 1000)
  },

  onCallCustomer() {
    const customers = wx.getStorageSync('customers') || []
    const c = customers.find(c => c.id === this.data.order.customerId)
    if (c && c.phone) {
      wx.makePhoneCall({ phoneNumber: c.phone })
    }
  }
})
