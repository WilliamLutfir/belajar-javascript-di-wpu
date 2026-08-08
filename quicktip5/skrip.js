console.log("===Tentang Keyword var===");
var i=10;
console.log("var i="+i);
console.log("");
ii=11;
console.log("ii="+ii+" (JavaScript akan menambahkn keyword var jika tdk menulisknnya)");
console.log("");
console.log("var I="+I+" (undefined merupakn suatu nilai menurut JavaScript)");
var I=10;
console.log("var I="+I);
console.log("");
console.log("Variabel yg tdk diberikn suatu nilai, maka akan diberi nilai undefined. Nilai undefined yg diisikan secara otomatis, merupakn penerapan dari konsep hoisting.");
console.log("Hoisting artinya adalah mengangkat keatas. Variabel yg dipanggil terlebih dahulu sebelum dideklarasikan, maka akan dideklarasikan terlebih dahulu & diassign dgn nilai undefined.");
console.log("Konsep hoisting tidak hanya berlaku pd variabel tetapi jga pd function dan yg lainnya.");
console.log("Pd bahasa pemrograman lain sprti C, Java, memanggil variabel sebelum dideklarasikan akan menghasilkan error.");
console.log("Agar bahasa JavaScript sprti bahasa pemrograman pd umumnya, ganti keyword 'var' menjadi 'let'.");
console.log("");
for(var l=1;l<=10;l+=1){
	console.log(l);
};
console.log(l+" (Pd JavaScript, keyword 'var' memungkinkn utk memanggil variabel didlm scope looping. JavaScript menganut Function Scope.)");
console.log("Agar JavaScript tdk dpt mengakses variabel didlm scope looping, ubah dengan keyword 'let'.");
console.log("");
console.log("Programmer pengembang JavaScript, membuat JavaScript agar jga dpt menganut Block Scope, walaupun pd dasarnya JavaScript menganut Function Scope.");
console.log("JavaScript memperkenalkn sesuatu yg disebut :");
console.log("IIFE atau SIAF (Sebuah fungsi ekspresi yg dipanggil lgsg ketika sdg dibuat.)");
console.log("Immediately");
console.log("Invoked");
console.log("Function");
console.log("Expression");
console.log("===========");
console.log("Self");
console.log("Invoking");
console.log("Anonymous");
console.log("Function");
// Contoh dari IIFE atau SIAF
(function(){
	for(var ll=0;ll<10;ll+=1){
		console.log(ll);
	};
}());
console.log("");
console.log("Keyword 'const'/konstanta, digunakn utk meminimalisir perubahan keadaan/state.");
const j=10;
console.log("const j="+j);
console.log("Konstanta, tdk sepenuhnya nilainya tdk bisa diubah (immutable). Konstanta dgn kata lain masih dpt diubah dgn cara konsep deklarasi suatu objek atau melalui return dari built-in function JavaScript.");
const mhs={
	nma:"William Lutfir Rahman Harjo",
	umur:"21"
};
console.log(mhs);
console.log("Objek dgn keyword 'const', properti maupun method didlmnya masih dpt diubah!");
mhs.status="Blm Menikah";
console.log(mhs);
const larik=[1,2,3];
console.log(larik);
larik.push(9);
console.log(larik);