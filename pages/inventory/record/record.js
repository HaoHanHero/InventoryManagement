const util = require('../../../utils/util.js')

Page({
  data: {
    records: [],
    filterType: 'all'
  },

  onShow() {
    this.loadRecords()
  },

  loadRecords() {
    let records = wx.getStorageSync('stockRecords') || []
    records = records.reverse().map(r => ({
      ...r,
      typeName: r.type === 'in' ? '入库' : '出库',
      typeClass: r.type === 'in' ? 'tag-green' : 'tag-orange'
    }))

    if (this.data.filterType !== 'all') {
      records = records.filter(r => r.type === this.data.filterType)
    }

    this.setData({ records })
  },

  onFilterChange(e) {
    this.setData({ filterType: e.currentTarget.dataset.type })
    this.loadRecords()
  }
})
