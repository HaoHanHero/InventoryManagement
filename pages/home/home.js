const util = require('../../utils/util.js')

Page({
  data: {
    todaySales: 0,
    monthSales: 0,
    totalStock: 0,
    stockValue: 0,
    pendingOrders: 0,
    lowStockCount: 0,
    recentOrders: [],
    quickActions: [
      { icon: '📦', text: '入库', url: '/pages/inventory/inbound/inbound' },
      { icon: '📤', text: '出库', url: '/pages/inventory/outbound/outbound' },
      { icon: '💰', text: '开单', url: '/pages/sales/create/create' },
      { icon: '👤', text: '新客户', url: '/pages/customer/add/add' },
      { icon: '📊', text: '统计', url: '/pages/stats/stats' },
      { icon: '🏷️', text: '产品', url: '/pages/product/product' }
    ]
  },

  onShow() {
    this.loadDashboard()
  },

  loadDashboard() {
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    const orders = wx.getStorageSync('salesOrders') || []

    // 计算库存总量
    let totalStock = 0
    let lowStockCount = 0
    products.forEach(p => {
      const qty = stock[p.id] || 0
      totalStock += qty
      if (qty <= 5) lowStockCount++
    })

    // 计算本月销售额
    const now = new Date()
    const monthStr = now.getFullYear() + '-' + util.padZero(now.getMonth() + 1)
    const todayStr = util.formatDate(now)
    let monthSales = 0
    let todaySales = 0
    orders.forEach(o => {
      if (o.date && o.date.startsWith(monthStr)) {
        monthSales += o.totalAmount || 0
      }
      if (o.date === todayStr) {
        todaySales += o.totalAmount || 0
      }
    })

    // 待处理订单
    const pendingOrders = orders.filter(o => o.status === '待发货' || o.status === '待确认').length

    // 最近订单
    const recentOrders = orders.slice(-5).reverse().map(o => ({
      ...o,
      totalAmountStr: util.formatMoney(o.totalAmount)
    }))

    this.setData({
      todaySales,
      monthSales,
      totalStock,
      stockValue: util.calcStockValue(),
      pendingOrders,
      lowStockCount,
      recentOrders
    })
  },

  onQuickAction(e) {
    const url = e.currentTarget.dataset.url
    wx.navigateTo({ url })
  },

  onViewOrder(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '/pages/sales/detail/detail?id=' + id })
  },

  onViewAllOrders() {
    wx.switchTab({ url: '/pages/sales/sales' })
  }
})
