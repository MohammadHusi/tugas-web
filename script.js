let total = 0;
let daftarKeranjang = [];
let gambarTerpilih = null;

            function pilihGambar(kategori,elemen){
                const semuaGambar= document.querySelectorAll(`img[onclick*="${kategori}"]`);
                semuaGambar.forEach(img =>img.classList.remove('terpilih'));
                elemen.classList.add('terpilih');
                gambarTerpilih = elemen;
            }

            function tambahKeranjang(nama, idJumlah, kategori){
                const jumlah =
            parseInt(document.getElementById(idJumlah).value);
                const gambar= document.querySelector(`img.terpilih[onclick*="${kategori}"]`);
                if (!gambar) {
                    alert("Silahkan pilih dulu desain hennanya sebelum menambah ke keranjang!");
                    return;
                }
                const hargaGambar = parseInt(gambar.getAttribute('data-harga'));
                const gambarSrc = gambar.getAttribute('src');
                const subtotal = hargaGambar * jumlah;

                daftarKeranjang.push({nama, jumlah, harga: hargaGambar, subtotal, gambarSrc});
                tampilkanKeranjang();
                gambar.classList.remove('terpilih');
                gambarTerpilih = null;
            }

            function tampilkanKeranjang(){
                const keranjang = document.getElementById('keranjang');
                keranjang.innerHTML = '';
                total =0;

                daftarKeranjang.forEach((item, index) => {
                   const p = document.createElement('p');

                   const img = document.createElement('img');
                   img.src = item.gambarSrc;
                   img.style.width = '50px';
                   img.style.borderRadius = '5px';
                   img.style.marginRight = '10px';

                    const span = document.createElement('span');
                   span.textContent = `${item.nama} - Rp ${item.harga.toLocaleString()} x ${item.jumlah} = Rp ${item.subtotal.toLocaleString()}`;

                   const hapusBtn = document.createElement('button');
                   hapusBtn.textContent = 'Hapus';
                   hapusBtn.onclick = () => {
                    daftarKeranjang.splice(index,1);
                    tampilkanKeranjang();
                   };

                   p.appendChild(img);
                   p.appendChild(span);
                   p.appendChild(hapusBtn);
                   keranjang.appendChild(p);
                   total += item.subtotal;
                });

                   if(daftarKeranjang.length > 0){
                    const totalElement = document.createElement('p');
                    totalElement.innerHTML=`<strong>Total: Rp ${total.toLocaleString()}</strong>`;
                        keranjang.appendChild(totalElement);
                   }
                }
                
                function checkout(){
                    if(daftarKeranjang.length === 0){
                        alert('Keranjang kosong!');
                        return;
                    }

                    let pesan = 'Ringkasan Pesanan:\n';
                    daftarKeranjang.forEach(item => {pesan += `${item.nama} x ${item.jumlah}=Rp ${item.subtotal.toLocaleString()}\n`});
                    pesan += `\nTotal: Rp ${total.toLocaleString()}`;
                    alert(pesan);

                    daftarKeranjang = []
                    total = 0;
                    document.getElementById('keranjang').innerHTML = '';
            }

            function pesanWA(){
                let nomorWA="6287787371051";
                let pesan="Halo Inara Henna Art! Saya ingin memesan:\n";
                let total=0;
                if(daftarKeranjang.length===0){
                    alert("Keranjang masih kosong! Tambahkan produk dulu yaa");
                    return;
                }

                for (let i = 0; i <daftarKeranjang.length; i++){
                    pesan +=`- ${daftarKeranjang[i].nama}(${daftarKeranjang[i].harga} x ${daftarKeranjang[i].jumlah})\n`;
                    total += daftarKeranjang[i].harga * daftarKeranjang[i].jumlah;
                }

                pesan += `\nTotal: Rp ${total.toLocaleString("id-ID")}`;
                pesan += "\n\nApakah masih tersedia?";

                let linkWA =
                `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
                window.location.href = linkWA;
            }
            
