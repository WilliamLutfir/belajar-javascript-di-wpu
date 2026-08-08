console.log("Objek Literal");
let mahasiswa={
	nama:"William Lutfir Rahman Harjo",
	nim:"0701202183",
	surel:"william0701202183@uinsu.ac.id",
	jurusan:"Ilmu Komputer"
};
let mahasiswa2={
	nama:"Raihan Rizieq Harahap",
	nim:"0701201014",
	surel:"raihan0701201014@uinsu.ac.id",
	jurusan:"Ilmu Komputer"
};
console.log(mahasiswa);
console.log(mahasiswa2);
console.log("Fungsi Deklarasi");
function BuatObjekMahasiswa(nma,nim,srl,jur){
	let mhs={};
	mhs.nma=nma;
	mhs.nim=nim;
	mhs.srl=srl;
	mhs.jur=jur;
	return mhs;
}
let mahasiswa3=BuatObjekMahasiswa("Abdul Harits Adani","0701202190","abdul0701202190@uinsu.ac.id","Ilmu Komputer");
let mahasiswa4=BuatObjekMahasiswa("Khairunissabina","0701202158","khairunissabina0701202158@uinsu.ac.id","Ilmu Komputer");
console.log(mahasiswa3);
console.log(mahasiswa4);
console.log("Constructor");
function Mahasiswa(nma,nim,srl,jur){
	// let this={};
	this.nma=nma;
	this.nim=nim;
	this.srl=srl;
	this.jur=jur;
	// return this;
}
let mahasiswa5=new Mahasiswa("Dwiky Darmawan","0701202215","dwiky0701202215@uinsu.ac.id","Ilmu Komputer");
console.log(mahasiswa5);