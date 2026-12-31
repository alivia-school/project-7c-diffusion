__BRYTHON__.loadBrythonPackage({"$timestamp": 1798670593078, "Scene.Objects": [".py", "\n\nclass Particle(dict):\n def __init__(self,**kwargs):\n  super().__init__(**kwargs)\n", []], "Scene": [".py", "from core import Component\n\nclass Scene(Component):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n  \n  \n  \n", ["core"], 1]})
;
(function(){const s = document.createElement("style");s.textContent = `
.bry__scene {
    --scene-background: #fff;
    
    box-sizing: border-box;
    margin: 0;
    padding: 0;    
    width: 100%;
    height: 100%;    
    background: var(--scene-background);
    overflow: hidden;
    contain: strict;
}

.bry__scene canvas {    
    display: block;
    width: 100%;
    height: 100%;
}`;const l = document.head.querySelector('link[rel="stylesheet"]');if (l) {l.before(s);} else {document.head.append(s);}})();

class Scene extends Component {
    
    objects = []
    colorsChanged = true
    followEdge = false
    scaleMinWidth = 500
    scaleFactor = 1.5
    #width = 0
    #height = 0  
    #isRunning = false      
    #rafId = null
    #lastTime = 0
    #isTabVisible = !document.hidden
    #isInViewport = true
    #ctx = true
    #objectsGroupByColor = {}
    #backgroundColor = '#000'
    #timeDelta = 0.05
    #last_fps = []
        
    constructor(container) {   
        var e = $('<div><canvas></canvas></div>');
        
        super(container, e);
        
        const stage = e.get(0);
        const canvas = e.children().first().get(0);

        let dpr = 1;    
        
        this.#ctx = canvas.getContext('2d', { alpha: false });
        this.#backgroundColor = e.css('background-color');
       
        const resize = (rect) => {
            // Ограничиваем плотность пикселей до 2, чтобы не перегружать видеочип на 3x–4x экранах
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            let scale = 1
            if (rect.width < this.scaleMinWidth)
                scale = this.scaleFactor
            canvas.width = Math.max(1, Math.round(rect.width * dpr));
            canvas.height = Math.max(1, Math.round(rect.height * dpr));
            this.#ctx.setTransform(dpr/scale, 0, 0, dpr/scale, 0, 0);
            this.#width = Math.round(rect.width * scale);
            this.#height = Math.round(rect.height * scale);               
        }
        
        const resizeObserver = new ResizeObserver((entries) => {
            const rect = entries[0].contentRect;
            resize(rect);
            if (this.followEdge) {
                for (let i = 0; i < this.objects.length; i++) {
                    const o = this.objects[i];
                    const r = o.radius;
                    if (o.x > this.#width - r) o.x = Math.max(r, this.#width - r);
                    if (o.y > this.#height - r) o.y = Math.max(r, this.#height - r);
                } 
            }

            this.#syncLoopState();
        });
        resizeObserver.observe(stage);
        
        const rect = stage.getBoundingClientRect();
        const cs = getComputedStyle(stage);
        resize({ width: rect.width - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
                 height: rect.height - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)}); 
        

        this.#ctx.fillStyle = this.#backgroundColor;
        this.#ctx.fillRect(0, 0, this.#width, this.#height);
        
        const visibilityObserver = new IntersectionObserver((entries) => {
            this.#isInViewport = entries[0].isIntersecting;
            this.#syncLoopState();
        });
        visibilityObserver.observe(stage);

        document.addEventListener('visibilitychange', () => {
          this.#isTabVisible = !document.hidden;
          this.#syncLoopState();
        });    
        
    }

     animate = (now) => {
        const manual = (now === undefined)
        const ctx = this.#ctx;
        const pi2 = Math.PI * 2;
        
        if (this.colorsChanged) {
            this.#objectsGroupByColor = Object.groupBy(this.objects, (item) => item.color);
            this.colorsChanged = false;
        }
        
        let dt = 0;
        if (!manual) {
            if ( this.#last_fps.length < 21 ) {
                let t = Math.min((now - this.#lastTime) / 1000, 0.05)
                this.#last_fps.push(t) 
                this.#timeDelta = this.#last_fps[Math.floor(this.#last_fps.length / 2)];
            }
            this.#lastTime = now;
            dt = this.#timeDelta;
        }

        ctx.fillStyle = this.#backgroundColor;
        ctx.fillRect(0, 0, this.#width, this.#height);
        

        for (const [color, objects] of Object.entries(this.#objectsGroupByColor)) {
            ctx.fillStyle = color;
            ctx.beginPath();
            for (let i = 0; i < objects.length; i++) {
                const o = objects[i];
                
                o.x += o.vx * o.vscale * dt;
                o.y += o.vy * o.vscale * dt;
                
                const r = o.radius;           
                ctx.moveTo(o.x + r, o.y);
                ctx.arc(o.x, o.y, r, 0, pi2);
                
            }
            ctx.fill();            
        }
        
        if (!manual) {
            
             this.e.get(0).dispatchEvent(
                new CustomEvent("next", {
                    detail: { timeDelta: dt },
                    bubbles: true,
                })
            );

            this.#rafId = requestAnimationFrame(this.animate);
        }
    }
        
    #syncLoopState() {
      const shouldRun = this.#isTabVisible && this.#isInViewport &&  this.#isRunning;
      if (shouldRun && this.#rafId === null) {
        this.#lastTime = performance.now();
        this.#rafId = requestAnimationFrame(this.animate);
      } else if (!shouldRun && this.#rafId !== null) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = null;
      } else {
          this.animate();
      }
    } 
    
    addObject(object) {
        let p = new Particle(this, object)
        this.objects.push(p)
    }
    
    play() {
        if (!this.#isRunning) {
            this.#isRunning = true
            this.#syncLoopState();
        }
    }
    
    stop() {
        if (this.#isRunning) {
            this.#isRunning = false
            this.#syncLoopState();
        }
    }
    
    clear() {
        this.objects = [];
        this.#objectsGroupByColor = {};
    }
    
    isPlaying() {
        return this.#isRunning
    }    
    
    /* width  property */
    get width() {
        return this.#width;
    }       
    /* width  property */
    get height() {
        return this.#height;
    }  
    
}

window.Scene = Scene
;

class Particle  {
    
    #color = '#000'
    radius = 10
    mass = 1
    x  = 0
    y  = 0
    vx = 0
    vy = 0
    ax = 0
    ay = 0
    vscale = 1
    
    constructor(scene, props = {}) {
        this.scene = scene;        
        Object.assign(this, props);
    }
    
    /* color  property */
    set color(val) {
        if (this.#color !== val) {
            this.#color = val;
            this.scene.colorsChanged = true;
        }
    }
    get color() {
        return this.#color;
    } 
}

window.Particle = Particle