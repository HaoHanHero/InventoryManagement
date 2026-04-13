// ==================== DATA LAYER ====================
const DB={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){localStorage.setItem(k,JSON.stringify(v))},del(k){localStorage.removeItem(k)}};

function initData(){
  if(!DB.get('products'))DB.set('products',[
    {id:'P001',name:'Summilux 35mm f/1.4',category:'定焦镜头',spec:'35mm',price:15800,cost:9500,unit:'个',remark:'经典人文镜头'},
    {id:'P002',name:'Summicron 50mm f/2',category:'定焦镜头',spec:'50mm',price:12600,cost:7800,unit:'个',remark:'标准镜头'},
    {id:'P003',name:'Elmarit 28mm f/2.8',category:'定焦镜头',spec:'28mm',price:18900,cost:11200,unit:'个',remark:'广角镜头'},
    {id:'P004',name:'Noctilux 50mm f/0.95',category:'定焦镜头',spec:'50mm',price:78000,cost:45000,unit:'个',remark:'旗舰大光圈'},
    {id:'P005',name:'APO-Summicron 75mm f/2',category:'定焦镜头',spec:'75mm',price:22800,cost:13500,unit:'个',remark:'人像镜头'}
  ]);
  if(!DB.get('stock'))DB.set('stock',{P001:25,P002:30,P003:15,P004:5,P005:18});
  if(!DB.get('stockRecords'))DB.set('stockRecords',[
    {id:'SR001',productId:'P001',productName:'Summilux 35mm f/1.4',type:'in',quantity:25,date:'2026-03-01',operator:'张三',remark:'初始入库'},
    {id:'SR002',productId:'P002',productName:'Summicron 50mm f/2',type:'in',quantity:30,date:'2026-03-01',operator:'张三',remark:'初始入库'},
    {id:'SR003',productId:'P003',productName:'Elmarit 28mm f/2.8',type:'in',quantity:15,date:'2026-03-05',operator:'李四',remark:'生产入库'},
    {id:'SR004',productId:'P004',productName:'Noctilux 50mm f/0.95',type:'in',quantity:5,date:'2026-03-10',operator:'张三',remark:'生产入库'},
    {id:'SR005',productId:'P005',productName:'APO-Summicron 75mm f/2',type:'in',quantity:18,date:'2026-03-12',operator:'李四',remark:'生产入库'}
  ]);
  if(!DB.get('customers'))DB.set('customers',[
    {id:'C001',name:'北京光影摄影器材店',contact:'王先生',phone:'13800138001',address:'北京市朝阳区摄影器材城A座',level:'VIP',remark:'大客户',createTime:'2026-01-15'},
    {id:'C002',name:'上海徕卡专卖店',contact:'李女士',phone:'13900139002',address:'上海市静安区南京西路888号',level:'VIP',remark:'授权经销商',createTime:'2026-01-20'},
    {id:'C003',name:'广州摄友汇',contact:'陈先生',phone:'13700137003',address:'广州市天河区天河路228号',level:'普通',remark:'新客户',createTime:'2026-02-10'},
    {id:'C004',name:'深圳影像工作室',contact:'赵先生',phone:'13600136004',address:'深圳市南山区科技园',level:'重要',remark:'批量采购',createTime:'2026-02-28'}
  ]);
  if(!DB.get('salesOrders'))DB.set('salesOrders',[
    {id:'SO20260315001',customerId:'C001',customerName:'北京光影摄影器材店',items:[{productId:'P001',productName:'Summilux 35mm f/1.4',quantity:2,price:15800,amount:31600},{productId:'P002',productName:'Summicron 50mm f/2',quantity:1,price:12600,amount:12600}],totalAmount:44200,status:'已完成',date:'2026-03-15',operator:'张三',remark:''},
    {id:'SO20260320001',customerId:'C002',customerName:'上海徕卡专卖店',items:[{productId:'P004',productName:'Noctilux 50mm f/0.95',quantity:1,price:78000,amount:78000}],totalAmount:78000,status:'已完成',date:'2026-03-20',operator:'李四',remark:'VIP客户'},
    {id:'SO20260328001',customerId:'C004',customerName:'深圳影像工作室',items:[{productId:'P003',productName:'Elmarit 28mm f/2.8',quantity:3,price:18900,amount:56700},{productId:'P005',productName:'APO-Summicron 75mm f/2',quantity:2,price:22800,amount:45600}],totalAmount:102300,status:'待发货',date:'2026-03-28',operator:'张三',remark:'加急发货'}
  ]);
}

// ==================== UTILS ====================
const pad=n=>n<10?'0'+n:''+n;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const thisMonth=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)};
const fm=n=>parseFloat(n||0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const gid=p=>p+Date.now().toString(36)+Math.random().toString(36).substr(2,4);
const sc=s=>s==='已完成'?'tag-green':s==='待发货'?'tag-orange':s==='已取消'?'tag-red':'tag-blue';
const shc=s=>s==='已完成'?'sd':s==='已取消'?'sc':'sp';
function toast(m){const t=document.createElement('div');t.textContent=m;Object.assign(t.style,{position:'fixed',top:'40%',left:'50%',transform:'translate(-50%,-50%)',background:'rgba(0,0,0,.75)',color:'#fff',padding:'12px 28px',borderRadius:'8px',fontSize:'15px',zIndex:'9999',fontWeight:'500'});document.body.appendChild(t);setTimeout(()=>t.remove(),1500)}

// ==================== NAVIGATION ====================
let currentTab='home',pageStack=[];
function switchTab(tab){pageStack=[];currentTab=tab;document.querySelectorAll('.page-view').forEach(p=>p.classList.remove('active'));document.getElementById('page-'+tab).classList.add('active');document.querySelectorAll('.tab-item').forEach((t,i)=>t.classList.toggle('active',['home','inventory','sales','customer','mine'][i]===tab));document.getElementById('tabBar').style.display='flex';document.getElementById('backBtn').style.display='none';const titles={home:'镜头进销存',inventory:'库存管理',sales:'销售管理',customer:'客户管理',mine:'我的'};document.getElementById('navTitle').textContent=titles[tab];document.getElementById('pageContent').scrollTop=0;refreshPage(tab)}
function navigateTo(page,params){pageStack.push({page:currentTab,scroll:document.getElementById('pageContent').scrollTop});document.querySelectorAll('.page-view').forEach(p=>p.classList.remove('active'));document.getElementById('page-'+page).classList.add('active');document.getElementById('tabBar').style.display='none';document.getElementById('backBtn').style.display='block';const titles={product:'产品管理','product-add':'添加产品','product-detail':'产品详情',inbound:'产品入库',outbound:'产品出库',records:'出入库记录','sales-create':'销售开单','sales-detail':'订单详情','customer-add':'新增客户','customer-detail':'客户详情',stats:'数据统计'};document.getElementById('navTitle').textContent=titles[page]||'';document.getElementById('pageContent').scrollTop=0;window._cp=page;window._pp=params||{};refreshPage(page)}
function goBack(){if(pageStack.length===0){switchTab(currentTab);return}const prev=pageStack.pop();if(pageStack.length===0)switchTab(prev.page||currentTab);else{const top=pageStack[pageStack.length-1];switchTab(top.page||currentTab)}}

function refreshPage(p){const fn={home:renderHome,inventory:renderInventory,sales:renderSales,customer:renderCustomer,mine:renderMine,product:renderProductList,'product-add':renderProductAdd,'product-detail':renderProductDetail,inbound:renderInbound,outbound:renderOutbound,records:renderRecords,'sales-create':renderSalesCreate,'sales-detail':renderSalesDetail,'customer-add':renderCustomerAdd,'customer-detail':renderCustomerDetail,stats:renderStats};if(fn[p])fn[p]()}

// ==================== HOME ====================
function renderHome(){const products=DB.get('products')||[],stock=DB.get('stock')||{},orders=DB.get('salesOrders')||[];let ts=0,ls=0;products.forEach(p=>{const q=stock[p.id]||0;ts+=q;if(q<=5)ls++});const mm=thisMonth();let ms=0,pd=0;orders.forEach(o=>{if(o.date&&o.date.startsWith(mm))ms+=o.totalAmount||0;if(o.status==='待发货'||o.status==='待确认')pd++});
document.getElementById('homeStats').innerHTML=`<div class="stat-card"><div class="sv text-blue">¥${fm(ms)}</div><div class="sl">本月销售</div></div><div class="stat-card"><div class="sv text-green">${ts}</div><div class="sl">库存总量</div></div><div class="stat-card"><div class="sv text-orange">${pd}</div><div class="sl">待处理</div></div><div class="stat-card"><div class="sv text-red">${ls}</div><div class="sl">低库存</div></div>`;
const recent=orders.slice(-5).reverse();document.getElementById('homeOrders').innerHTML=recent.length===0?'<div class="empty-state text-gray">暂无订单数据</div>':recent.map(o=>`<div class="order-item" onclick="navigateTo('sales-detail',{id:'${o.id}'})"><div><div style="font-weight:500;margin-bottom:3px">${o.customerName}</div><div class="text-sm text-gray">${o.date} · ${o.id}</div></div><div style="text-align:right"><div style="font-size:16px;font-weight:600;margin-bottom:4px">¥${fm(o.totalAmount)}</div><span class="tag ${sc(o.status)}">${o.status}</span></div></div>`).join('')}

// ==================== INVENTORY ====================
let invF='';
function renderInventory(){const products=DB.get('products')||[],stock=DB.get('stock')||{};let tq=0,tv=0;products.forEach(p=>{const q=stock[p.id]||0;tq+=q;tv+=q*p.cost});document.getElementById('invSummary').innerHTML=`<div class="si"><div class="sv text-blue">${tq}</div><div class="sl">总数量</div></div><div class="sd"></div><div class="si"><div class="sv text-green">¥${fm(tv)}</div><div class="sl">总价值(成本)</div></div>`;renderStockList(products,stock,invF)}
function filterStock(v){invF=v.toLowerCase();const p=DB.get('products')||[],s=DB.get('stock')||{};renderStockList(p,s,invF)}
function renderStockList(products,stock,key){let list=products;if(key)list=list.filter(p=>p.name.toLowerCase().includes(key)||p.id.toLowerCase().includes(key));document.getElementById('invList').innerHTML=list.length===0?'<div class="empty-state"><span class="ei">📦</span>暂无库存数据</div>':list.map(p=>{const q=stock[p.id]||0,low=q<=5;return`<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;cursor:pointer" onclick="navigateTo('product-detail',{id:'${p.id}'})"><div><div style="font-weight:500;margin-bottom:6px">${p.name}</div><div style="display:flex;gap:6px"><span class="tag tag-blue">${p.category||''}</span>${low?'<span class="tag tag-red">低库存</span>':''}</div></div><div style="text-align:right"><div style="font-size:18px;font-weight:700${low?';color:var(--red)':''}">${q} ${p.unit}</div><div class="text-sm text-gray">¥${fm(q*p.cost)}</div></div></div>`}).join('')}

// ==================== SALES ====================
let salesSt='全部';
function renderSales(){const orders=DB.get('salesOrders')||[],mm=thisMonth();let mt=0;orders.forEach(o=>{if(o.date&&o.date.startsWith(mm))mt+=o.totalAmount||0});document.getElementById('salesMonthTotal').textContent='¥'+fm(mt);
document.getElementById('salesFilter').innerHTML=['全部','待确认','待发货','已完成','已取消'].map(s=>`<div class="filter-tab ${salesSt===s?'active':''}" onclick="salesSt='${s}';renderSales()">${s}</div>`).join('');
let list=orders.slice().reverse();if(salesSt!=='全部')list=list.filter(o=>o.status===salesSt);document.getElementById('salesList').innerHTML=list.length===0?'<div class="empty-state"><span class="ei">💰</span>暂无订单</div>':list.map(o=>`<div class="card" style="padding:14px 16px;cursor:pointer" onclick="navigateTo('sales-detail',{id:'${o.id}'})"><div class="flex-between" style="margin-bottom:8px"><span class="text-sm text-gray" style="font-family:monospace">${o.id}</span><span class="tag ${sc(o.status)}">${o.status}</span></div><div class="flex-between" style="margin-bottom:6px"><span style="font-size:16px;font-weight:600">${o.customerName}</span><span style="font-size:18px;font-weight:700;color:var(--red)">¥${fm(o.totalAmount)}</span></div><div class="flex-between"><span class="text-sm text-gray">${o.date} · ${(o.items||[]).length}种产品</span><span class="text-sm text-gray">${o.operator}</span></div></div>`).join('')}

// ==================== CUSTOMER ====================
let custF='';
function renderCustomer(){const customers=DB.get('customers')||[],orders=DB.get('salesOrders')||[],vip=customers.filter(c=>c.level==='VIP').length;document.getElementById('custSummary').innerHTML=`<div class="si"><div class="sv text-blue">${customers.length}</div><div class="sl">全部客户</div></div><div class="sd"></div><div class="si"><div class="sv text-orange">${vip}</div><div class="sl">VIP客户</div></div>`;renderCustList(customers,orders,custF)}
function filterCustomers(v){custF=v.toLowerCase();renderCustomer()}
function renderCustList(customers,orders,key){let list=customers;if(key)list=list.filter(c=>c.name.toLowerCase().includes(key)||(c.contact||'').includes(key)||(c.phone||'').includes(key));document.getElementById('custList').innerHTML=list.length===0?'<div class="empty-state"><span class="ei">👤</span>暂无客户</div>':list.map(c=>{const co=orders.filter(o=>o.customerId===c.id),ts=co.reduce((s,o)=>s+(o.totalAmount||0),0),lc=c.level==='VIP'?'tag-orange':c.level==='重要'?'tag-blue':'tag-green';return`<div class="card" style="padding:14px 16px;cursor:pointer" onclick="navigateTo('customer-detail',{id:'${c.id}'})"><div class="flex-between" style="margin-bottom:8px"><div><span style="font-size:16px;font-weight:600">${c.name}</span> <span class="tag ${lc}">${c.level}</span></div><div class="call-icon" onclick="event.stopPropagation();callPhone('${c.phone}')">📞</div></div><div class="text-sm text-gray" style="margin-bottom:8px">联系人: ${c.contact} · ${c.phone}</div><div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);font-size:13px"><span>订单 ${co.length} 笔</span><span class="text-green text-bold">累计 ¥${fm(ts)}</span></div></div>`}).join('')}
function callPhone(p){if(p)window.location.href='tel:'+p}

// ==================== MINE ====================
function renderMine(){const p=DB.get('products')||[],c=DB.get('customers')||[],o=DB.get('salesOrders')||[];document.getElementById('mineOv').innerHTML=`<div class="di"><div class="dn">${p.length}</div><div class="dl">产品</div></div><div class="di"><div class="dn">${c.length}</div><div class="dl">客户</div></div><div class="di"><div class="dn">${o.length}</div><div class="dl">订单</div></div>`;document.getElementById('mineStorage').textContent='本地存储已用: '+(new Blob(Object.values(localStorage)).size/1024).toFixed(1)+' KB'}
function resetDemo(){if(confirm('确定恢复演示数据？')){localStorage.clear();initData();switchTab('mine');toast('已恢复')}}
function clearAllData(){if(confirm('确定清除所有数据？不可恢复！')){if(confirm('再次确认！')){localStorage.clear();initData();switchTab('mine');toast('数据已清除')}}}
function showAbout(){alert('镜头进销存管理系统 v1.0.0\n专为莱卡镜头生产销售企业定制')}
