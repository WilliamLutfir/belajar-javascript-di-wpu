console.log("===this===");
console.log(this);
console.log(window);
console.log("^Ini disebut objek global!^");
console.log("this === window -> "+(this===window));
var a=10;
console.log("this.a = "+(this.a));
console.log("window.a = "+(window.a));
console.log("Setiap membuat variabel di scope global, itu artinya variabel tsb merupakan properti/method dari objek window!");
console.log("");
console.log("===Membuat Objek===");
console.log("");
console.log("Cara 1 - Fungsi Deklarasi"); 
function Halo(){
	console.log(this);
	console.log("Halo Gaes...");
}
this.Halo();
console.log("this pd fungsi deklarasi konteksnya adalah mengembalikn objek global!");
console.log("");
console.log("Cara 2 - Objek Literal");
let Objek={nama:"William Lutfir",umur:21};
Objek.halo=function(){
	console.log(this);
	console.log("halo...");
};
Objek.halo();
console.log("this pd objek literal konteksnya adalah mengembalikn objek literal/objek itu sendiri/yg bersangkutan!");
console.log("");
console.log("Cara 3 - Constructor Function");
function Hl(){
	console.log(this);
	console.log("Hlo...");
}
let obj=new Hl();
let obj2=new Hl();
console.log("this pd constructor konteksnya adalah mengembalikn objek yg baru dibuat!");