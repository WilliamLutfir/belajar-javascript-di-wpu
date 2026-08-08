function Angkot(sopir,rute,pnmpng,kas) {
	this.sopir=sopir;
	this.rute=rute;
	this.pnmpng=pnmpng;
	this.kas=kas;
	this.pnmpngNaik=function(nmaPnmpng){
		if(this.pnmpng.length>=15){
			alert("Maaf angkot sudah penuh!");
			return this.pnmpng;
		} else{
			this.pnmpng.push(nmaPnmpng);
			return this.pnmpng;
		}
	}
	this.pnmpngTurun=function(nmaPnmpng,bayar){
		bayar=parseInt(bayar);
		if(isNaN(bayar)||(bayar===0)||(bayar===false)||(bayar===true)){
			alert("Maaf ongkos blm dibayar!");
			return this.pnmpng;
		}
		else if(bayar<5000){
			alert("Maaf ongkos masih kurang dari Rp.5000!");
			return this.pnmpng;
		}
		else if(this.pnmpng.length===0){
			alert("Angkot masih kosong!");
			return this.pnmpng;
		}else{
			for(let i=0;i<this.pnmpng.length;i+=1){
				if(this.pnmpng[i]===nmaPnmpng){
					this.pnmpng.splice(i,1);
					this.kas+=bayar;
					return this.pnmpng;
				}else if(i===this.pnmpng.length-1){
					alert("Maaf tidak ada nama "+nmaPnmpng+" didlm angkot, atau terjadi kesalahan!");
					return this.pnmpng;
				}
			}
		}
	}
}
let angkot1=new Angkot("Ucok",["Medan","Tembung"],[],0);
let angkot2=new Angkot("Asep",["Medan","Binjai"],[],0);