__BRYTHON__.loadBrythonPackage({"$timestamp": 1798670592849, "Controls.Button": [".py", "from Controls import Control\n\nclass Button(Control):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n", ["Controls"]], "Controls.Label": [".py", "from Controls import Control\n\nclass Label(Control):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n", ["Controls"]], "Controls.Slider": [".py", "from Controls import Control\n\nclass Slider(Control):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n", ["Controls"]], "Controls": [".py", "from core import Component\n\nclass Control(Component):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n", ["core"], 1]})
;
(function(){const s = document.createElement("style");s.textContent = `body {
    --component-padding: 20px;
    --component-border-radius: 15px;
    --component-background-color: #265cd1;
    --component-background-disable-color: #d8dce3; 
    --component-text-onbackground-color: #fff;    
    --component-text-color: #111827;
    --component-border-color: #1953d1;      
}

.bry__control {
    font-size: 100%;
    padding: var(--component-padding);
}

.bry__control_button {
    position: relative; 
    overflow: hidden;    
    cursor: pointer;
    user-select: none;
    border: 1px solid var(--component-border-color);
    border-radius: var(--component-border-radius);
    background-color: var(--component-background-color);
    color: var(--component-text-onbackground-color);
    transition: opacity 0.2s ease;
}
.bry__control_button:hover {
    opacity: 0.85;
}
.bry__control_button::after {
    content: ""; 
    position: absolute; 
    inset: 0; 
    background: radial-gradient(circle, rgba(255, 255, 255, 0.35) 12%, transparent 12.5%); 
    transform: scale(9); 
    opacity: 0; 
    transition: transform 0.45s ease-out, opacity 0.7s ease; 
    pointer-events: none; 
    }
.bry__control_button:active::after { transform: scale(0); opacity: 0.45; transition: 0s; }

.bry__control_label {
    border: none;
    text-align: left; 
    border: 1px solid var(--component-border-color);
    border-radius: var(--component-border-radius);    
}.bry__control_slider {
    --slider-width: 300px;
    --slider-captions-font-weight: 500;  
    
    display: flex;
    align-items: flex-end;
    gap: 18px;
    width: var(--slider-width);
}

.bry__control_slider .slider-field {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.bry__control_slider .property_caption {
    font-weight: var(--slider-captions-font-weight);
    color: var(--component-text-color);
    cursor: pointer;
    user-select: none;
}

.bry__control_slider .property_slider {
    position: relative;
    height: 24px;
    display: flex;
    align-items: center;
    cursor: pointer;
    touch-action: none;
    user-select: none;
    outline: none;
}

.bry__control_slider .property_track {
    position: relative;
    width: 100%;
    height: 4px;
    background: var(--component-background-disable-color);
    border-radius: 2px;
}

.bry__control_slider .property_fill {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 0%;
    background: var(--component-border-color);
    border-radius: 2px;
}

.bry__control_slider .property_thumb {
    position: absolute;
    top: 50%;
    left: 0%;
    width: 18px;
    height: 18px;
    background: #ffffff;
    border: 2px solid var(--component-border-color);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
    transition: transform 0.1s ease;
}

.bry__control_slider .property_slider.is-dragging .property_thumb,
.bry__control_slider .property_slider:focus-visible .property_thumb {
    transform: translate(-50%, -50%) scale(1.15);
}

.bry__control_slider .property_currentValue {
    line-height: 24px;
    width: 30px;
    text-align: left;
    font-weight: var(--slider-captions-font-weight);
    color: var(--component-text-color);
}`;const l = document.head.querySelector('link[rel="stylesheet"]');if (l) {l.before(s);} else {document.head.append(s);}})();
class Control extends Component {
    
    constructor(container, e) {                      
        super(container, e);             
    }
    
    /* text  property */
    set text(val) {
        this.e.text(val);
    }
    get text() {
        return this.e.text();
    }
        
}
;

class Button extends Control {
    
    constructor(container) {   
        var e = $('<button></button>');
        
        super(container, e);
    }

}

window.Button = Button;

class Label extends Control {
    
    constructor(container) {   
        var e = $('<pre></pre>');
        
        super(container, e);
    }

}

window.Label = Label;

class Slider extends Control {
    
    #label = ''
    #min_value = 0
    #max_value = 100
    #step = 1
    #value = 0
          
    constructor(container) {   
        var e = $(`
            <div>
              <div class="slider-field">
                <div class="property_caption"></div>
                <div class="property_slider" role="slider" tabindex="0">
                  <div class="property_track">
                    <div class="property_fill"></div>
                    <div class="property_thumb"></div>
                  </div>
                </div>
              </div>
              <span class="property_currentValue"></span>
            </div>
        `);
        
        super(container, e);
        
        this.slider.attr({
            'aria-label': this.#label,
            'aria-valuemin': this.#min_value,
            'aria-valuemax': this.#max_value,  
            'aria-valuenow': this.#value     
        });
        
        this.caption.on('click', () => {
            this.slider.trigger('focus');
        });
        
        
        const updateFromClientX = (clientX) =>  {
            const rect = this.track[0].getBoundingClientRect();
            const ratio = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
            const clampedRatio = Math.min(1, Math.max(0, ratio));
            this.#apply(this.#min_value + clampedRatio * (this.#max_value - this.#min_value));
        }

        let activePointerId = null;

        this.slider.on('pointerdown', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            activePointerId = e.originalEvent.pointerId;
            this.slider.addClass('is-dragging');
            this.slider[0].setPointerCapture(activePointerId);
            updateFromClientX(e.originalEvent.clientX);
        });

        this.slider.on('pointermove', (e) => {
            if (activePointerId !== e.originalEvent.pointerId) return;
            updateFromClientX(e.originalEvent.clientX);
        });

        this.slider.on('pointerup pointercancel', (e) => {
            if (activePointerId !== e.originalEvent.pointerId) return;
            activePointerId = null;
            this.slider.removeClass('is-dragging');
        });

        this.slider.on('keydown', (e) => {
            const keyMap = {
                ArrowRight: this.#value + this.#step,
                ArrowUp: this.#value + this.#step,
                ArrowLeft: this.#value - this.#step,
                ArrowDown: this.#value - this.#step,
                Home: this.#min_value,
                End: this.#max_value
            };
            if (e.key in keyMap) {
                e.preventDefault();
                this.#apply(keyMap[e.key]);
            }
        });

        this.#apply();        
    }
    
    #apply(val, notify) {
        
        notify ??= (val !== undefined)
        val ??= this.#value
        
        const getDecimals = (num) =>  {
            const parts = String(num).split('.');
            return parts[1] ? parts[1].length : 0;
        }
        
        const decimals = Math.max(getDecimals(this.#min_value), getDecimals(this.#step));
        
        const normalize = (raw) => {
            const clamped = Math.min(this.#max_value, Math.max(this.#min_value, raw));
            const stepped = this.#min_value + Math.round((clamped - this.#min_value) / this.#step) * this.#step;
            const bounded = Math.min(this.#max_value, Math.max(this.#min_value, stepped));
            return Number(bounded.toFixed(decimals));
        }        
        
        const next = normalize(val);
        const span = this.#max_value - this.#min_value;
        const percent = span === 0 ? 0 : ((next - this.#min_value) / span) * 100;

        this.fill.css('width', percent + '%');
        this.thumb.css('left', percent + '%');
        this.slider.attr('aria-valuenow', next);
        this.currentValue.text(next);
        this.e.val(next)
          
        if (next !== this.#value) {
          this.#value = next;
          if (notify) {
            this.e.get(0).dispatchEvent(
                new Event("change", {
                    bubbles: true,
                })
            );
          }
        }
    }
    
    /* label  property */
    set label(val) {
        this.#label = val;
        this.caption.text(val);
        this.slider.attr('aria-label', val);
    }
    get label() {
        return this.#label;
    }

    /* min_value  property */
    set min_value(val) {
        if (this.#min_value != val) {
            this.#min_value = val;
            this.#apply(); 
            this.slider.attr('aria-valuemin', val);
        }
    }
    get min_value() {
        return this.#min_value;
    }    

    /* max_value  property */
    set max_value(val) {
        if (this.#max_value != val) {
            this.#max_value = val;
            this.#apply(); 
            this.slider.attr('aria-valuemax', val);
        }
    }
    get max_value() {
        return this.#max_value;
    }      

    /* value  property */
    set value(val) {
        if (this.#value != val) {
            this.#apply(val, this.updatable); 
            this.slider.attr('aria-valuenow', val);
        }
    }
    get value() {
        return this.#value;
    } 
}

window.Slider = Slider