migrate((app) => {
  const settings = app.settings();
  settings.batch.enabled = true;
  app.save(settings);
  const users = app.findCollectionByNameOrId('users');
  users.createRule = '';
  users.listRule = 'id = @request.auth.id';
  users.viewRule = 'id = @request.auth.id';
  users.updateRule = 'id = @request.auth.id';
  users.deleteRule = 'id = @request.auth.id';
  app.save(users);
  const schemas = {
    shop: [['name','text'],['address','text'],['owner_phone','text'],['upi_id','text'],['upi_name','text'],['trial_started_at','text'],['is_active','bool']],
    products: [['name','text'],['emoji_image','text'],['unit','text'],['sell_price','number'],['purchase_price','number'],['stock_qty','number'],['low_stock_limit','number'],['bg_color','text'],['created_at','text']],
    customers: [['name','text'],['whatsapp','text'],['created_at','text']],
    bills: [['bill_no','text'],['customer_id','text'],['items','json'],['subtotal','number'],['discount_type','text'],['discount_value','number'],['total','number'],['payment_mode','text'],['split','json'],['cash_received','number'],['change_returned','number'],['profit','number'],['created_at','text']],
    ledger: [['customer_id','text'],['type','text'],['amount','number'],['mode','text'],['note','text'],['bill_no','text'],['balance_after','number'],['created_at','text']]
  };
  Object.keys(schemas).forEach(name => {
    let collection;
    try { collection = app.findCollectionByNameOrId(name); } catch (_) {
      collection = new Collection({name, type:'base',
        listRule:"@request.auth.id != '' && owner = @request.auth.id",
        viewRule:"@request.auth.id != '' && owner = @request.auth.id",
        createRule:"@request.auth.id != '' && @request.body.owner = @request.auth.id",
        updateRule:"owner = @request.auth.id && @request.body.owner:changed = false",
        deleteRule:"owner = @request.auth.id",
        fields:[{name:'owner',type:'relation',collectionId:users.id,required:true,maxSelect:1,cascadeDelete:true},
          ...schemas[name].map(([field,type]) => ({name:field,type})),
          {name:'created',type:'autodate',onCreate:true,onUpdate:false},
          {name:'updated',type:'autodate',onCreate:true,onUpdate:true}]
      });
      app.save(collection);
    }
  });
}, (app) => {
  ['ledger','bills','customers','products','shop'].forEach(name => {
    try { app.delete(app.findCollectionByNameOrId(name)); } catch (_) { /* Already removed. */ }
  });
});
