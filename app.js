App({
  onLaunch() {
    this.initData()
  },

  globalData: {
    userInfo: null,
    companyName: '莱卡镜头科技'
  },

  // 初始化默认数据
  initData() {
    // 初始化产品数据
    if (!wx.getStorageSync('products')) {
      wx.setStorageSync('products', [
        { id: 'P001', name: 'Summilux 35mm f/1.4', category: '定焦镜头', spec: '35mm', price: 15800, cost: 9500, unit: '个', image: '', remark: '经典人文镜头' },
        { id: 'P002', name: 'Summicron 50mm f/2', category: '定焦镜头', spec: '50mm', price: 12600, cost: 7800, unit: '个', image: '', remark: '标准镜头' },
        { id: 'P003', name: 'Elmarit 28mm f/2.8', category: '定焦镜头', spec: '28mm', price: 18900, cost: 11200, unit: '个', image: '', remark: '广角镜头' },
        { id: 'P004', name: 'Noctilux 50mm f/0.95', category: '定焦镜头', spec: '50mm', price: 78000, cost: 45000, unit: '个', image: '', remark: '旗舰大光圈' },
        { id: 'P005', name: 'APO-Summicron 75mm f/2', category: '定焦镜头', spec: '75mm', price: 22800, cost: 13500, unit: '个', image: '', remark: '人像镜头' }
      ])
    }

    // 初始化库存数据
    if (!wx.getStorageSync('stock')) {
      wx.setStorageSync('stock', {
        'P001': 25,
        'P002': 30,
        'P003': 15,
        'P004': 5,
        'P005': 18
      })
    }

    // 初始化库存记录
    if (!wx.getStorageSync('stockRecords')) {
      wx.setStorageSync('stockRecords', [
        { id: 'SR001', productId: 'P001', type: 'in', quantity: 25, date: '2026-03-01', operator: '张三', remark: '初始入库' },
        { id: 'SR002', productId: 'P002', type: 'in', quantity: 30, date: '2026-03-01', operator: '张三', remark: '初始入库' },
        { id: 'SR003', productId: 'P003', type: 'in', quantity: 15, date: '2026-03-05', operator: '李四', remark: '生产入库' },
        { id: 'SR004', productId: 'P004', type: 'in', quantity: 5, date: '2026-03-10', operator: '张三', remark: '生产入库' },
        { id: 'SR005', productId: 'P005', type: 'in', quantity: 18, date: '2026-03-12', operator: '李四', remark: '生产入库' }
      ])
    }

    // 初始化客户数据
    if (!wx.getStorageSync('customers')) {
      wx.setStorageSync('customers', [
        { id: 'C001', name: '北京光影摄影器材店', contact: '王先生', phone: '13800138001', address: '北京市朝阳区摄影器材城A座', level: 'VIP', remark: '大客户，月均订单3-5单', createTime: '2026-01-15' },
        { id: 'C002', name: '上海徕卡专卖店', contact: '李女士', phone: '13900139002', address: '上海市静安区南京西路888号', level: 'VIP', remark: '授权经销商', createTime: '2026-01-20' },
        { id: 'C003', name: '广州摄友汇', contact: '陈先生', phone: '13700137003', address: '广州市天河区天河路228号', level: '普通', remark: '新客户', createTime: '2026-02-10' },
        { id: 'C004', name: '深圳影像工作室', contact: '赵先生', phone: '13600136004', address: '深圳市南山区科技园', level: '重要', remark: '工作室批量采购', createTime: '2026-02-28' }
      ])
    }

    // 初始化销售订单
    if (!wx.getStorageSync('salesOrders')) {
      wx.setStorageSync('salesOrders', [
        {
          id: 'SO20260315001',
          customerId: 'C001',
          customerName: '北京光影摄影器材店',
          items: [
            { productId: 'P001', productName: 'Summilux 35mm f/1.4', quantity: 2, price: 15800, amount: 31600 },
            { productId: 'P002', productName: 'Summicron 50mm f/2', quantity: 1, price: 12600, amount: 12600 }
          ],
          totalAmount: 44200,
          status: '已完成',
          date: '2026-03-15',
          operator: '张三',
          remark: ''
        },
        {
          id: 'SO20260320001',
          customerId: 'C002',
          customerName: '上海徕卡专卖店',
          items: [
            { productId: 'P004', productName: 'Noctilux 50mm f/0.95', quantity: 1, price: 78000, amount: 78000 }
          ],
          totalAmount: 78000,
          status: '已完成',
          date: '2026-03-20',
          operator: '李四',
          remark: 'VIP客户'
        },
        {
          id: 'SO20260328001',
          customerId: 'C004',
          customerName: '深圳影像工作室',
          items: [
            { productId: 'P003', productName: 'Elmarit 28mm f/2.8', quantity: 3, price: 18900, amount: 56700 },
            { productId: 'P005', productName: 'APO-Summicron 75mm f/2', quantity: 2, price: 22800, amount: 45600 }
          ],
          totalAmount: 102300,
          status: '待发货',
          date: '2026-03-28',
          operator: '张三',
          remark: '加急发货'
        }
      ])
    }
  }
})
