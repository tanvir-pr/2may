class Image {
    constructor(src, x, y, width, height) {
        this.img = document.createElement("img");
        this.img.src = src;
        this.img.style.position = "absolute";
        this.img.style.left = x+"px";
        this.img.style.top = y+"px";
        this.img.width = width;
        this.img.height = height;
        document.body.appendChild(this.img);
    }
    
    show() {
        this.img.style.visibility = "visible";
    }
    
    hide() {
        this.img.style.visibility = "hidden";
    }
    
    putAt(x, y) {
        this.img.style.left = x+"px";
        this.img.style.top = y+"px";        
    }
    
    resize(width, height) {
        this.img.width = width;
        this.img.height = height;    
    }
}

