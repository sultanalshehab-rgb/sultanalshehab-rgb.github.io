/* Light, cookieless visit counter (no personal data). Counts per page:
   views (every load) and visitors (once per device). Private: shown only to the site owner. */
(function(){
  var API="https://abacus.jasoncameron.dev/hit/sultanalshehab-site/";
  if(!/github\.io$|^sultanalshehab/.test(location.hostname))return;
  function ls(k){try{if(localStorage.getItem(k))return false;localStorage.setItem(k,"1");return true}catch(e){return false}}
  function hit(k){try{fetch(API+k,{mode:"cors",keepalive:true}).catch(function(){})}catch(e){}}
  try{if(localStorage.getItem("sa-optout"))return}catch(e){}
  var p=(document.documentElement.dataset.page)||"home";
  hit("views-"+p);
  if(ls("sa-v-"+p))hit("visitors-"+p);
  if(ls("sa-v-site"))hit("visitors-site");
  window.SA_open=function(id){if(ls("sa-o-"+id))hit("open-"+id)};
  (window.SA_q||[]).forEach(window.SA_open);
})();
