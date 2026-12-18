/* Live digital adaptation of the six original double-page compositions. */
let renderSerial=0;
const positions=(x,y,w,h,r=0)=>`left:${x/9}%;top:${y/6}%;width:${w/9}%;height:${h/6}%;--r:${r}deg`;
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function tag(active,x,y,w,h,content,{r=0,kind='',part='',note='',label=''}={}){
 const interactive=active&&!!note;
 const type=interactive?'button':'span';
 return `<${type} class="art-tag ${kind}" style="${positions(x,y,w,h,r)}"${interactive?` type="button" data-note="${escapeHtml(note)}" data-part="${escapeHtml(part)}" aria-pressed="false" aria-label="${escapeHtml(label||content.replace(/<[^>]+>/g,' '))}"`:''}>${content}</${type}>`
}
function heading(x,y,w,h,words,kind=''){
 return `<div class="felt-heading ${kind}" style="${positions(x,y,w,h)}">${words.map(word=>`<span${word==='BLOOMS'?' class="accent"':''}>${word}</span>`).join('')}</div>`;
}
function art(id,content){
 return `<svg class="cloth-art" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="${id}cream" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="#d7c5ad"/><stop offset=".22" stop-color="#fcf0df"/><stop offset=".55" stop-color="#f7ecde"/><stop offset="1" stop-color="#dfc9b3"/></linearGradient>
 <linearGradient id="${id}rose" x1="0" y1="0" x2="1" y2=".4"><stop stop-color="#b75777"/><stop offset=".27" stop-color="#e7a0b4"/><stop offset=".58" stop-color="#d285a0"/><stop offset="1" stop-color="#ab5576"/></linearGradient>
 <linearGradient id="${id}pink" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#eda3b9"/><stop offset=".45" stop-color="#d57596"/><stop offset="1" stop-color="#a94e76"/></linearGradient>
 <radialGradient id="${id}dark" cx=".42" cy=".34" r=".66"><stop stop-color="#b54c77"/><stop offset=".7" stop-color="#913c62"/><stop offset="1" stop-color="#71324f"/></radialGradient>
 <linearGradient id="${id}coral" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#ffd1bd"/><stop offset=".47" stop-color="#f6917e"/><stop offset=".8" stop-color="#e26f60"/><stop offset="1" stop-color="#bc5b4e"/></linearGradient>
 <radialGradient id="${id}ovary"><stop stop-color="#ffe1bd"/><stop offset=".7" stop-color="#eeba93"/><stop offset="1" stop-color="#cb8c72"/></radialGradient>
 <linearGradient id="${id}lavender" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#efccda"/><stop offset=".48" stop-color="#d19fbb"/><stop offset="1" stop-color="#a97498"/></linearGradient>
 <linearGradient id="${id}leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e2e8ae"/><stop offset="1" stop-color="#9cb571"/></linearGradient>
 <radialGradient id="${id}flower"><stop stop-color="#f8bfda"/><stop offset=".8" stop-color="#dc92b6"/><stop offset="1" stop-color="#b66b91"/></radialGradient>
 <filter id="${id}fiber" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence baseFrequency=".45" numOctaves="3" seed="5" type="fractalNoise" result="grain"/><feColorMatrix in="grain" type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".14"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="textured"/><feBlend in="SourceGraphic" in2="textured" mode="multiply"/></filter>
 </defs>${content}</svg>`;
}
const thread=(d,part='')=>`<path class="model-thread" data-part="${part}" d="${d}"/>`;
const stitchEnd=(x,y,part)=>`<circle class="thread-end" cx="${x}" cy="${y}" r="3.1" data-part="${part}"/>`;
function leaf(id,x,y,r){
 return `<g transform="translate(${x} ${y}) rotate(${r})" style="filter:drop-shadow(1px 3px 1px #76634755)"><path d="M-22 0Q-29-9-18-13L-5-8-6-21Q-1-27 5-20L10-9 22-17Q30-15 29-7L18 14Q7 24-10 18Z" fill="url(#${id}leaf)" stroke="#b2c987" stroke-width="3"/><path d="M-15 0L-3 6 4-10 12 4 22-9 13 14-5 16Z" fill="#58896a" stroke="#709b70" stroke-width="1"/></g>`
}
function petal(active,x,y,w,h,r,word,note){
 const type=active?'button':'span';
 return `<${type} class="flower-petal texture" style="${positions(x,y,w,h,r)}" ${active?`type="button" data-note="${escapeHtml(note)}" aria-pressed="false" aria-label="${escapeHtml(word.replaceAll("<br>"," "))}"`:''}><span>${word}</span></${type}>`;
}
function spreadOne(active,id){
 const affirm=[
 ["Everyone grows in their own way",42,70,290,40,-2],
 ["Puberty is a natural part of life.",151,169,276,43,1],
 ["Every body changes at its own pace",45,269,315,45,-1],
 ["It is okay to have questions and feelings",136,370,290,45,-1],
 ["You are not alone on this journey",60,485,286,44,-3],
 ];
 const petals=[
 [624,164,105,119,-9,'Growing<br>breasts','Breast development can be part of puberty.'],
 [717,222,131,96,33,'Body<br>changes','Bodies change in different ways and at different times.'],
 [718,345,132,96,-27,'Mood &<br>feelings','Having questions and different feelings is okay.'],
 [623,383,105,118,8,'First<br>period','A first period is one of the changes that can happen during puberty.'],
 [509,345,132,96,-31,'Body<br>hair','Growing body hair is another common change.'],
 [509,222,132,96,34,'Skin<br>changes','Skin can change during puberty.']
 ];
 return art(id,[leaf(id,393,108,-7),leaf(id,79,221,7),leaf(id,395,325,-10),leaf(id,61,423,7),leaf(id,405,543,-13)].join(''))
 +heading(482,28,400,85,['Everyone','BLOOMS','differently'],'light')
 +affirm.map(([word,x,y,w,h,r])=>tag(false,x,y,w,h,word,{kind:'long',r})).join('')
 +petals.map(p=>petal(active,...p)).join('')
 +`<div class="flower-center texture" style="${positions(632,296,91,87)}" aria-hidden="true"></div>`;
}
function spreadTwo(active,id){
 const g=(name)=>`url(#${id}${name})`;
 const shape=`
 <g class="flap-card" data-part="flap"><g transform="translate(138 27) rotate(6 90 80)" style="filter:drop-shadow(2px 4px 2px #7e593c4d)">
 <rect x="0" y="0" width="175" height="189" rx="19" fill="#e9ca79" stroke="#caac65" stroke-width="2"/>
 <path d="M144 24l15 11-16 9" fill="none" stroke="#bf7992" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M113 50Q72 89 112 144Q153 87 113 50Z" fill="#e0a5ba" stroke="#bf7794" stroke-width="3"/>
 <path d="M113 59Q89 94 112 132Q135 94 113 59Z" fill="#d17d9c" stroke="#b86286" stroke-width="2"/>
 <path d="M113 75v31" stroke="#f3c7d7" stroke-width="3" stroke-dasharray="3 3"/>
 </g></g>
 <g filter="url(#${id}fiber)">
 <!-- Soft outer labia: two individually sewn padded ivory pieces. -->
 <path class="model-piece" data-part="outer" d="M664 103C605 91 557 125 537 181C503 274 527 416 589 490C614 522 645 538 679 502C633 479 615 433 607 380C584 287 617 174 664 103Z" fill="${g('cream')}" stroke="#c8b29d" stroke-width="2"/>
 <path class="model-piece" data-part="outer" d="M686 102C748 91 791 131 813 190C847 298 803 435 737 500C714 524 687 543 669 503C720 471 741 416 749 372C773 274 730 162 686 102Z" fill="${g('cream')}" stroke="#c8b29d" stroke-width="2"/>
 <path d="M637 128C582 159 559 218 560 289C561 397 607 471 646 495M719 129C778 176 799 245 786 327C778 409 741 478 706 499" stroke="#b7a293" stroke-width="1.8" stroke-dasharray="5 5" fill="none" opacity=".7"/>
 <!-- Interior felt and separate pink labia. -->
 <path d="M676 119C631 138 603 196 607 267C606 344 630 448 677 491C725 447 749 346 747 268C750 195 722 139 676 119Z" fill="${g('dark')}" stroke="#a35273" stroke-width="3"/>
 <path class="model-piece" data-part="inner" d="M671 143C646 152 636 185 628 208C616 237 607 250 620 268C631 284 617 319 628 350C639 382 651 435 676 472C659 419 650 377 655 340C657 314 647 298 658 279C668 258 652 244 662 215C674 188 680 162 671 143Z" fill="${g('rose')}" stroke="#ba6a86" stroke-width="1.5"/>
 <path class="model-piece" data-part="inner" d="M683 144C705 156 716 184 724 212C737 242 747 251 735 275C725 295 739 324 725 357C714 389 702 435 677 473C694 419 706 375 701 340C699 316 709 299 696 279C686 260 701 243 691 213C678 184 675 161 683 144Z" fill="${g('rose')}" stroke="#ba6b87" stroke-width="1.5"/>
 <path d="M648 173Q633 219 639 247T641 307T652 376T672 439 M704 174Q720 223 713 250T712 308T699 378T681 439" stroke="#f5bdd0" stroke-width="1.6" stroke-dasharray="4 4" fill="none" opacity=".7"/>
 <path d="M676 201C659 221 654 272 655 305C655 341 657 370 676 405C695 370 699 341 698 305C698 272 694 221 676 201Z" fill="${g('pink')}" opacity=".9"/>
 <ellipse class="model-piece" data-part="urethra" cx="677" cy="278" rx="9" ry="12" fill="#91405f" stroke="#e2a0b5" stroke-width="3"/>
 <ellipse class="model-piece" data-part="vagina" cx="677" cy="369" rx="20" ry="36" fill="${g('dark')}" stroke="#cf7897" stroke-width="5"/>
 <path d="M667 347Q671 331 681 345" stroke="#da94a9" stroke-width="3" opacity=".8" fill="none"/>
 <!-- The round clitoris and sewn hood sit above the inner labia. -->
 <ellipse class="model-piece" data-part="clitoris" cx="677" cy="149" rx="25" ry="23" fill="${g('dark')}" stroke="#b65c83" stroke-width="2"/>
 <path class="model-piece" data-part="hood" d="M631 115Q635 77 658 61Q680 47 702 61Q724 79 726 115L718 139Q676 150 637 137Z" fill="${g('rose')}" stroke="#b76883" stroke-width="2"/>
 <path d="M641 122Q679 133 717 122M651 74Q679 62 703 74" fill="none" stroke="#a7607a" stroke-width="2" stroke-dasharray="4 4"/>
 </g>
 ${thread("M297 273C393 273 449 230 517 251S616 269 677 278","urethra")}${stitchEnd(677,278,"urethra")}
 ${thread("M297 376C389 388 469 364 524 334S590 329 641 330","inner")}${stitchEnd(641,330,"inner")}
 ${thread("M290 473C397 474 479 426 520 405S548 409 567 402","outer")}${stitchEnd(567,402,"outer")}
 ${thread("M795 84Q747 95 723 118Q701 143 677 149","clitoris")}${stitchEnd(677,149,"clitoris")}
 ${thread("M813 535Q751 532 720 472Q690 415 677 369","vagina")}${stitchEnd(677,369,"vagina")}
 `;
 const labels=[
 [53,248,241,49,'Urethra','urethra','Urethral opening — the opening where urine leaves the body.',-1],
 [35,351,260,53,'Inner labia','inner','Inner labia — the folds of skin inside the outer labia.',-3],
 [38,448,255,54,'Outer labia','outer','Outer labia — the outer folds of the vulva.',1],
 [741,50,133,47,'Clitoris','clitoris','Clitoris — the visible glans is beneath the clitoral hood.',8],
 [725,520,155,47,'Vaginal opening','vagina','Vaginal opening — the entrance to the vaginal canal.',-7]
 ];
 return art(id,shape)+(active?'<button type="button" class="vulva-title texture" data-part="flap" data-note="The small yellow diagram slides out from behind the felt title." aria-label="Open the anatomy diagram flap" aria-pressed="false"><span>MEET</span><span>YOUR</span><span>VULVA</span></button>':'<div class="vulva-title texture"><span>MEET</span><span>YOUR</span><span>VULVA</span></div>')
 +labels.map(([x,y,w,h,label,part,note,r])=>tag(active,x,y,w,h,label,{kind:'yellow',r,part,note})).join('');
}
function spreadThree(active,id){
 const g=name=>`url(#${id}${name})`;
 const labels=[
 [522,48,205,74,'Fallopian tube','Carries the egg','tube','Fallopian tubes carry an egg toward the uterus.',-7],
 [674,145,194,75,'Ovaries','Make eggs and hormones','ovary','The ovaries contain eggs and release hormones.',8],
 [527,240,238,74,'Uterus','Where a baby can grow','uterus','The uterus is a hollow muscular organ.',6],
 [515,348,221,70,'Cervix','Connects uterus and vagina','cervix','The cervix is the narrow lower part of the uterus.',-4],
 [673,426,196,69,'Vagina','A canal leading outward','vagina','The vaginal canal connects the cervix and the outside of the body.',6],
 [529,510,231,66,'Vulva','External anatomy','vulva','The vulva is the external genital anatomy.',-8],
 ];
 const shape=`
 <g filter="url(#${id}fiber)">
 <!-- Tube forms: each is a softly rolled coral tube with a padded end. -->
 <path class="model-piece" data-part="tube" d="M236 288C207 269 177 247 150 251C113 254 97 299 118 326Q135 348 161 326M275 288C306 268 335 244 363 249C402 252 416 295 395 323Q378 347 351 325" fill="none" stroke="#c96b5a" stroke-width="19" stroke-linecap="round"/>
 <path class="model-piece" data-part="tube" d="M236 285C207 265 177 243 149 247C111 250 96 296 117 323Q134 344 161 323M275 285C306 264 336 240 363 245C402 248 416 291 394 320Q378 343 351 322" fill="none" stroke="#f99f89" stroke-width="13" stroke-linecap="round"/>
 <path d="M154 255Q119 261 119 298M359 253Q395 260 394 297" stroke="#ffd7bb" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <ellipse class="model-piece" data-part="ovary" cx="153" cy="316" rx="27" ry="17" transform="rotate(-23 153 316)" fill="${g('ovary')}" stroke="#cf9076" stroke-width="2"/>
 <ellipse class="model-piece" data-part="ovary" cx="361" cy="315" rx="27" ry="17" transform="rotate(22 361 315)" fill="${g('ovary')}" stroke="#cf9076" stroke-width="2"/>
 <path class="model-piece" data-part="uterus" d="M179 273C194 248 231 244 255 254C279 244 315 248 332 273C350 303 321 339 289 374C274 391 269 400 268 420L243 420C241 398 236 390 221 374C190 340 161 302 179 273Z" fill="${g('coral')}" stroke="#cf7463" stroke-width="2.4"/>
 <path class="model-piece" data-part="uterus" d="M206 281Q255 265 305 281Q297 318 269 352L255 381 241 352Q213 320 206 281Z" fill="#c46164" stroke="#f3b3a0" stroke-width="7" opacity=".9"/>
 <path d="M185 283C188 310 221 354 239 377M325 283C321 312 289 354 272 377" stroke="#fbd1b6" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/>
 <path class="model-piece" data-part="cervix" d="M238 401Q255 393 273 401V437Q255 446 238 437Z" fill="${g('coral')}" stroke="#ca7566" stroke-width="2"/>
 <path class="model-piece" data-part="vagina" d="M239 437Q255 444 272 437L278 493Q255 504 232 493Z" fill="${g('rose')}" stroke="#a96076" stroke-width="2"/>
 <path class="model-piece" data-part="vulva" d="M234 490Q255 480 276 490L282 507Q256 518 228 508Z" fill="${g('pink')}" stroke="#a65a72" stroke-width="2"/>
 <path d="M255 169Q251 205 257 252" stroke="#b95352" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M255 169Q251 205 257 252" stroke="#f29883" stroke-width="1.6" stroke-dasharray="2 4" fill="none"/>
 </g>
 ${thread('M522 87C469 102 460 205 359 257S295 258 221 274','tube')}${stitchEnd(221,274,'tube')}
 ${thread('M674 184Q603 184 547 254T361 315','ovary')}${stitchEnd(361,315,'ovary')}
 ${thread('M529 274Q440 306 350 332L282 336','uterus')}${stitchEnd(282,336,'uterus')}
 ${thread('M515 384C437 379 403 420 255 420','cervix')}${stitchEnd(255,420,'cervix')}
 ${thread('M673 461C548 485 405 458 255 457','vagina')}${stitchEnd(255,457,'vagina')}
 ${thread('M528 542Q409 527 255 501','vulva')}${stitchEnd(255,501,'vulva')}
 `;
 return art(id,shape)+heading(35,39,390,138,['Understand','Your Body'])
 +labels.map(([x,y,w,h,partText,sub,part,note,r])=>tag(active,x,y,w,h,`<b>${partText}</b><small>${sub}</small>`,{kind:'oval',r,part,note,label:partText})).join('');
}
function spreadFour(active,id){
 const g=name=>`url(#${id}${name})`;
 const phases=[
 [150,124,151,75,'Menstruation','(Period)','menstruation','Menstruation — the period phase, when the uterine lining is shed.',-3],
 [289,233,145,94,'Follicular phase','Preparing an egg','follicular','Follicular phase — an egg matures.',4],
 [164,378,136,61,'Ovulation','','ovulation','Ovulation — an egg is released.',-4],
 [25,246,150,85,'Luteal phase','Preparing for next period','luteal','Luteal phase — the body prepares for a possible pregnancy.',-5],
 ];
 const shape=`
 <g class="cycle-arrows" stroke="#8d6b57" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".92">
 <path d="M310 163Q350 179 369 204M347 199L371 204L366 180" class="model-thread" data-part="follicular"/>
 <path d="M352 341Q336 377 307 394M324 396L305 397L310 375" class="model-thread" data-part="ovulation"/>
 <path d="M146 397Q106 376 84 343M86 361L82 341L103 348" class="model-thread" data-part="luteal"/>
 <path d="M86 227Q108 189 145 170M124 169L147 168L142 191" class="model-thread" data-part="menstruation"/>
 </g>
 <g transform="translate(510 111)" filter="url(#${id}fiber)">
 <rect width="342" height="306" rx="5" fill="#f4e7cc" stroke="#bdab90" stroke-width="2" style="filter:drop-shadow(3px 4px 2px #6b533b44)"/>
 <!-- Side-view layered felt cutout from the original menstrual-products page. -->
 <path d="M151 24C193 6 269 23 294 59C315 91 319 126 301 155C274 198 250 217 231 286L203 286C215 229 227 201 250 167C260 149 263 140 247 128C213 102 148 110 114 87C86 68 98 36 151 24Z" fill="${g('lavender')}" stroke="#a57993" stroke-width="2"/>
 <path d="M45 136C74 111 135 124 167 144C193 161 163 189 142 207L126 264 114 265 120 212C87 207 73 186 58 169Q37 151 45 136Z" fill="#deb1c5" stroke="#b185a0" stroke-width="2"/>
 <path d="M124 210L120 264" fill="none" stroke="#8f6687" stroke-width="3.3" stroke-linecap="round"/>
 <path d="M249 166Q272 172 284 183" fill="none" stroke="#a87796" stroke-width="2.7" stroke-dasharray="4 3" opacity=".75"/>
 <path class="tampon-target" d="M253 204Q236 233 223 267" fill="none" stroke="#fff7db" stroke-width="21" stroke-linecap="round" stroke-dasharray="3 6"/>
 <path d="M200 286Q217 224 246 180Q255 166 263 151" fill="none" stroke="#f4d6e3" stroke-width="5" stroke-dasharray="5 4"/>
 <path d="M0 282Q58 234 109 265Q148 297 200 286L342 306H0Z" fill="#cb8b86" opacity=".7"/>
 </g>
 `;
 return art(id,shape)+heading(20,28,428,77,['Menstrual','Cycle'])
 +heading(476,31,411,72,['How Period','Products Work'])
 +phases.map(([x,y,w,h,label,sub,part,note,r])=>tag(active,x,y,w,h,`<b>${label}</b>${sub?`<small>${sub}</small>`:''}`,{kind:'oval cycle',part,note,r,label})).join('')
 +tag(false,31,460,175,39,'You may notice…',{kind:'oval long',r:-3})
 +tag(false,58,512,333,64,'Cramps · Mood changes · Bloating<br>Tiredness · Acne · Back pain',{kind:'long',r:1})
 +`<span class="diag-label" style="${positions(706,137,116,28,25)}">uterus</span><span class="diag-label" style="${positions(542,220,120,25,-3)}">urinary bladder</span><span class="diag-label" style="${positions(765,309,104,28,-56)}">vaginal canal</span><span class="diag-label" style="${positions(580,342,94,26,-15)}">urethra</span>`
 +`<div class="tampon-pocket texture"></div>${active?'<button type="button" class="tampon-token" aria-label="Place the fabric tampon in the vaginal canal" aria-pressed="false" data-part="tampon" data-note="Place the fabric tampon in the vaginal canal."></button>':'<span class="tampon-token"></span>'}`
 +tag(false,490,559,82,31,'Tampon',{kind:'oval long',r:3})
 +tag(false,684,433,182,36,'Common period products',{kind:'oval long',r:-2})
 +tag(false,683,485,185,92,'Pad · Tampon<br>Menstrual cup<br>Menstrual disc',{kind:'oval long',r:4});
}
function yarnFlower(id,x,y,scale,r){
 return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${scale})" style="filter:drop-shadow(1.5px 3px 2px #8b4d6d55)">${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-14" rx="12" ry="19" transform="rotate(${a})" fill="url(#${id}flower)" stroke="#d18cae" stroke-width="1"/><path d="M-5-30Q-8-22-4-13M3-29Q8-21 5-13" transform="rotate(${a})" fill="none" stroke="#f3c0d9" stroke-width="1.7" stroke-linecap="round"/>`).join('')}<circle r="11" fill="#e9a0bd"/><path d="M-5-2Q3-8 6 0Q1 7-5-2Z" fill="none" stroke="#b8739a" stroke-width="2"/></g>`
}
function spreadSix(active,id){
 const d='M58 71C104 36 142 102 206 74S301 26 350 72S405 109 459 70S544 38 595 74S673 107 732 74S831 39 854 80C880 126 805 171 836 213S879 299 841 335S808 401 842 446S869 518 830 559C784 587 748 514 686 541S582 577 536 541S475 511 425 548S336 578 282 543S210 513 165 546S73 583 47 545C11 503 80 456 45 412S8 327 45 289S78 213 45 175S15 100 58 71Z';
 const notes=[
 [99,115,305,53,'Keep a pad or liner in your backpack.',-4],
 [131,224,276,56,'Wash your hands before and after changing products.',2],
 [76,334,303,51,'Change pads, tampons or liners regularly.',-3],
 [145,452,278,58,'Ask a trusted adult if you feel confused or scared.',4],
 [494,116,279,53,'Track your period dates on a calendar or app.',3],
 [556,224,266,57,'Use a heating pad or warm towel for cramps.',-2],
 [487,335,313,66,'Talk to a doctor if bleeding is very heavy or pain stops your daily activities.',4],
 [544,455,270,58,'Bring an extra pair of underwear just in case.',-3]
 ];
 return art(id,`<g><path d="${d}" fill="none" stroke="#8b6652" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(1px 3px 1px #74513844)"/><path d="${d}" stroke="#634b3d" stroke-width="2.2" stroke-dasharray="2 4" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#b08c70" stroke-width="2" stroke-dasharray="4 6" fill="none" transform="translate(-1,-2)"/></g>`+[yarnFlower(id,352,69,1.05,-13),yarnFlower(id,833,187,.99,4),yarnFlower(id,44,287,1.1,-9),yarnFlower(id,132,547,1.02,12),yarnFlower(id,664,544,1.15,-17)].join(''))
 +notes.map(([x,y,w,h,note,r])=>tag(active,x,y,w,h,note,{kind:'tip',note,r})).join('');
}
function renderDigitalSpread(n,active=false){
 const id='model'+(++renderSerial)+'-';
 const content=({1:spreadOne,2:spreadTwo,3:spreadThree,4:spreadFour,6:spreadSix}[n])?.(active,id)||'';
 return `<div class="cloth-spread" data-spread="${n}">${content}</div>`;
}
