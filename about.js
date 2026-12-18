(() => {
  const video = document.getElementById('woodshop-video');
  const toggle = document.getElementById('video-toggle');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncVideo() {
    toggle.innerHTML = video.paused ? 'Play <span aria-hidden="true">▶</span>' : 'Pause <span aria-hidden="true">Ⅱ</span>';
    toggle.setAttribute('aria-label', video.paused ? 'Play woodshop video' : 'Pause woodshop video');
  }
  video.addEventListener('play', syncVideo);
  video.addEventListener('pause', syncVideo);
  toggle.addEventListener('click', () => video.paused ? video.play().catch(syncVideo) : video.pause());
  if (!motion.matches) video.play().catch(syncVideo);
  motion.addEventListener('change', () => { if (motion.matches) video.pause(); });

  const board = document.getElementById('curiosity-puzzle');
  const reset = document.getElementById('puzzle-reset');
  const status = document.getElementById('puzzle-status');
  const NS = 'http://www.w3.org/2000/svg';
  const W = 114, H = 92, PAD = 25;
  const labels = [
    ['Tangible','Interaction'], ['Smart','Textiles'], ['Soft','Interfaces'],
    ['Craft &','Computation'], ['Material','Exploration'], ['Human','Connection'],
    ['Play &','Curiosity'], ['Everyday','Objects'], ['Making Things','Move']
  ];
  const colors = ['#C4F65C','#D7FA8C','#B5ED4F','#CFF77C','#C4F65C','#E0FBA3','#B8EF58','#DAFA95','#C6F66C'];
  // Internal shared edges alternate between convex and concave. Exterior edges stay flat.
  const horizontal = [[1,-1],[-1,1],[1,-1]];
  const vertical = [[-1,1,-1],[1,-1,1]];
  function edge(x,y,dx,dy,sign) {
    const len = Math.hypot(dx,dy), tx = dx/len, ty = dy/len;
    const nx = ty*sign, ny = -tx*sign, a = len/2;
    const point = (p,q=0) => (x+tx*p+nx*q).toFixed(2)+' '+(y+ty*p+ny*q).toFixed(2);
    if (!sign) return 'L '+point(len);
    // Symmetric neck and lobe: reversing travel and sign yields exact same seam.
    return 'L '+point(a-10)+' C '+point(a-6,0)+' '+point(a-5,5)+' '+point(a-9,9)
      +' C '+point(a-21,24)+' '+point(a+21,24)+' '+point(a+9,9)
      +' C '+point(a+5,5)+' '+point(a+6,0)+' '+point(a+10)+' L '+point(len);
  }
  function outline(r,c) {
    return 'M 0 0 '+edge(0,0,W,0,r?-vertical[r-1][c]:0)
      +' '+edge(W,0,0,H,c<2?horizontal[r][c]:0)
      +' '+edge(W,H,-W,0,r<2?vertical[r][c]:0)
      +' '+edge(0,H,0,-H,c?-horizontal[r][c-1]:0)+' Z';
  }
  let pieces=[], boardW=1080, boardH=490, drag=null, layoutMode;
  function svg(tag,attrs={}) {
    const e=document.createElementNS(NS,tag);
    Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));
    return e;
  }
  function setPiece(p) { p.el.setAttribute('transform', 'translate('+p.x+' '+p.y+')'); }
  function group(p) { return pieces.filter(q=>q.group===p.group); }
  function bounds(members,dx=0,dy=0) {
    return {left:Math.min(...members.map(p=>p.x+dx)),top:Math.min(...members.map(p=>p.y+dy)),
      right:Math.max(...members.map(p=>p.x+dx+W)),bottom:Math.max(...members.map(p=>p.y+dy+H))};
  }
  function move(members,dx,dy,clamp=true) {
    if (clamp) {
      const b=bounds(members);
      dx=Math.max(PAD-b.left,Math.min(boardW-PAD-b.right,dx));
      dy=Math.max(PAD-b.top,Math.min(boardH-PAD-b.bottom,dy));
    }
    members.forEach(p=>{p.x+=dx;p.y+=dy;setPiece(p);});
  }
  function snap(p) {
    // Match only the original complementary neighbor. A connected group is moved as a unit.
    let changed=false;
    for (;;) {
      const members=group(p);
      let best=null;
      for (const a of members) for (const b of pieces) {
        if (a.group===b.group || Math.abs(a.r-b.r)+Math.abs(a.c-b.c)!==1) continue;
        const dx=b.x+(a.c-b.c)*W-a.x, dy=b.y+(a.r-b.r)*H-a.y;
        const d=Math.hypot(dx,dy);
        if (d>32 || (best && d>=best.d)) continue;
        const moved=bounds(members,dx,dy);
        const other=bounds(group(b));
        // If the joined shape fits, allow the snap even near a boundary.
        // After joining, translate the whole group back inside the board.
        const unionWidth=Math.max(moved.right,other.right)-Math.min(moved.left,other.left);
        const unionHeight=Math.max(moved.bottom,other.bottom)-Math.min(moved.top,other.top);
        if (unionWidth>boardW-2*PAD || unionHeight>boardH-2*PAD) continue;
        best={b,dx,dy,d};
      }
      if(!best) break;
      move(members,best.dx,best.dy,false);
      const otherGroup=best.b.group;
      pieces.filter(q=>q.group===otherGroup).forEach(q=>q.group=p.group);
      move(group(p),0,0);
      group(p).forEach(q=>q.el.classList.remove('loose'));
      changed=true;
    }
    if (changed) status.textContent=group(p).length===pieces.length ? 'All nine interests fit together!' : group(p).length+' pieces connected.';
  }
  function coords(e) {
    const point=board.createSVGPoint();
    point.x=e.clientX;point.y=e.clientY;
    return point.matrixTransform(board.getScreenCTM().inverse());
  }
  function front(members) { members.forEach(q=>board.appendChild(q.el)); }
  function start(e,p) {
    if (drag || (e.pointerType==='mouse' && e.button!==0)) return;
    e.preventDefault();
    const members=group(p); front(members);
    members.forEach(q=>{q.el.classList.remove('loose');q.el.classList.add('dragging');});
    p.el.focus({preventScroll:true});
    board.setPointerCapture(e.pointerId);
    drag={pointer:e.pointerId,p,point:coords(e),members};
  }
  board.addEventListener('pointermove',e=>{
    if (!drag || e.pointerId!==drag.pointer) return;
    const at=coords(e);
    move(drag.members,at.x-drag.point.x,at.y-drag.point.y);
    drag.point=at;
  });
  function end(e,cancel=false) {
    if (!drag || e.pointerId!==drag.pointer) return;
    const {p,members}=drag;drag=null;
    members.forEach(q=>q.el.classList.remove('dragging'));
    if(!cancel) snap(p);
    if(group(p).length===1) p.el.classList.add('loose');
    if(board.hasPointerCapture(e.pointerId))board.releasePointerCapture(e.pointerId);
  }
  board.addEventListener('pointerup',e=>end(e));
  board.addEventListener('pointercancel',e=>end(e,true));
  board.addEventListener('lostpointercapture',e=>end(e,true));
  function keyboard(e,p) {
    const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if(delta) {
      e.preventDefault();
      const members=group(p); front(members);
      members.forEach(q=>q.el.classList.remove('loose'));
      move(members,delta[0]*(e.shiftKey?20:5),delta[1]*(e.shiftKey?20:5));
      p.el.focus({preventScroll:true});
    } else if (e.key==='Enter' || e.key===' ') { e.preventDefault();snap(p); }
  }
  function init() {
    drag=null;board.replaceChildren();pieces=[];
    const mobile=board.clientWidth<700;
    layoutMode=mobile;
    boardW=mobile?420:1080;boardH=mobile?620:490;
    board.setAttribute('viewBox','0 0 '+boardW+' '+boardH);
    const positions=mobile
      ? [[29,32],[153,59],[280,27],[31,192],[155,165],[281,192],[29,349],[154,371],[280,338]]
      : [[49,49],[251,32],[461,57],[678,38],[889,55],[119,233],[362,211],[608,245],[858,218]];
    const tilts=[-7,5,-4,8,-5,6,-8,5,-6];
    // Scatter in a non-solved order without obscuring any label.
    const order=[4,0,7,2,6,3,8,1,5];
    labels.forEach((lines,i)=>{
      const r=Math.floor(i/3),c=i%3;
      const [x,y]=positions[order[i]];
      const el=svg('g',{class:'puzzle-piece loose',tabindex:'0',role:'button','aria-label':lines.join(' ')+' puzzle piece'});
      const shape=svg('g',{class:'piece-shape'});
      shape.style.setProperty('--tilt',tilts[i]+'deg');
      shape.style.setProperty('--speed',(3.4+i*.23)+'s');
      shape.style.setProperty('--delay',(-i*.47)+'s');
      shape.appendChild(svg('path',{d:outline(r,c),fill:colors[i]}));
      const text=svg('text',{'text-anchor':'middle',x:W/2,y:H/2-3});
      lines.forEach((line,j)=>{const t=svg('tspan',{x:W/2,dy:j?'15':'0'});t.textContent=line;text.appendChild(t);});
      shape.appendChild(text);el.appendChild(shape);board.appendChild(el);
      const p={i,r,c,x,y,group:i,el};pieces.push(p);setPiece(p);
      el.addEventListener('pointerdown',e=>start(e,p));
      el.addEventListener('keydown',e=>keyboard(e,p));
    });
    status.textContent='';
  }
  board.removeAttribute('hidden');reset.hidden=false;
  document.getElementById('puzzle-fallback').hidden=true;
  init();
  reset.addEventListener('click',init);
  new ResizeObserver(()=>{if((board.clientWidth<700)!==layoutMode) init();}).observe(board);
})();
