/* Penny Place — Firebase adapter for hosting outside Claude (Netlify etc.).
   The game talks to window.claude.use('room'|'db'|'user'). On claude.ai that is provided by Claude.
   Here we provide the same small interface backed by Firebase (Anonymous Auth + Realtime Database).
   Needs window.KC_FIREBASE (see firebase-config.js). Without it the game stays single-player. */
(function(){
  if (window.claude && window.claude.use) return;               // running on claude.ai: use the real thing
  var CFG = window.KC_FIREBASE;
  if (!CFG || !CFG.apiKey || !CFG.databaseURL) return;           // not configured: single-player
  var V = '10.12.2', BASE = 'https://www.gstatic.com/firebasejs/' + V + '/';
  function load(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
  var ready = null;
  function boot(){
    if (ready) return ready;
    ready = load(BASE+'firebase-app-compat.js')
      .then(function(){return Promise.all([load(BASE+'firebase-auth-compat.js'),load(BASE+'firebase-database-compat.js')])})
      .then(function(){
        var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(CFG);
        var auth = firebase.auth(app);
        return new Promise(function(res,rej){
          var first = true;   // reuse the saved anonymous user; only sign in when there is none (a new sign-in would swap the id under other open tabs)
          var off = auth.onAuthStateChanged(function(u){
            if(u){off();res({app:app,auth:auth,db:firebase.database(app),uid:u.uid});return}
            if(first){first=false;auth.signInAnonymously().catch(function(e){console.warn('[kc] sign-in failed',e);rej(e)})}
          });
        });
      });
    ready.catch(function(e){console.warn('[kc] Firebase unavailable, single-player only',e)});
    return ready;
  }
  var clean = function(o){return o==null?o:JSON.parse(JSON.stringify(o))};   // RTDB rejects undefined
  var TAB = Math.random().toString(36).slice(2,8);

  /* ---------- room: live presence of everyone online ---------- */
  function makeRoom(F){
    var me = F.uid + '-' + TAB, ref = F.db.ref('presence'), mine = ref.child(me), peers = new Map(), STALE = 5*60*1000, last = {};
    /* if the browser's anonymous id changes (another tab signed in at the same moment), move our presence to the new id */
    F.auth.onAuthStateChanged(function(u){ if(!u||me.indexOf(u.uid+'-')===0)return; me=u.uid+'-'+TAB; mine=ref.child(me); mine.onDisconnect().remove(); mine.update(Object.assign({},last,{_t:firebase.database.ServerValue.TIMESTAMP})).catch(function(){}) });
    var skew = 0; F.db.ref('.info/serverTimeOffset').on('value',function(s){skew=s.val()||0});
    mine.onDisconnect().remove();
    var hb = setInterval(function(){mine.update({_t:firebase.database.ServerValue.TIMESTAMP}).catch(function(){})},60000);
    var entry = function(key,val){return {peer:key,presence:val,kind:'viewer',sameTab:key===me}};
    var fresh = function(v){return v && (!v._t || Date.now()+skew - v._t < STALE)};
    var api = {
      presence: function(o){var u=clean(o)||{};Object.assign(last,u);u._t=firebase.database.ServerValue.TIMESTAMP;return mine.update(u)},
      peers: function(){return [entry(me,{})].concat(Array.from(peers.entries()).map(function(e){return entry(e[0],e[1])}))},
      onPeers: function(cb,onClose){
        ref.on('child_added',function(s){if(s.key===me||!fresh(s.val()))return;peers.set(s.key,s.val());cb({joined:[entry(s.key,s.val())],left:[],updated:[]})});
        ref.on('child_changed',function(s){if(s.key===me)return;var v=s.val();if(!fresh(v))return;var had=peers.has(s.key);peers.set(s.key,v);cb(had?{joined:[],left:[],updated:[entry(s.key,v)]}:{joined:[entry(s.key,v)],left:[],updated:[]})});
        ref.on('child_removed',function(s){if(!peers.has(s.key))return;peers.delete(s.key);cb({joined:[],left:[entry(s.key,null)],updated:[]})});
        F.db.ref('.info/connected').on('value',function(s){if(s.val()===true){mine.onDisconnect().remove()}});
        setInterval(function(){var gone=[];peers.forEach(function(v,k){if(!fresh(v)){peers.delete(k);gone.push(entry(k,null))}});if(gone.length)cb({joined:[],left:gone,updated:[]})},30000);
      }
    };
    window.addEventListener('pagehide',function(){mine.remove();clearInterval(hb)});
    return api;
  }

  /* ---------- db: documents (saves, published cabins) ---------- */
  function makeDb(F){
    var snapOf = function(s){var v=s.val();return {id:s.key,exists:v!==null&&v!==undefined,data:function(){return v}}};
    return {
      doc: function(path){var r=F.db.ref(path);return {
        get: function(){return r.once('value').then(snapOf)},
        set: function(v){return r.set(clean(v))},
        update: function(v){return r.update(clean(v))},
        delete: function(){return r.remove()}
      }},
      collection: function(path){var q=F.db.ref(path),lim=0;var api={
        limit: function(n){lim=n;return api},
        get: function(){return (lim?q.limitToLast(lim):q).once('value').then(function(s){var docs=[];s.forEach(function(c){docs.push(snapOf(c))});return {docs:docs}})}
      };return api}
    };
  }

  /* ---------- user: a stable anonymous id for this browser ---------- */
  function makeUser(F){return {id:function(){return Promise.resolve(F.auth.currentUser?F.auth.currentUser.uid:F.uid)}}}

  /* ---------- penguin accounts: penguin name + password (Firebase Email/Password under the hood) ----------
     The name is turned into a private sign-in id (name@players.penny-place.app); no real email is used or sent.
     Firebase stores passwords hashed and slows down repeated wrong guesses. */
  function emailOf(n){return String(n).toLowerCase()+'@players.penny-place.app'}
  function nameOk(n){return /^[A-Za-z0-9_]{3,16}$/.test(n)}
  function done(F,u,n){F.uid=u.uid;return {uid:u.uid,name:n||u.displayName||String(u.email||'').split('@')[0]}}
  var pennyAuth = {
    nameOk: nameOk,
    current: function(){return boot().then(function(F){var u=F.auth.currentUser;return u&&!u.isAnonymous?done(F,u):null}).catch(function(){return null})},
    signUp: function(n,pw){return boot().then(function(F){
      if(!nameOk(n))throw {code:'pp/bad-name'};
      var cred=firebase.auth.EmailAuthProvider.credential(emailOf(n),pw),u=F.auth.currentUser;
      /* a guest who signs up keeps their penguin: the guest id becomes the account */
      var p=u&&u.isAnonymous?u.linkWithCredential(cred):F.auth.createUserWithEmailAndPassword(emailOf(n),pw);
      return p.then(function(r){return r.user.updateProfile({displayName:n}).catch(function(){}).then(function(){return done(F,r.user,n)})})})},
    logIn: function(n,pw){return boot().then(function(F){if(!nameOk(n))throw {code:'pp/bad-name'};
      return F.auth.signInWithEmailAndPassword(emailOf(n),pw).then(function(r){return done(F,r.user,n)})})},
    logOut: function(){return boot().then(function(F){return F.auth.signOut().then(function(){return F.auth.signInAnonymously()}).then(function(r){F.uid=r.user.uid})})}
  };

  window.claude = { kcFirebase:true, pennyAuth:pennyAuth, use: function(name){
    return boot().then(function(F){return name==='room'?makeRoom(F):name==='db'?makeDb(F):name==='user'?makeUser(F):null}).catch(function(){return null});
  }};
})();
