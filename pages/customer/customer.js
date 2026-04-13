const util = require('../../utils/util.js')

Page({
  data: {
    customers: [],
    searchKey: '',
    totalCount: 0,
    vipCount: 0
  },

  onShow() {
    this.loadCustomers()
  },

  loadCustomers() {
    const customers = wx.getStorageSync('customers') || []
    const orders = wx.getStorageSync('salesOrders') || []

    const list = customers.map(c => {
      // 计算客户订单数和总金额
      const customerOrders = orders.filter(o => o.customerId === c.id)
      const totalSpent = customerOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
      return {
        ...c,
        orderCount: customerOrders.length,
        totalSpent,
        totalSpentStr: util.formatMoney(totalSpent)
      }
    })

    this.setData({
      customers: list,
      totalCount: list.length,
      vipCount: list.filter(c => c.level === 'VIP').length
    })
  },

  onSearch(e) {
    const key = e.detail.value.toLowerCase()
    this.setData({ searchKey: key })
    if (!key) {
      this.loadCustomers()
      return
    }
    const customers = wx.getStorageSync('customers') || []
    const filtered = customers.filter(c =>
      c.name.toLowerCase().includes(key) ||
      (c.contact && c.contact.includes(key)) ||
      (c.phone && c.phone.includes(key))
    )
    this.setData({ customers: filtered })
  },

  onAdd() {
    wx.navigateTo({ url: '/pages/customer/add/add' })
  },

  onDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/customer/detail/detail?id=' + id })
  },

  onCall(e) {
    const phone = e.currentTarget.dataset.phone
    if (phone) {
      wx.makePhoneCall({ phoneNumber: phone })
    }
  }
})
