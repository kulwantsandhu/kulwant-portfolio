// Shared canvas animations ("Lab" effects).
// Usage: <canvas data-lb-fx="build" aria-hidden="true"></canvas>, then call
// initLabCanvases(). Every canvas on the page is drawn by ONE shared
// requestAnimationFrame loop, and only while it is on screen.
import { gsap } from 'gsap';

/* ==========================================================================
   Types
   ========================================================================== */

interface Point {
	x: number;
	y: number;
}

interface Mouse extends Point {
	in: boolean;
}

// Free-form per-canvas memory for stateful effects (physics, particles).
// Reset whenever the canvas is resized.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FxState = Record<string, any>;

type FxFn = (
	c: CanvasRenderingContext2D,
	w: number,
	h: number,
	t: number,
	m: Point,
	st: FxState,
) => void;

/* ==========================================================================
   Colors + font (read once from global.css variables)
   ========================================================================== */

let L = '';
let W = '';
let G = '';
let K = '';
let CARD = ''; // --color-gray-850
let BLOCK = ''; // --color-gray-750

// Font stack from the Fonts API variable (read at init). The real family
// name has a hash, e.g. "IBM Plex Mono-fe99…", so it can't be typed here.
let FONT = 'monospace';

function readColors() {
	const css = getComputedStyle(document.documentElement);
	const v = (name: string) => css.getPropertyValue(name).trim();
	L = v('--color-lime');
	W = v('--color-white');
	G = v('--color-mid-gray-2');
	K = v('--color-black');
	CARD = v('--color-gray-850');
	BLOCK = v('--color-gray-750');
	FONT = v('--font-plex-mono') || FONT;
}

/* ==========================================================================
   Helpers
   ========================================================================== */

const TAU = Math.PI * 2;
const S = Math.sin;
const C = Math.cos;

function cyc(t: number, d: number) { return (t % d) / d; }
function ez(x: number) { x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function lerp(a: number, b: number, p: number) { return a + (b - a) * p; }
function box(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) { c.beginPath(); c.rect(x, y, w, h); }
function txt(c: CanvasRenderingContext2D, s: string, x: number, y: number, sz: number, col: string, al?: CanvasTextAlign, wt?: number) {
	c.font = (wt || 500) + ' ' + sz + 'px ' + FONT; c.fillStyle = col;
	c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y);
}

/* ==========================================================================
   Effects
   ========================================================================== */

const FX: Record<string, FxFn> = {
	// Hero: a page being built in a browser window (8s loop, stateless)
	build(c, w, h, t) {
		var p=cyc(t,8); function a(s: number,d: number){return ez((p-s)/d);}
		var x0=w*.05,y0=h*.07,bw=w*.9,bh=h*.86,top=y0+22,ix=x0+bw*.07,iw=bw*.86,ih=bh-22;
		c.strokeStyle=G;c.lineWidth=1;c.beginPath();c.rect(x0,y0,bw,bh);c.stroke();
		c.beginPath();c.moveTo(x0,top);c.lineTo(x0+bw,top);c.stroke();
		for(var i=0;i<3;i++){c.fillStyle=i?G:L;c.beginPath();c.arc(x0+12+i*11,y0+11,3,0,TAU);c.fill();}
		var g=a(.02,.08)*(1-a(.8,.1));c.globalAlpha=.22*g;c.strokeStyle=L;
		for(i=0;i<=12;i++){var gx=ix+iw*i/12;c.beginPath();c.moveTo(gx,top+6);c.lineTo(gx,top+6+(ih-12)*g);c.stroke();}
		c.globalAlpha=1;
		var n=a(.1,.08),ny=top+ih*.08;c.globalAlpha=n;c.fillStyle=W;c.fillRect(ix,ny,iw*.12,ih*.035);
		for(i=0;i<3;i++){c.fillStyle=G;c.fillRect(ix+iw*(.5+i*.1),ny+ih*.008,iw*.07,ih*.02);}
		c.fillStyle=L;c.fillRect(ix+iw*.86,ny-ih*.008,iw*.14,ih*.05);c.globalAlpha=1;
		var l1=a(.2,.1),l2=a(.28,.1),hy=top+ih*.24;c.fillStyle=W;
		c.fillRect(ix,hy,iw*.62*l1,ih*.075);c.fillRect(ix,hy+ih*.1,iw*.44*l2,ih*.075);
		var pl=a(.38,.08);c.fillStyle=G;c.fillRect(ix,hy+ih*.22,iw*.5*pl,ih*.018);c.fillRect(ix,hy+ih*.26,iw*.38*pl,ih*.018);
		var b=a(.46,.06),bx=ix,by=hy+ih*.33,bwid=iw*.18,bht=ih*.07,bs=b<1?b*1.08:1;
		c.save();c.translate(bx+bwid/2,by+bht/2);c.scale(bs,bs);c.fillStyle=L;c.fillRect(-bwid/2,-bht/2,bwid,bht);c.restore();
		for(i=0;i<3;i++){var q=a(.54+i*.05,.08),cx=ix+i*(iw*.34),cy=top+ih*.66+(1-q)*ih*.08;
			c.globalAlpha=q;c.fillStyle=CARD;c.fillRect(cx,cy,iw*.31,ih*.26);
			c.fillStyle=i===1?L:G;c.fillRect(cx+iw*.02,cy+ih*.04,iw*.1,ih*.02);
			c.fillStyle=BLOCK;c.fillRect(cx+iw*.02,cy+ih*.1,iw*.24,ih*.1);}
		c.globalAlpha=1;
		var mv=a(.68,.1),tx=bx+bwid*.6,ty=by+bht*.6,px=lerp(x0+bw*.85,tx,mv),py=lerp(y0+bh*.9,ty,mv);
		if(p>.64&&p<.94){var ck=a(.8,.06);
			if(ck>0&&ck<1){c.strokeStyle=L;c.lineWidth=2;c.globalAlpha=1-ck;c.beginPath();c.arc(tx,ty,6+ck*22,0,TAU);c.stroke();c.globalAlpha=1;}
			c.fillStyle=W;c.beginPath();c.moveTo(px,py);c.lineTo(px,py+16);c.lineTo(px+4.5,py+12);c.lineTo(px+11,py+12);c.closePath();c.fill();}
		var f=a(.92,.08);if(f>0){c.globalAlpha=f;c.fillStyle=K;c.fillRect(x0+1,top+1,bw-2,bh-24);c.globalAlpha=1;}
	},

	// Skill pills that drop, bounce and settle (restarts every 7s)
	physics(c, w, h, t, m, st) {
		if(!st.p||cyc(t,7)<st.last){st.p=['GSAP','Canvas','CSS','MAST','CMS','Flip'].map(function(s,i){
			return {s:s,x:w*(.15+i*.14),y:-i*h*.18,vy:0,vx:(i%2?1:-1)*.6};});}
		st.last=cyc(t,7);
		var fl=h*.86,pw=w*.2,ph=Math.max(18,h*.1);
		st.p.forEach(function(p: FxState){p.vy+=.35;p.y+=p.vy;p.x+=p.vx;
			if(p.y>fl-ph){p.y=fl-ph;p.vy*=-.45;p.vx*=.9;}
			if(p.x<4||p.x>w-pw-4)p.vx*=-1;});
		c.strokeStyle=G;c.beginPath();c.moveTo(0,fl);c.lineTo(w,fl);c.stroke();
		st.p.forEach(function(p: FxState,i: number){c.fillStyle=i%3?W:L;box(c,p.x,p.y,pw,ph);c.fill();
			txt(c,p.s,p.x+pw/2,p.y+ph/2,Math.max(9,ph*.42),K);});
	},

	// "HELLO" made of dots that scatter, reform, and avoid the pointer
	particles(c, w, h, t, m, st) {
		if(!st.pts||st.w!==w){st.w=w;var o=document.createElement('canvas'),oc=o.getContext('2d')!;
			o.width=w;o.height=h;oc.font='700 '+Math.round(h*.42)+'px '+FONT;
			oc.textAlign='center';oc.textBaseline='middle';oc.fillText('HELLO',w/2,h/2);
			var d=oc.getImageData(0,0,w,h).data,g=Math.max(3,Math.round(w/90));st.pts=[];
			for(var y=0;y<h;y+=g)for(var x=0;x<w;x+=g)if(d[(y*w+x)*4+3]>128)
				st.pts.push({hx:x,hy:y,x:Math.random()*w,y:Math.random()*h});}
		var sc=S(t*.9)>.55;
		st.pts.forEach(function(p: FxState,i: number){var tx=sc?p.hx+S(i+t)*w*.3:p.hx,ty=sc?p.hy+C(i*1.3+t)*h*.3:p.hy,
			dx=p.x-m.x,dy=p.y-m.y,d=Math.sqrt(dx*dx+dy*dy);
			// d>0 guard added: a dot exactly under the pointer would divide by 0 (NaN forever)
			if(d<40&&d>0){tx+=dx/d*30;ty+=dy/d*30;}
			p.x+=(tx-p.x)*.08;p.y+=(ty-p.y)*.08;c.fillStyle=i%5?W:L;c.fillRect(p.x,p.y,2,2);});
	},

	// Three cards sliding up and stacking (4.5s loop, stateless)
	stack(c, w, h, t) {
		var p=cyc(t,4.5)*3;
		for(var i=0;i<3;i++){var q=Math.max(0,Math.min(1,p-i)),y=lerp(h*1.05,h*.2+i*10,ez(q)),
			s=1-Math.max(0,Math.min(1,p-i-1))*.08;c.fillStyle=[W,G,L][i];var cw=w*.6*s;
			box(c,w/2-cw/2,y,cw,h*.6);c.fill();txt(c,'0'+(i+1),w/2-cw/2+16,y+18,h*.07,K,'left',700);}
	},
};

/* ==========================================================================
   Stage: one canvas
   ========================================================================== */

let reducedMotion = false;

class Stage {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D;
	name: string;
	w = 0; // CSS pixels
	h = 0;
	visible = false;
	st: FxState = {};
	m: Mouse = { x: 0, y: 0, in: false };

	constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
		this.canvas = canvas;
		this.ctx = ctx;
		this.name = canvas.dataset.lbFx ?? '';

		// Size: re-measure whenever the canvas box changes
		new ResizeObserver(() => this.resize()).observe(canvas);

		// Visibility: start drawing slightly before it scrolls into view
		new IntersectionObserver(
			([entry]) => {
				this.visible = entry.isIntersecting;
			},
			{ rootMargin: '100px' },
		).observe(canvas);

		// Pointer: tracked on the parent (the preview box), since the canvas
		// itself may sit under other layers
		const area = canvas.parentElement ?? canvas;
		area.addEventListener('pointermove', (event) => {
			const rect = canvas.getBoundingClientRect();
			this.m = { x: event.clientX - rect.left, y: event.clientY - rect.top, in: true };
		});
		area.addEventListener('pointerleave', () => {
			this.m.in = false;
		});
	}

	resize() {
		const rect = this.canvas.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		// Whole CSS pixels: "particles" reads image data by row, which needs an integer width
		this.w = Math.round(rect.width);
		this.h = Math.round(rect.height);
		this.canvas.width = Math.round(this.w * dpr);
		this.canvas.height = Math.round(this.h * dpr);
		this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		this.st = {};
		// Resizing wipes the canvas; in reduced-motion mode nothing else redraws it
		if (reducedMotion) this.drawStill();
	}

	draw(t: number) {
		const fx = FX[this.name];
		if (!fx || !this.w || !this.h) return;

		// Real pointer when it's over the preview, otherwise a slow auto-moving point
		const p: Point = this.m.in
			? this.m
			: {
					x: this.w / 2 + Math.cos(t * 0.7) * this.w * 0.3,
					y: this.h / 2 + Math.sin(t * 0.9) * this.h * 0.25,
				};

		const c = this.ctx;
		c.clearRect(0, 0, this.w, this.h);
		c.save();
		try {
			fx(c, this.w, this.h, t, p, this.st);
		} catch (error) {
			console.error(`[lab-fx] "${this.name}" failed`, error);
		}
		c.restore();
	}

	// One frame for reduced motion: t = 6 for "build", t = 2.4 for the rest.
	// physics/particles move a little each frame, so one call at t = 2.4 would
	// show their very first step. Instead, run every frame from 0 to t at
	// 60fps without waiting; only the last one stays on the canvas.
	drawStill() {
		const t = this.name === 'build' ? 6 : 2.4;
		if (this.name === 'build' || this.name === 'stack') {
			this.draw(t);
			return;
		}
		this.st = {};
		const frames = Math.round(t * 60);
		for (let f = 0; f <= frames; f++) this.draw(f / 60);
	}
}

/* ==========================================================================
   Shared loop + reduced motion
   ========================================================================== */

const stages: Stage[] = [];
const initialized = new WeakSet<HTMLCanvasElement>();
let modeStarted = false;

function startMode() {
	if (modeStarted) return; // only one loop per page
	modeStarted = true;

	const mm = gsap.matchMedia();
	mm.add(
		{
			motion: '(prefers-reduced-motion: no-preference)',
			reduce: '(prefers-reduced-motion: reduce)',
		},
		(context) => {
			if (context.conditions?.reduce) {
				reducedMotion = true;
				stages.forEach((stage) => stage.drawStill());
				return () => {
					reducedMotion = false;
				};
			}

			const start = performance.now();
			let raf = 0;
			const loop = (now: number) => {
				const t = (now - start) / 1000;
				for (const stage of stages) if (stage.visible) stage.draw(t);
				raf = requestAnimationFrame(loop);
			};
			raf = requestAnimationFrame(loop);

			// Runs if the user switches reduced motion on while the page is open
			return () => cancelAnimationFrame(raf);
		},
	);
}

/**
 * Finds every canvas[data-lb-fx] inside `root` and animates it.
 * Safe to call from several components: each canvas is set up once,
 * and a single loop draws them all.
 */
export async function initLabCanvases(root: ParentNode = document) {
	// Read colours and the font stack first: fonts.load needs the real family name
	if (!L) readColors();

	// Canvas text needs the web font loaded first, or the first frames
	// (and the particle "HELLO" mask) are drawn in a fallback font
	await Promise.all([
		document.fonts.load(`500 16px ${FONT}`),
		document.fonts.load(`700 16px ${FONT}`),
	]);
	await document.fonts.ready;

	root.querySelectorAll<HTMLCanvasElement>('canvas[data-lb-fx]').forEach((canvas) => {
		if (initialized.has(canvas)) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;
		initialized.add(canvas);
		stages.push(new Stage(canvas, ctx));
	});

	startMode();
}
