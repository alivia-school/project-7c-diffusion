__BRYTHON__.loadBrythonPackage({"$timestamp": 1798289708037, "Scene": [".py", "from core import Component\n\nclass Scene(Component):\n\n def __init__(self,container=\"\",**props):\n  super().__init__(container,**props)\n", ["core"]]})
;
(function(){const __$tmp = document.createElement("style");__$tmp.textContent = `
.bry__scene {
    --scene-background: #fff;
    
    width: 100%;
    height: 100%;    
    background: var(--scene-background);
}`;document.head.appendChild(__$tmp);})();

class Scene extends Component {
    
    constructor(container) {   
        var e = $('<div></div>');
        
        super(container, e);
    }

}

window.Scene = Scene