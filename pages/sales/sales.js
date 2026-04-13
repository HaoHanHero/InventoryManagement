const util = require('../../utils/util.js')

Page({
  data: {
    orders: [],
    filterStatus: '全部',
    statusList: ['全部', '待确认', '待发货', '已完成', '已取消'],
    monthTotal: 0
  },

  onShow() {
    this.loadOrders()
  },

  loadOrders() {
    let orders = wx.getStorageSync('salesOrders') || []
    orders = orders.reverse().map(o => ({
      ...o,
      totalAmountStr: util.formatMoney(o.totalAmount),
      itemCount: o.items ? o.items.length : 0
    }))

    if (this.data.filterStatus !== '全部') {
      orders = orders.filter(o => o.status === this.data.filterStatus)
    }

    const monthTotal = util.calcMonthSales()
    this.setData({ orders, monthTotal: util.formatMoney(monthTotal) })
  },

  onFilterChange(e) {
    this.setData({ filterStatus: e.currentTarget.dataset.status })
    this.loadOrders()
  },

  onCreate() {
    wx.navigateTo({ url: '/pages/sales/create/create' })
  },

  onDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/sales/detail/detail?id=' + id })
  }
})
