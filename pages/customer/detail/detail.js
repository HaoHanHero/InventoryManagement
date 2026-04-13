const util = require('../../../utils/util.js')

Page({
  data: {
    customer: null,
    orders: [],
    totalSpent: 0
  },

  onShow() {
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    const id = currentPage.options.id
    if (id) this.loadDetail(id)
  },

  onLoad(options) {
    if (options.id) {
      this.loadDetail(options.id)
    }
  },

  loadDetail(id) {
    const customers = wx.getStorageSync('customers') || []
    const customer = customers.find(c => c.id === id)
    if (!customer) return

    const allOrders = wx.getStorageSync('salesOrders') || []
    const orders = allOrders.filter(o => o.customerId === id).reverse().map(o => ({
      ...o,
      totalAmountStr: util.formatMoney(o.totalAmount)
    }))
    const totalSpent = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)

    this.setData({
      customer,
      orders,
      totalSpent: util.formatMoney(totalSpent)
    })
  },

  onEdit() {
    wx.navigateTo({ url: '/pages/customer/add/add?id=' + this.data.customer.id })
  },

  onCall() {
    if (this.data.customer.phone) {
      wx.makePhoneCall({ phoneNumber: this.data.customer.phone })
    }
  },

  onCreateOrder() {
    wx.navigateTo({ url: '/pages/sales/create/create' })
  },

  async onDelete() {
    const confirmed = await util.confirm('确定删除该客户？')
    if (!confirmed) return

    let customers = wx.getStorageSync('customers') || []
    customers = customers.filter(c => c.id !== this.data.customer.id)
    wx.setStorageSync('customers', customers)
    util.showSuccess('已删除')
    setTimeout(() => wx.navigateBack(), 1000)
  },

  onOrderDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/sales/detail/detail?id=' + id })
  }
})
