window.__calls=[];
window.supabase={createClient:function(){
  var cbs=[],sess=window.__loggedIn?{user:{id:'u1',email:'arta@example.com',user_metadata:{}}}:null,u={id:'u1',email:'arta@example.com',user_metadata:{}};
  function P(v){return Promise.resolve(v)}
  function rows(){return window.__calls.filter(function(c){return c[0]==='insert'&&c[1]==='booking_requests'}).map(function(c){return JSON.parse(c[2])})}
  return {auth:{
      signInWithPassword:function(){sess={user:u};return P({data:{user:u,session:sess},error:null})},
      signUp:function(){return P({data:{user:u,session:null},error:null})},resetPasswordForEmail:function(){return P({error:null})},updateUser:function(){return P({error:null})},
      signOut:function(){sess=null;return P({error:null})},onAuthStateChange:function(cb){cbs.push(cb);return {data:{subscription:{unsubscribe:function(){}}}}},
      getSession:function(){return P({data:{session:sess}})}},
    rpc:function(fn,a){window.__calls.push(['rpc',fn,JSON.stringify(a)]);
      if(fn==='request_change')return P({data:'ok',error:null});
      var r=rows().filter(function(b){return b.reference===a.p_reference&&b.passengers.some(function(x){return x.last.toLowerCase()===a.p_last_name.toLowerCase()})});
      return P({data:r.map(function(b){return {reference:b.reference,status:b.status,trip:b.trip,total_eur:b.total_eur}}),error:null})},
    from:function(t){var F=[];var chain={select:function(){return chain},eq:function(k,v){F.push([k,v]);return chain},order:function(){return chain},then:function(res,rej){return P({data:t==='popular_routes'&&window.__pop?window.__pop:[],error:null}).then(res,rej)},limit:function(){var d=t==='booking_requests'&&window.__bkRows?window.__bkRows.filter(function(r){return F.every(function(x){return r[x[0]]===x[1]})}):[];return P({data:d})},
        maybeSingle:function(){return P({data:t==='site_settings'&&window.__rl?{value:window.__rl}:{}})},update:function(){return {eq:function(){return P({error:null})}}},
        insert:function(o){window.__calls.push(['insert',t,JSON.stringify(o)]);if(t==='newsletter_signups'&&window.__dupe)return P({error:{code:'23505'}});return P({error:null})}};return chain}};
}};
