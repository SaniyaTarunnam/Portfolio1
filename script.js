(function(){
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* scroll reveal */
  var items = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && !calm){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{threshold:.12});
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add("in"); });
  }

  /* count-up numbers */
  var nums = document.querySelectorAll("[data-to]");
  if("IntersectionObserver" in window && !calm){
    var co = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var el = e.target, to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec||0,10), t0 = null;
        function step(t){
          if(!t0) t0 = t;
          var p = Math.min((t-t0)/1200,1);
          el.textContent = (to*p).toFixed(dec);
          if(p<1) requestAnimationFrame(step); else el.textContent = to.toFixed(dec);
        }
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    },{threshold:.6});
    nums.forEach(function(n){ co.observe(n); });
  }

  /* typing line */
  var el = document.getElementById("typing");
  var words = ["Full stack developer","AWS Certified Cloud Practitioner","SAP ABAP backend developer","AI/ML learner"];
  if(el && !calm){
    var w = 0, c = 0, del = false;
    (function tick(){
      var word = words[w];
      el.textContent = word.slice(0,c);
      if(!del && c < word.length){ c++; setTimeout(tick,70); }
      else if(!del){ del = true; setTimeout(tick,1500); }
      else if(c > 0){ c--; setTimeout(tick,35); }
      else { del = false; w = (w+1)%words.length; setTimeout(tick,300); }
    })();
  }
})();
