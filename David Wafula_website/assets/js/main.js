
// main JS for site (particles, forms, interactions)
document.addEventListener('DOMContentLoaded', function(){
  // particles
  const canvas = document.getElementById('particles');
  if(canvas){
    const ctx = canvas.getContext('2d');
    function resize(){canvas.width = window.innerWidth; canvas.height = window.innerHeight;}
    window.addEventListener('resize', resize); resize();
    let parts = [];
    for(let i=0;i<80;i++){parts.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+0.5,dx:(Math.random()-0.5)*0.6,dy:(Math.random()-0.5)*0.6})}
    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      parts.forEach(p=>{
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if(p.x<0)p.x=canvas.width; if(p.x>canvas.width)p.x=0;
        if(p.y<0)p.y=canvas.height; if(p.y>canvas.height)p.y=0;
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // small animated bars in wave
  const bars = document.querySelectorAll('.bar');
  bars.forEach((b,i)=>{b.style.animationDelay = (i*0.12)+'s'});

  // Formspree forms: intercept and send via fetch to show custom UX
  const forms = document.querySelectorAll('form[data-fs="true"]');
  forms.forEach(f=>{
    f.addEventListener('submit', function(e){
      e.preventDefault();
      const url = f.action;
      const data = new FormData(f);
      fetch(url, {method:'POST',body:data, headers:{'Accept':'application/json'}})
      .then(r=>{
        if(r.ok){
          // play success sound if present
          const snd = document.getElementById('sfx-success'); if(snd) snd.play().catch(()=>{});
          // show thanks then redirect
          const redirect = f.dataset.redirect || 'thankyou.html';
          window.location.href = redirect;
        } else {
          alert('Submission failed. Try again.');
        }
      }).catch(()=>alert('Network error. Try later.'));
    });
  });

  // lottie players: when visible, play sound
  const lottie = document.querySelector('lottie-player');
  if(lottie){
    lottie.addEventListener('load', ()=>{ /* no-op */ });
  }
});
