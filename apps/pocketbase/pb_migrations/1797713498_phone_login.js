migrate((app) => {
 const users=app.findCollectionByNameOrId('users');
 users.fields.add(new TextField({name:'phone',max:10,pattern:'^[6-9][0-9]{9}$'}));
 users.indexes.push("CREATE UNIQUE INDEX idx_users_phone ON users (phone) WHERE phone != ''");
 users.passwordAuth.enabled=true;users.passwordAuth.identityFields=['email','phone'];app.save(users);
}, (app) => {
 const users=app.findCollectionByNameOrId('users');users.passwordAuth.identityFields=['email'];users.indexes=users.indexes.filter(i=>!i.includes('idx_users_phone'));users.fields.removeByName('phone');app.save(users);
});
