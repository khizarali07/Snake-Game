const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const cols = 24, rows = 18, cell = 20;
const scoreNode = document.querySelector('#score'), bestNode = document.querySelector('#best-score');
const speedNode = document.querySelector('#speed'), statusNode = document.querySelector('#status');
const overlay = document.querySelector('#overlay'), overlayTitle = overlay.querySelector('h2'), overlayCopy = overlay.querySelector('p'), startButton = document.querySelector('#start-button');
let snake, food, direction, queuedDirection, score, speed, timer, state = 'ready';
let best = Number(localStorage.getItem('snake-best') || 0); bestNode.textContent = String(best).padStart(2,'0');
function reset() { clearInterval(timer); snake = [{x:7,y:9},{x:6,y:9},{x:5,y:9}]; direction = {x:1,y:0}; queuedDirection = direction; score = 0; speed = 1; scoreNode.textContent='00'; speedNode.textContent='1×'; placeFood(); draw(); state='ready'; showOverlay('Ready to play?','Use arrow keys or WASD to move','Start game'); statusNode.textContent='READY'; }
function placeFood(){ do{food={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)}}while(snake.some(s=>s.x===food.x&&s.y===food.y)); }
function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#09140f';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#14251b';ctx.lineWidth=.5;for(let x=0;x<=cols;x++){ctx.beginPath();ctx.moveTo(x*cell,0);ctx.lineTo(x*cell,canvas.height);ctx.stroke()}for(let y=0;y<=rows;y++){ctx.beginPath();ctx.moveTo(0,y*cell);ctx.lineTo(canvas.width,y*cell);ctx.stroke()}ctx.fillStyle='#ff647c';ctx.shadowColor='#ff647c';ctx.shadowBlur=13;roundedRect(food.x*cell+4,food.y*cell+4,cell-8,cell-8,5);ctx.shadowBlur=0;snake.forEach((part,index)=>{ctx.fillStyle=index===0?'#b6ff8e':'#69db83';ctx.shadowColor=index===0?'#a3f77b':'transparent';ctx.shadowBlur=index===0?10:0;roundedRect(part.x*cell+2,part.y*cell+2,cell-4,cell-4,5)});ctx.shadowBlur=0;}
function showOverlay(title,copy,button){overlayTitle.textContent=title;overlayCopy.textContent=copy;startButton.innerHTML=`${button} <span>→</span>`;overlay.hidden=false;}
function start(){if(state==='over')reset();state='playing';overlay.hidden=true;statusNode.textContent='PLAYING';tickLoop();}
function tickLoop(){clearInterval(timer);timer=setInterval(tick,Math.max(65,145-(speed-1)*9));}
function tick(){direction=queuedDirection;const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||snake.some((p,i)=>i<snake.length-1&&p.x===head.x&&p.y===head.y)){endGame();return}snake.unshift(head);if(head.x===food.x&&head.y===food.y){score++;scoreNode.textContent=String(score).padStart(2,'0');if(score>best){best=score;bestNode.textContent=String(best).padStart(2,'0');localStorage.setItem('snake-best',String(best))}if(score%5===0){speed++;speedNode.textContent=`${speed}×`;tickLoop()}placeFood()}else snake.pop();draw();}
function endGame(){clearInterval(timer);state='over';statusNode.textContent='GAME OVER';showOverlay('Game over','Nice run. Ready for another?','Play again');}
function turn(x,y){if(state==='ready')start();if(state!=='playing')return;if(x!==-direction.x||y!==-direction.y)queuedDirection={x,y};}
document.addEventListener('keydown',event=>{const k=event.key.toLowerCase();const dirs={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};if(dirs[k]){event.preventDefault();turn(...dirs[k])}else if(k===' '){event.preventDefault();if(state==='playing'){clearInterval(timer);state='paused';statusNode.textContent='PAUSED';showOverlay('Paused','Take your time.','Resume')}else if(state==='paused')start()}else if(k==='r')reset()});
startButton.addEventListener('click',start);document.querySelector('#pause-button').addEventListener('click',()=>{if(state==='playing'){clearInterval(timer);state='paused';statusNode.textContent='PAUSED';showOverlay('Paused','Take your time.','Resume')}else if(state==='paused')start()});document.querySelector('#restart-button').addEventListener('click',reset);
document.querySelectorAll('[data-dir]').forEach(button=>button.addEventListener('click',()=>{const map={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};turn(...map[button.dataset.dir])}));
reset();
