## SERA: EKOSISTEM PEMANTAUAN KESEHATAN REPRODUKSI PEREMPUAN BERBASIS WEARABLE BIOSENSOR DAN MACHINE LEARNING UNTUK MENDUKUNG KESADARAN TERHADAP PMOS

## BAB 1. PENDAHULUAN

## 1.1 Latar Belakang

Lebih dari 74 juta perempuan Indonesia berada dalam rentang usia reproduktif 15–49 tahun (BPS, 2026). Besarnya jumlah tersebut menempatkan kesehatan reproduksi perempuan sebagai isu yang tidak dapat dipandang sebelah mata, terlebih karena permasalahan pada sistem reproduksi dapat berkaitan dengan kondisi kesehatan lainnya, termasuk kesehatan metabolik. Salah satu gangguan yang mencerminkan keterkaitan tersebut adalah Polyendocrine Metabolic Ovarian Syndrome (PMOS), yang sebelumnya dikenal sebagai Polycystic Ovary Syndrome (PCOS), yaitu gangguan hormonal dan metabolik yang dapat memengaruhi kesehatan perempuan usia reproduktif. Menurut World Health Organization (WHO, 2026), kondisi yang sebelumnya dikenal sebagai PCOS diperkirakan dialami oleh 10–13% perempuan usia reproduktif di dunia, dengan hingga 70% kasus belum terdiagnosis. Kondisi ini tidak hanya berkaitan dengan ketidakteraturan menstruasi dan gangguan ovulasi, tetapi juga meningkatkan risiko gangguan metabolik, seperti resistensi insulin, diabetes melitus tipe 2, dan obesitas (Teede et al., 2023; WHO, 2026). Tingginya prevalensi dan dampak jangka panjang tersebut menunjukkan pentingnya peningkatan kesadaran serta pemantauan kesehatan perempuan secara berkelanjutan.

Selama ini, identifikasi PMOS dilakukan melalui evaluasi klinis berdasarkan kombinasi kriteria hormonal, klinis, dan pemeriksaan penunjang, sehingga pemantauannya tidak cukup hanya mengandalkan pencatatan menstruasi atau satu indikator fisiologis (Teede et al., 2023). Seiring perkembangan teknologi, wearable biosensor mulai dikembangkan untuk memantau biomarker hormonal secara noninvasif melalui keringat. Ye et al. (2023), misalnya, mengembangkan nanobiosensor untuk pemantauan estradiol, sementara penelitian lainnya mengeksplorasi pemantauan beberapa hormon reproduksi menggunakan perangkat wearable. Meskipun demikian, penggabungan data hormonal dengan indikator fisiologis serta informasi siklus menstruasi dan gejala pengguna masih membuka peluang pengembangan. Selain itu, data dari berbagai sumber memerlukan pengolahan terpadu agar dapat menghasilkan informasi yang lebih bermakna bagi pemantauan kesehatan perempuan.

Berdasarkan permasalahan tersebut, dikembangkan SERA (Smart Ecosystem for Reproductive Awareness), yaitu ekosistem pemantauan kesehatan perempuan yang mengintegrasikan wearable biosensor, smartwatch, dan aplikasi digital berbasis machine learning. Sistem ini menggabungkan data biomarker hormonal, indikator fisiologis, serta catatan siklus menstruasi dan gejala pengguna untuk dianalisis dalam mengenali pola perubahan kesehatan secara lebih menyeluruh dan


personal. Keterbaruan SERA terletak pada integrasi berbagai sumber data kesehatan dan penerapan machine learning untuk menganalisis pola tersebut dalam satu sistem pemantauan terpadu. SERA diharapkan dapat meningkatkan kesadaran pengguna terhadap perubahan kondisi kesehatannya serta mendorong konsultasi lebih lanjut dengan tenaga kesehatan. Sistem ini berfungsi sebagai sarana pemantauan pendukung dan bukan sebagai alat diagnosis PMOS.

## 1.2 Rumusan Masalah

Permasalahan pemantauan PMOS berkaitan dengan beragamnya indikator kesehatan yang perlu diperhatikan, sementara data hormonal, fisiologis, dan reproduksi belum tentu terintegrasi dalam satu sistem pemantauan. Oleh karena itu, diperlukan pengembangan sistem yang mampu menggabungkan dan menganalisis berbagai data tersebut. Berdasarkan permasalahan tersebut, rumusan masalah dalam gagasan ini adalah:

- 1. Bagaimana sistem kerja SERA dalam memantau kesehatan perempuan terkait PMOS?

- 2. Bagaimana integrasi data wearable biosensor, smartwatch, dan aplikasi digital?

- 3. Bagaimana penerapan machine learning dalam menganalisis pola perubahan kesehatan pengguna?

## 1.3 Manfaat

Kegiatan ini bertujuan untuk merumuskan konsep sistem pemantauan kesehatan perempuan berbasis integrasi wearable biosensor dan aplikasi digital serta mengomunikasikan gagasan tersebut melalui video konstruktif yang informatif dan mudah dipahami masyarakat.

## 1.4 Luaran yang Diharapkan

Luaran utama yang ditargetkan adalah video gagasan konstruktif yang memuat permasalahan PCOS, dasar ilmiah, konsep solusi, serta tahapan realisasi gagasan. Luaran lainnya disesuaikan dengan ketentuan resmi PKM-VGK tahun pelaksanaan.

Adapun luaran wajib PKM-VGK berupa:

- 1. Laporan kemajuan

- 2. Laporan akhir

- 3. Video YouTube

- 4. Akun media sosial

## BAB 2. GAGASAN

## 2.1 Polyendocrine Metabolic Ovarian Syndrome (PMOS)

Gangguan kesehatan yang berkaitan dengan sistem reproduksi dan hormonal pada perempuan selama usia reproduksi merupakan salah satu karakteristik Polyendocrine Metabolic Ovarian Syndrome (PMOS) atau yang sebelumnya


dikenal sebagai Polycystic Ovary Syndrom (PCOS). Kondisi ini dapat ditandai dengan adanya gangguan pada siklus menstruasi, masalah kesuburan, hingga kondisi fisiologis seperti jerawat (Forslund, 2026). PMOS juga berkaitan dengan penumpukan lemak yang ada di dalam organ tubuh yang dapat memicu peningkatan resistensi insulin dan hiperinsulinemia. Selain itu, kelebihan hormon androgen dan testosterone dalam tubuh juga dapat memperburuk kondisi PMOS. Perubahan kondisi yang dialami tiap individu dapat beragam, sehingga menjadikan pemantauan kesehatan penting untuk dilakukan secara berkala. Oleh karena itu, dibutuhkan pemantauan secara menyeluruh bagi perempuan. Pemantauan tersebut berfokus pada siklus menstruasi, indikator fisiologis, dan

gejala lain yang berkaitan dengan PMOS.

- 2.2 Wearable Biosensor dalam Pemantauan Kesehatan

Biosensor merupakan perangkat analitis yang mengombinasikan elemen biologis dengan transduser fisiokimia untuk mendeteksi perubahan biologis dan mengubahnya menjadi sinyal listrik (Mohankumar et al., 2021). Pengembangan teknologi ini menghasilkan Wearable biosensors (WBSs) yang dirancang agar dapat ditempelkan pada tubuh untuk memantau kesehatan secara berkala (Haleem et al., 2021). WBSs terhubung dengan jaringan Internet of Things (IoT) dan smartphone sehingga data dapat diterima secara real-time oleh pengguna (Bhatia et al., 2024).

Salah satu cairan biologis yang sangat potensial untuk wearable biosensor adalah keringat karena dapat dikumpulkan tanpa perlu mengambil darah. Keringat mengandung beberapa molikuler penting sehingga dapat digunakan untuk memantau hidrasi dan regulasi suhu tubuh (Mukherjee et al., 2025). WBSs dapat digunakan dalam pemantauan kesehatan perempuan melalui pengukuran pH, suhu, dan laju aliran pada keringat dan indikator lain seperti suhu tubuh, denyut nadi,

serta serta sensor gerak.

- 2.3 Digitalisasi dan Integrasi Data Kesehatan Perempuan

Digitalisasi dalam bidang kesehatan menekankan pemanfaatan teknologi yang luas bagi pasien, tenaga medis, dan sistem kesehatan secara menyeluruh. Sistem kesehatan digital memudahkan dalam membantu mendukung pengumpulan, pengelolaan, dan penyajian informasi kesehatan bagi penggunanya, sehingga pengguna dapat memantau kondisi tubuhnya secara berkala dan mandiri (Pamungkas & Solihin, 2025). Berdasarkan pengembangannya, aplikasi digital memiliki potensi yang besar untuk mengintegrasikan data dan informasi dari berbagai sumber kesehatan. Data yang didapat melalui wearable biosensors dapat dikombinasikan dengan catatan siklus menstruasi dan gejala yang dimasukkan oleh pengguna, sehingga aplikasi akan menampilkan berbagai informasi kesehatan yang berkaitan bagi pengguna

untuk pemantauan keluhan yang dirasakan. Oleh karena itu, aplikasi digital dapat


bermanfaat dalam membantu pengguna sebagai media pencatatan, serta sarana untuk mengenali pola perubahan kondisi kesehatannya (Pamungkas & Solihin, 2025).

## 2.4 Stakeholder Pendukung

Perwujuan gagasan PKM-VGK ini memerlukan dukungan dari pihak perguruan tinggi, ahli biomedis dan peneliti biosensor yang mendukung pengembangan alat serta validasi data sistem, dokter spesialis obstetri dan ginekologi sebagai pihak yang memberikan pertimbangan medis terkait indikator kesehatan perempuan dan PMOS, pengembang perangkat lunak dan industri alat kesehatan yang bertanggung jawab dalam integrasi data kesehatan, Kementerian Kesehatan sebagai regulator, UI/UX Designer, serta perempuan sebagai pengguna.

## 2.5 Smart Ecosystem for Reproductive Awareness (SERA)

Smart Ecosystem for Reproductive Awareness (SERA) merupakan sistem pemantauan kesehatan perempuan berbasis integrasi wearable biosensor dan aplikasi digital yang dikembangkan sebagai solusi untuk membantu pemantauan kondisi kesehatan, khususnya pada perempuan dengan risiko PMOS. Gagasan ini mengintegrasikan pengukuran biomarker dan indikator fisiologis melalui perangkat wearable biosensor dengan pencatatan siklus menstruasi serta gejala yang dialami pengguna melalui aplikasi digital.

Pengembangan Smart Ecosystem for Reproductive Awareness (SERA) diharapkan dapat memudahkan perempuan dalam memantau perubahan kondisi tubuh secara berkala melalui penyajian data yang terintegrasi. Selain membantu pengguna mengenali pola perubahan kesehatan, sistem ini juga dapat menyediakan riwayat pemantauan sebagai informasi pendukung ketika akan melakukan konsultasi dengan tenaga kesehatan.

## BAB 3. SKENARIO KONTEN

## 3.1 Sinopsis

Nadya (21), seorang mahasiswi yang aktif berkegiatan, mulai terganggu dengan jerawat yang terus muncul dan siklus menstruasi yang tidak teratur. Awalnya Nadya menganggap keluhan tersebut hanya akibat kelelahan dan stres karena tugas kuliah. Namun, keluhan yang berulang membuatnya cemas dan bingung harus mulai mencari tahu dari mana.

Saat membuka media sosial, Nadya menemukan video seorang edukator kesehatan, Kak Tia, yang membagikan pengalamannya memantau kondisi tubuh menggunakan SERA (Smart Ecosystem for Reproductive Awareness). Nadya tertarik, tetapi tidak langsung percaya. Ia mencari ulasan dokter untuk memahami cara kerja dan batasan perangkat tersebut, kemudian membeli SERA melalui marketplace resmi.
