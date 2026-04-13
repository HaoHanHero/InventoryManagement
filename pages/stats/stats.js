const util = require('../../utils/util.js')

Page({
  data: {
    // 销售统计
    monthSales: 0,
    monthOrders: 0,
    monthProfit: 0,
    avgOrderAmount: 0,

    // 产品销售排行
    productRank: [],

    // 客户消费排行
    customerRank: [],

    // 库存统计
    totalStock: 0,
    stockValue: 0,
    lowStockProducts: [],

    // 月度趋势
    monthlyData: []
  },

  onShow() {
    this.loadStats()
  },

  loadStats() {
    const products = wx.getStorageSync('products') || []
    const stock = wx.getStorageSync('stock') || {}
    const orders = wx.getStorageSync('salesOrders') || []
    const customers = wx.getStorageSync('customers') || []

    const now = new Date()
    const monthStr = now.getFullYear() + '-' + util.padZero(now.getMonth() + 1)

    // 本月订单
    const monthOrders = orders.filter(o => o.date && o.date.startsWith(monthStr))
    const monthSales = monthOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)

    // 本月利润（简单计算：销售额 - 成本）
    let monthCost = 0
    monthOrders.forEach(o => {
      if (o.items) {
        o.items.forEach(item => {
          const p = products.find(p => p.id === item.productId)
          if (p) monthCost += (p.cost || 0) * item.quantity
        })
      }
    })
    const monthProfit = monthSales - monthCost

    const avgOrderAmount = monthOrders.length > 0 ? monthSales / monthOrders.length : 0

    // 产品销售排行
    const productSales = {}
    orders.forEach(o => {
      if (o.items) {
        o.items.forEach(item => {
          if (!productSales[item.productId]) {
            productSales[item.productId] = {
              id: item.productId,
              name: item.productName,
              quantity: 0,
              amount: 0
            }
          }
          productSales[item.productId].quantity += item.quantity
          productSales[item.productId].amount += item.amount || (item.price * item.quantity)
        })
      }
    })
    const productRank = Object.values(productSales)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5)
      .map(p => ({
        ...p,
        amountStr: util.formatMoney(p.amount)
      }))

    // 客户消费排行
    const customerSpend = {}
    orders.forEach(o => {
      if (!customerSpend[o.customerId]) {
        customerSpend[o.customerId] = {
          id: o.customerId,
          name: o.customerName,
          orderCount: 0,
          totalAmount: 0
        }
      }
      customerSpend[o.customerId].orderCount++
      customerSpend[o.customerId].totalAmount += o.totalAmount || 0
    })
    const customerRank = Object.values(customerSpend)
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 5)
      .map(c => ({
        ...c,
        totalAmountStr: util.formatMoney(c.totalAmount)
      }))

    // 库存统计
    let totalStock = 0
    let stockValue = 0
    const lowStockProducts = []
    products.forEach(p => {
      const qty = stock[p.id] || 0
      totalStock += qty
      stockValue += qty * p.cost
      if (qty <= 5) {
        lowStockProducts.push({ name: p.name, qty, id: p.id })
      }
    })

    this.setData({
      monthSales: util.formatMoney(monthSales),
      monthOrders: monthOrders.length,
      monthProfit: util.formatMoney(monthProfit),
      avgOrderAmount: util.formatMoney(avgOrderAmount),
      productRank,
      customerRank,
      totalStock,
      stockValue: util.formatMoney(stockValue),
      lowStockProducts
    })
  }
})
