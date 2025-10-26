const DB_NAME = 'clothesnearby_demo_v1';
const STORE_USERS = 'users';
const STORE_ITEMS = 'items';
let dbPromise = null;
function openDB(){ if(dbPromise) return dbPromise; dbPromise = new Promise((res,rej)=>{ const r = indexedDB.open(DB_NAME,1); r.onupgradeneeded = (e)=>{ const db = e.target.result; if(!db.objectStoreNames.contains(STORE_USERS)) db.createObjectStore(STORE_USERS, {keyPath:'id'}); if(!db.objectStoreNames.contains(STORE_ITEMS)) db.createObjectStore(STORE_ITEMS, {keyPath:'id'}); }; r.onsuccess = (e)=> res(e.target.result); r.onerror = (e)=> rej(e); }); return dbPromise; }
async function put(store,obj){ const db = await openDB(); return new Promise((res,rej)=>{ const tx = db.transaction(store,'readwrite').objectStore(store).put(obj); tx.onsuccess = ()=>res(obj); tx.onerror = (e)=>rej(e); }); }
async function getAll(store){ const db = await openDB(); return new Promise((res,rej)=>{ const r = db.transaction(store).objectStore(store).getAll(); r.onsuccess = ()=>res(r.result); r.onerror = (e)=>rej(e); }); }
async function getById(store,idv){ const db = await openDB(); return new Promise((res,rej)=>{ const r = db.transaction(store).objectStore(store).get(idv); r.onsuccess = ()=>res(r.result); r.onerror=(e)=>rej(e); }); }
async function del(store,idv){ const db = await openDB(); return new Promise((res,rej)=>{ const r = db.transaction(store,'readwrite').objectStore(store).delete(idv); r.onsuccess = ()=>res(); r.onerror = (e)=>rej(e); }); }
