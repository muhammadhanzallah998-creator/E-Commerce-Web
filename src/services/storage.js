const defaults = {
 accounts: [
  {id:"admin-demo",name:"Demo Admin",email:"admin@demo.com",password:"admin123",role:"admin",status:"active"},
  {id:"vendor-demo",name:"Demo Vendor",email:"vendor@demo.com",password:"vendor123",role:"vendor",status:"active"},
  {id:"buyer-demo",name:"Demo Buyer",email:"buyer@demo.com",password:"buyer123",role:"buyer",status:"active"}
 ],
 vendors:[{id:"v-demo",accountId:"vendor-demo",name:"Demo Vendor",email:"vendor@demo.com",businessName:"Demo Store",status:"active"}],
 buyers:[{id:"b-demo",accountId:"buyer-demo",name:"Demo Buyer",email:"buyer@demo.com",status:"active"}],
 categories:[{id:"c1",name:"Electronics",description:"Gadgets and devices"},{id:"c2",name:"Fashion",description:"Clothing and accessories"},{id:"c3",name:"Home",description:"Home essentials"}],
 products:[
  {id:"p1",vendorId:"vendor-demo",name:"Wireless Headphones",category:"Electronics",price:4500,stock:18,status:"active",description:"Comfortable wireless headphones.",image:""},
  {id:"p2",vendorId:"vendor-demo",name:"Everyday Backpack",category:"Fashion",price:2800,stock:12,status:"active",description:"Durable daily backpack.",image:""}
 ],
 orders:[], shipping:[{id:"s1",name:"Standard Delivery",charge:200,estimated:"3-5 days",status:"active"},{id:"s2",name:"Express Delivery",charge:450,estimated:"1-2 days",status:"active"}],
 cart:[], wishlist:[], reviews:[]
};
export const storage = {
 get(key) { try { const value=localStorage.getItem("mv_"+key); if(value!==null) return JSON.parse(value); localStorage.setItem("mv_"+key,JSON.stringify(defaults[key]||[])); return defaults[key]||[]; } catch { return defaults[key]||[]; } },
 set(key,value) { localStorage.setItem("mv_"+key,JSON.stringify(value)); },
 add(key,record) { const rows=this.get(key); const item={id:crypto.randomUUID(),createdAt:new Date().toISOString(),...record}; this.set(key,[item,...rows]); return item; },
 update(key,id,changes) { this.set(key,this.get(key).map(x=>x.id===id?{...x,...changes}:x)); },
 remove(key,id) { this.set(key,this.get(key).filter(x=>x.id!==id)); }
};
