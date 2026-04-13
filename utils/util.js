// 工具函数

// 生成唯一ID
function generateId(prefix) {
  const now = new Date()
  const dateStr = now.getFullYear().toString() +
    padZero(now.getMonth() + 1) +
    padZero(now.getDate())
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return (prefix || '') + dateStr + random
}

// 补零
function padZero(num) {
  return num < 10 ? '0' + num : '' + num
}

// 格式化日期
function formatDate(date) {
  if (!date) date = new Date()
  if (typeof date === 'string') date = new Date(date)
  return date.getFullYear() + '-' + padZero(date.getMonth() + 1) + '-' + padZero(date.getDate())
}

// 格式化金额
function formatMoney(num) {
  if (!num && num !== 0) return '0.00'
  return parseFloat(num).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// 显示成功提示
function showSuccess(title) {
  wx.showToast({ title: title || '操作成功', icon: 'success', duration: 1500 })
}

// 显示错误提示
function showError(title) {
  wx.showToast({ title: title || '操作失败', icon: 'error', duration: 1500 })
}

// 显示加载
function showLoading(title) {
  wx.showLoading({ title: title || '加载中...', mask: true })
}

// 隐藏加载
function hideLoading() {
  wx.hideLoading()
}

// 确认弹窗
function confirm(content, title) {
  return new Promise((resolve, reject) => {
    wx.showModal({
      title: title || '提示',
      content: content,
      confirmColor: '#1a73e8',
      success(res) {
        if (res.confirm) resolve(true)
        else resolve(false)
      },
      fail() { resolve(false) }
    })
  })
}

// 获取产品名称
function getProductName(productId) {
  const products = wx.getStorageSync('products') || []
  const p = products.find(item => item.id === productId)
  return p ? p.name : '未知产品'
}

// 获取客户名称
function getCustomerName(customerId) {
  const customers = wx.getStorageSync('customers') || []
  const c = customers.find(item => item.id === customerId)
  return c ? c.name : '未知客户'
}

// 计算库存总值
function calcStockValue() {
  const products = wx.getStorageSync('products') || []
  const stock = wx.getStorageSync('stock') || {}
  let total = 0
  products.forEach(p => {
    total += (stock[p.id] || 0) * p.cost
  })
  return total
}

// 计算本月销售额
function calcMonthSales() {
  const orders = wx.getStorageSync('salesOrders') || []
  const now = new Date()
  const monthStr = now.getFullYear() + '-' + padZero(now.getMonth() + 1)
  let total = 0
  orders.forEach(o => {
    if (o.date && o.date.startsWith(monthStr)) {
      total += o.totalAmount || 0
    }
  })
  return total
}

module.exports = {
  generateId,
  padZero,
  formatDate,
  formatMoney,
  showSuccess,
  showError,
  showLoading,
  hideLoading,
  confirm,
  getProductName,
  getCustomerName,
  calcStockValue,
  calcMonthSales
}
