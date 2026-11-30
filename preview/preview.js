/* Maqueta de Bocado: datos de ejemplo separados de la app oficial (prefijo bocadoprev:) */
(function(){
  var P="bocadoprev:";
  function seed(){
    var keep=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(P)===0)keep.push(k)}
    keep.forEach(function(k){if(k!==P+"lang"&&k!==P+"units")localStorage.removeItem(k)});
    function ds(off){var d=new Date();d.setDate(d.getDate()-off);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
    var start=ds(30);
    localStorage.setItem(P+"profile",JSON.stringify({name:"Demo",sex:"h",age:25,height:170,weight:62,train:"5-6",trainType:"fuerza",daily:"mixed",goalType:"gain",targetWeight:66,startWeight:61,startDate:start,pace:"normal",onboarded:true,glass:250,weights:[{d:start,kg:61},{d:ds(10),kg:62}]}));
    var F={
      huevo:["Huevo frito",196,13.6,0.9,15,"base-huevo-frito",{units:3,uS:"huevo",uP:"huevos",unitG:46}],
      marra:["Marraqueta",280,8.5,57,1.5,"base-marraqueta",{units:1,uS:"marraqueta",uP:"marraquetas",unitG:100}],
      palta:["Palta",160,2,8.5,14.7,"base-palta",null],
      cafe:["Café con leche",38,2,3.8,1.6,"base-cafe-con-leche",null],
      pollo:["Pollo con arroz",160,10,20,4,"base-pollo-con-arroz",{units:1,uS:"plato",uP:"platos",unitG:400}],
      ensal:["Ensalada chilena",40,1,7,1,"base-ensalada-chilena",null],
      platano:["Plátano",89,1.1,22.8,0.3,"base-platano",{units:1,uS:"plátano",uP:"plátanos",unitG:120}],
      yogur:["Yogur protein",70,9.5,6,0.8,"base-yogur-protein",{units:1,uS:"pote",uP:"potes",unitG:155}],
      lentejas:["Lentejas guisadas",120,7,18,2.5,"base-lentejas-guisadas",{units:1,uS:"plato",uP:"platos",unitG:350}],
      completo:["Completo italiano",240,8,22,13,"base-completo-italiano",{units:1,uS:"completo",uP:"completos",unitG:250}]
    };
    function E(id,meal,k,g){var f=F[k],r=g/100,e={id:"d"+id,meal:meal,name:f[0],grams:g,kcal:Math.round(f[1]*r),p:+(f[2]*r).toFixed(1),c:+(f[3]*r).toFixed(1),f:+(f[4]*r).toFixed(1),per100:{kcal:f[1],p:f[2],c:f[3],f:f[4]},key:f[5],src:"referencia"};if(f[6]){e.units=f[6].units;e.uS=f[6].uS;e.uP=f[6].uP;e.unitG=f[6].unitG;e.grams=f[6].units*f[6].unitG;var r2=e.grams/100;e.kcal=Math.round(f[1]*r2);e.p=+(f[2]*r2).toFixed(1);e.c=+(f[3]*r2).toFixed(1);e.f=+(f[4]*r2).toFixed(1)}return e}
    var n=0;
    for(var o=0;o<9;o++){
      if(o===4)continue;
      var es=[E(n++,"desayuno","huevo"),E(n++,"desayuno","marra"),E(n++,"desayuno","cafe",250)];
      if(o>0){es.push(E(n++,"almuerzo",o%2?"pollo":"lentejas"),E(n++,"almuerzo","ensal",150),E(n++,"snack","platano"),E(n++,"snack","yogur"));if(o%3===0)es.push(E(n++,"cena","completo"));else es.push(E(n++,"cena","palta",70))}
      localStorage.setItem(P+"day-"+ds(o),JSON.stringify({entries:es,water:o?7:3,train:o%2===1}));
    }
    var wl={},w=61.2;for(var d=40;d>=1;d--){w+=0.03+(Math.sin(d*1.7)*0.25);if(d%6!==0)wl[ds(d)]=Math.round(w*10)/10}
    localStorage.setItem(P+"wlog",JSON.stringify(wl));
    localStorage.setItem(P+"seeded","1");
  }
  try{if(!localStorage.getItem(P+"seeded"))seed()}catch(e){}
  window.__resetPreview=function(){try{seed()}catch(e){}location.reload()};
})();
