let pnmpng=["William",undefined,"Rahman"];
// pnmpng=[];
let TmbhPnmpng=function(nama,larik){
	// Jika angkot sudah penuh
	if(larik.length>=15){
		// Tampilkn pesan bahwa angkot sudah penuh
		console.log("Maaf angkot sudah penuh!");
		// Kembalikan isi larik & keluar dari fungsi
		return larik;
	}
	// Jika angkot kosong
	else if(larik.length===0){
		// Tambah penumpang di awal larik
		larik.push(nama);
		// Kembalikan isi larik & keluar dari fungsi
		return larik;
	} /*else*/ else{
		// Telusuri seluruh kursi dari awal, menggunakan perulangan larik
		for(let i=0;i<larik.length;i+=1){
			// Jika ada nama yang sama
			if(larik[i]===nama){
				// Tampilkan pesan kesalahannya
				console.log("Nama "+nama+" sudah ada didlm angkot!")
				// Kembalikan isi larik & keluar dari fungsi
				return larik;
			}
			// Jika sudah telusuri sampai akhir larik
			else if(i===larik.length-1){
				// Telusuri lagi seluruh kursi dari awal, menggunakan perulangan larik
				for(let j=0;j<larik.length;j+=1){
					// Jika ada kursi yg kosong
					if(larik[j]===undefined){
						// Tambah penumpang di kursi tersebut
						larik[j]=nama;
						// Kembalikan isi larik & keluar dari fungsi
						return larik;
					} else if(j===larik.length-1){
						// Tambah penumpang di akhir larik
						larik.push(nama);
						// Kembalikan isi larik & keluar dari fungsi
						return larik;
					}
				}
			}		
		}
	}
}
let HpsPnmpng=function(nama,larik){
	// Jika angkot kosong
	if(larik.length===0){
		// Tampilkan pesan bahwa angkot kosong, & tdk mungkin ada penumpang yg turun
		console.log("Angkot masih kosong!");
		// Kembalikan isi larik & keluar dari fungsi
		return larik;
	} /* else */ else{
		// Telusuri seluruh kursi dari awal, menggunakan perulangan larik
		for(let i=0;i<larik.length;i+=1){
			// Jika nama penumpang sesuai
			if(larik[i]===nama){
				// Hapus penumpang dgn merubah namanya menjadi undefined
				larik[i]=undefined;
				// Kembalikan isi larik & keluar dari fungsi
				return larik
			}
			// Jika tdk ada nama yg sesuai
			else if(i===larik.length-1){
				// Tampilkan pesan kesalahannya
				console.log("Nama "+nama+" tidak ada didlm angkot!");
				// Kembalikan isi larik & keluar dari fungsi
				return larik;
			}
		}
	}
}