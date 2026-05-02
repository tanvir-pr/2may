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

class SubtitledImage extends Image {
    constructor(src, x, y, width, height, subtitle) {
        super(src, x, y, width, height);
        this.subtitle = document.createElement("div");
        this.subtitle.innerHTML = subtitle;
        this.subtitle.style.position = "absolute";
        this.subtitle.style.left = x+"px";
        this.subtitle.style.top = (y+height)+"px";
        document.body.appendChild(this.subtitle);
    }

    show() {
        super.show();
        this.subtitle.style.visibility = "visible";
    }
    
    hide() {
        super.hide();
        this.subtitle.style.visibility = "hidden";
    }
    
    putAt(x, y) {
        super.putAt(x, y);
        this.subtitle.style.left = x+"px";
        this.subtitle.style.top = (parseInt(y)+parseInt(this.img.height))+"px";
    }
    
    resize(width, height) {
        super.resize(width, height);
        this.subtitle.style.top = (parseInt(this.img.style.top)+parseInt(height))+"px";
    }
}