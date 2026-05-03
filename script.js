let data = JSON.parse(localStorage.getItem("peserta")) || [];

// ===== HELPER =====
function today() {
  return new Date().toISOString().split("T")[0];
}

function autoUjian(d) {
  if (d.tanggalUjian) {
    d.ujian = d.tanggalUjian <= today() ? "Sudah" : "Belum";
  }
}

// ===== RENDER =====
function render() {
  const search = searchInput.value.toLowerCase();
  const bayar = filterPembayaran.value;
  const ujian = filterUjian.value;

  let html = "";

  data.forEach((d, i) => {
    autoUjian(d);

    if ((!search || d.nama.toLowerCase().includes(search)) && (!bayar || d.pembayaran === bayar) && (!ujian || d.ujian === ujian)) {
      html += `
            <tr>
                <td>${i + 1}</td>
                <td>${d.nama}</td>
                <td>${d.instansi}</td>
                <td>${d.pelatihan}</td>
                <td>${d.tanggal || "-"}</td>

                <td><span class="badge ${d.pembayaran === "Lunas" ? "bg-success" : "bg-danger"}">${d.pembayaran}</span></td>

                <td>${d.invoice || "-"}</td>

                <td><span class="badge ${d.ujian === "Sudah" ? "bg-primary" : "bg-warning"}">${d.ujian}</span></td>

                <td>${d.tanggalUjian || "-"}</td>

                <td>
                    <button class="btn btn-sm btn-info" onclick="detail(${i})">
                        <i class="bi bi-eye"></i>
                    </button>

                    <button class="btn btn-sm btn-primary" onclick="edit(${i})">
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="btn btn-sm btn-danger" onclick="hapus(${i})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>`;
    }
  });

  tableBody.innerHTML = html;
  localStorage.setItem("peserta", JSON.stringify(data));
}

// ===== MODAL =====
function openAdd() {
  formPeserta.reset();
  editIndex.value = "";
  modalTitle.innerText = "Tambah Peserta";
  new bootstrap.Modal(formModal).show();
}

function edit(i) {
  let d = data[i];

  editIndex.value = i;
  modalTitle.innerText = "Edit Peserta";

  nama.value = d.nama;
  instansi.value = d.instansi;
  pelatihan.value = d.pelatihan;
  tanggal.value = d.tanggal;
  hp.value = d.hp;
  email.value = d.email;
  pembayaran.value = d.pembayaran;
  invoice.value = d.invoice;
  ujian.value = d.ujian;
  tanggalUjian.value = d.tanggalUjian;

  new bootstrap.Modal(formModal).show();
}

function detail(i) {
  let d = data[i];

  detailTable.innerHTML = `
<tr><th>Nama</th><td>${d.nama}</td></tr>
<tr><th>Instansi</th><td>${d.instansi}</td></tr>
<tr><th>Pelatihan</th><td>${d.pelatihan}</td></tr>
<tr><th>Tanggal Pelatihan</th><td>${d.tanggal}</td></tr>
<tr><th>No HP</th><td>${d.hp}</td></tr>
<tr><th>Email</th><td>${d.email}</td></tr>
<tr><th>Pembayaran</th><td>${d.pembayaran}</td></tr>
<tr><th>Invoice</th><td>${d.invoice}</td></tr>
<tr><th>Status Ujian</th><td>${d.ujian}</td></tr>
<tr><th>Tanggal Ujian</th><td>${d.tanggalUjian}</td></tr>
`;

  new bootstrap.Modal(detailModal).show();
}

// ===== CRUD =====
formPeserta.onsubmit = function (e) {
  e.preventDefault();

  let obj = {
    nama: nama.value,
    instansi: instansi.value,
    pelatihan: pelatihan.value,
    tanggal: tanggal.value,
    hp: hp.value,
    email: email.value,
    pembayaran: pembayaran.value,
    invoice: invoice.value,
    ujian: ujian.value,
    tanggalUjian: tanggalUjian.value,
  };

  if (editIndex.value === "") {
    data.push(obj);
  } else {
    data[editIndex.value] = obj;
  }

  localStorage.setItem("peserta", JSON.stringify(data));
  bootstrap.Modal.getInstance(formModal).hide();
  render();
};

function hapus(i) {
  if (confirm("Hapus data?")) {
    data.splice(i, 1);
    render();
  }
}

// ===== EVENT =====
searchInput.onkeyup = render;
filterPembayaran.onchange = render;
filterUjian.onchange = render;

render();

function toggleDark() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    darkBtn.innerHTML = '<i class="bi bi-sun"></i>';
  } else {
    localStorage.setItem("theme", "light");
    darkBtn.innerHTML = '<i class="bi bi-moon"></i>';
  }
}

// load saat buka halaman
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  darkBtn.innerHTML = '<i class="bi bi-sun"></i>';
}
