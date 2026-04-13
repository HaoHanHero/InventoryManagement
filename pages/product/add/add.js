const util = require('../../../utils/util.js')

Page({
  data: {
    form: {
      id: '',
      name: '',
      category: '定焦镜头',
      spec: '',
      price: '',
      cost: '',
      unit: '个',
      remark: ''
    },
    categories: ['定焦镜头', '变焦镜头', '微距镜头', '广角镜头', '长焦镜头', '配件', '其他'],
    categoryIndex: 0,
    isEdit: false
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ isEdit: true })
      const products = wx.getStorageSync('products') || []
      const product = products.find(p => p.id === options.id)
      if (product) {
        const idx = this.data.categories.indexOf(product.category)
        this.setData({
          form: { ...product, price: String(product.price), cost: String(product.cost) },
          categoryIndex: idx >= 0 ? idx : 0
        })
      }
    } else {
      // 自动生成编号
      const products = wx.getStorageSync('products') || []
      const nextNum = products.length + 1
      this.setData({ 'form.id': 'P' + String(nextNum).padStart(3, '0') })
    }
    wx.setNavigationBarTitle({ title: this.data.isEdit ? '编辑产品' : '添加产品' })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ ['form.' + field]: e.detail.value })
  },

  onCategoryChange(e) {
    const idx = e.detail.value
    this.setData({
      categoryIndex: idx,
      'form.category': this.data.categories[idx]
    })
  },

  onSave() {
    const { form, isEdit } = this.data
    if (!form.name) { util.showError('请输入产品名称'); return }
    if (!form.price) { util.showError('请输入销售价'); return }
    if (!form.cost) { util.showError('请输入成本价'); return }

    let products = wx.getStorageSync('products') || []
    const product = {
      ...form,
      price: parseFloat(form.price),
      cost: parseFloat(form.cost)
    }

    if (isEdit) {
      const idx = products.findIndex(p => p.id === form.id)
      if (idx >= 0) products[idx] = product
    } else {
      // 检查编号是否重复
      if (products.find(p => p.id === form.id)) {
        util.showError('编号已存在')
        return
      }
      products.push(product)
      // 初始化库存为0
      let stock = wx.getStorageSync('stock') || {}
      stock[form.id] = 0
      wx.setStorageSync('stock', stock)
    }

    wx.setStorageSync('products', products)
    util.showSuccess(isEdit ? '已更新' : '已添加')
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
