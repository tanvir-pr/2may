function Image(src, x, y, width, height) {
    this.img = document.createElement("img");
    this.img.src = src;
    this.img.style.position = "absolute";
    this.img.style.left = x+"px";
    this.img.style.top = y+"px";
    this.img.width = width;
    this.img.height = height;
    document.body.appendChild(this.img);
}
Image.prototype.show = function() {
    this.img.style.visibility = "visible";
}
Image.prototype.hide = function() {
    this.img.style.visibility = "hidden";
}
Image.prototype.putAt = function(x,y) {
    this.img.style.left = x+"px";
    this.img.style.top = y+"px";
}
Image.prototype.resize = function(width, height) {
    this.img.width = width;
    this.img.height = height;
}
