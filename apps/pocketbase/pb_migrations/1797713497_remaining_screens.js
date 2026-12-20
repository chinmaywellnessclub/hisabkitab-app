migrate((app) => {
  const customers = app.findCollectionByNameOrId('customers');
  customers.fields.add(new TextField({name:'address',max:500}));
  app.save(customers);
  const shop = app.findCollectionByNameOrId('shop');
  shop.fields.add(new TextField({name:'bill_footer',max:200}));
  shop.fields.add(new NumberField({name:'low_stock_default',min:0}));
  shop.fields.add(new TextField({name:'last_backup_at'}));
  app.save(shop);
  const settings = app.settings();
  settings.batch.enabled = true;
  settings.batch.maxRequests = 2500;
  app.save(settings);
}, (app) => {
  const customers = app.findCollectionByNameOrId('customers');
  customers.fields.removeByName('address');app.save(customers);
  const shop = app.findCollectionByNameOrId('shop');
  ['bill_footer','low_stock_default','last_backup_at'].forEach(name=>shop.fields.removeByName(name));app.save(shop);
});
