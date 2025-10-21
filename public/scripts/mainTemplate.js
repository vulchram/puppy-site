
var puppyFrames = new Array();
puppyFrames = [
	"assets/web_girl.png",
	"assets/web_girl_mouth-close.png",
];

const puppyPic = document.getElementById("puppyWindow");
//const buttons = 

puppyPic.addEventListener("mouseenter", (event) => {
	//change image source to mouth open
	puppyPic.src = puppyFrames[0];
});
puppyPic.addEventListener("mouseleave", (event) => {
	//change image source to mouth open
	puppyPic.src = puppyFrames[1];
});