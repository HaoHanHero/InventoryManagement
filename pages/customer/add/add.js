const util = require('../../../utils/util.js')

Page({
  data: {
    form: {
      id: '',
      name: '',
      contact: '',
      phone: '',
      address: '',
      level: '普通',
      remark: ''
    },
    levels: ['普通', '重要', 'VIP'],
    levelIndex: 0,
    isEdit: false
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ isEdit: true })
      const customers = wx.getStorageSync('customers') || []
      const c = customers.find(c => c.id === options.id)
      if (c) {
        const idx = this.data.levels.indexOf(c.level)
        this.setData({
          form: { ...c },
          levelIndex: idx >= 0 ? idx : 0
        })
      }
    } else {
      const customers = wx.getStorageSync('customers') || []
      const nextNum = customers.length + 1
      this.setData({ 'form.id': 'C' + String(nextNum).padStart(3, '0') })
    }
    wx.setNavigationBarTitle({ title: this.data.isEdit ? '编辑客户' : '新增客户' })
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ ['form.' + field]: e.detail.value })
  },

  onLevelChange(e) {
    const idx = e.detail.value
    this.setData({
      levelIndex: idx,
      'form.level': this.data.levels[idx]
    })
  },

  onSave() {
    const { form, isEdit } = this.data
    if (!form.name) { util.showError('请输入客户名称'); return }
    if (!form.phone) { util.showError('请输入电话'); return }

    let customers = wx.getStorageSync('customers') || []

    if (isEdit) {
      const idx = customers.findIndex(c => c.id === form.id)
      if (idx >= 0) customers[idx] = { ...form }
    } else {
      if (customers.find(c => c.id === form.id)) {
        util.showError('编号已存在')
        return
      }
      customers.push({
        ...form,
        createTime: util.formatDate()
      })
    }

    wx.setStorageSync('customers', customers)
    util.showSuccess(isEdit ? '已更新' : '已添加')
    setTimeout(() => wx.navigateBack(), 1000)
  }
})
