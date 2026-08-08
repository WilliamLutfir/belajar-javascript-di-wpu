let pnmpng=["William",undefined,"Rahman"];
let TmbhPnmpng=function(nama,lrk){
	// Jika angkot kosong
	if(lrk.length===0){
		// Tambah penumpang di awal larik
		lrk.push(nama);
		// Kembalikan isi larik & keluar dari fungsi
		return lrk;
	} /*else*/ else{
		// Telusuri seluruh kursi dari awal, menggunakan perulangan larik
		for(let i=0;i<lrk.length;i+=1){
			// Jika ada kursi yg kosong
			if(lrk[i]===undefined){
				// Tambah penumpang di kursi tersebut
				lrk[i]=nama;
				// Kembalikan isi larik & keluar dari fungsi
				return lrk;
			}
			// Jika ada nama yang sama
			else if(lrk[i]===nama){
				// Tampilkan pesan kesalahannya
				console.log("Nama "+nama+" sudah ada didlm angkot!")
				// Kembalikan isi larik & keluar dari fungsi
				return lrk;
			}
			// Jika seluruh kursi terisi
			else if(i===lrk.length-1){
				// Tambah penumpang di akhir larik
				lrk.push(nama);
				// Kembalikan isi larik & keluar dari fungsi
				return lrk;
			}
		}
	}
}