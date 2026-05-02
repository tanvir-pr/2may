 function Image(src, x, y, width, height) {
     this.kep = document.createElement("img");
     this.kep.src = src;
     this.kep.style.position = "absolute";
     this.kep.style.left = x+"px";
     this.kep.style.top = y+"px";
     this.kep.width = width;
     this.kep.height = height;
     document.body.appendChild(this.kep);
 }
 Image.prototype.show = function() {
     this.kep.style.visibility = "visible";
 }
 Image.prototype.hide = function() {
     this.kep.style.visibility = "hidden";
 }
 Image.prototype.putAt = function(x,y) {
     this.kep.style.left = x+"px";
     this.kep.style.top = y+"px";
 }
 Image.prototype.resize = function(width, height) {
     this.kep.width = width;
     this.kep.height = height;
 }

 function SubtitledImage(src, x, y, width, height, subtitle) {
     Image.call(this, src, x, y, width, height);
     this.subtitle = document.createElement("div");
     this.subtitle.innerHTML = subtitle;
     this.subtitle.style.position = "absolute";
     this.subtitle.style.left = x+"px";
     this.subtitle.style.top = (y+height)+"px";
     document.body.appendChild(this.subtitle);
 }
 SubtitledImage.prototype.show = function() {
     this.kep.style.visibility = "visible";
     this.subtitle.style.visibility = "visible";
 }
 SubtitledImage.prototype.hide = function() {
     this.kep.style.visibility = "hidden";
     this.subtitle.style.visibility = "hidden";
 }
 SubtitledImage.prototype.putAt = function(x,y) {
     this.kep.style.left = x+"px";
     this.kep.style.top = y+"px";
     this.subtitle.style.left = x+"px";
     this.subtitle.style.top = (parseInt(y)+parseInt(this.kep.height))+"px";
 }
 SubtitledImage.prototype.resize = function(width, height) {
     this.kep.width = width;
     this.kep.height = height;
     this.subtitle.style.top = (parseInt(this.kep.style.top)+parseInt(height))+"px";
 }
