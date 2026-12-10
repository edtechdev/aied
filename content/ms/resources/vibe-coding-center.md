---
title: "Pusat Vibe-Coding"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/vibe-coding-center"
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Panduan lapangan pendidik untuk membina laman web pendidikan statik dengan pembantu pengekodan AI: empat fail arahan Markdown untuk reka bentuk, keselamatan, privasi pelajar dan pembaikan, serta pustaka kemahiran sedia agen dan satu berkas boleh dimuat turun."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

**Pusat Vibe-Coding** ialah panduan lapangan percuma Miguel Guhlin untuk [[teacher-role|guru]] yang mahu [[vibe-coding|vibe-code]] laman pendidikan statik yang kecil dengan pembantu pengekodan AI — tiket keluar, kuiz, portfolio kelas — tanpa menghantar kunci API yang terdedah atau data pelajar bersamanya.

## Apa yang boleh anda lakukan dengannya

Empat fail arahan membawa panduan: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, dan panduan keempat yang lebih baharu, Vibe-Code Rescue, untuk menstabilkan projek yang terus rosak. Muat turunnya ke akar projek bersama `PROJECT_BRIEF.md` yang lengkap yang merekodkan apa yang anda bina dan siapa yang dilayaninya, kemudian minta pembantu itu membaca dan menggunakan keempat-empatnya; panduan itu menyatakan dengan jelas bahawa kehadiran bukan pengaktifan, jadi fail itu perlu dinamakan dalam permintaan. Panduan yang boleh dibaca menjelaskan setiap satu, termasuk panduan empat semakan sebelum berkongsi: kumpul lebih sedikit data pelajar, periksa kunci API yang terdedah, sesuaikan reka bentuk alat dengan tugas pembelajarannya, dan hasilkan semula serta baiki pepijat sebelum mempercayai pembaikan itu.

Di samping panduan itu terletak pustaka 25 kemahiran boleh guna semula yang meliputi aliran kerja pembelajaran, penulisan, bukti dan pembangunan aplikasi, masing-masing disediakan sebagai Markdown dengan prompt persediaan dan prompt penggunaan, serta lakaran konsep dan ilustrasi utama yang mencadangkan dan bukannya menyediakan aplikasi siap. Setiap kemahiran juga boleh dicipta dalam sesuatu projek sebagai kemahiran agen. Berkas lengkap itu mengandungi empat panduan pilihan, 29 fail kemahiran sedia agen termasuk panduan itu sendiri, fail rujukan dan asal-usul SecureVCC, contoh penunjuk untuk kedua-dua AGENTS.md dan CLAUDE.md, seni utama dan kedua-dua penjelas visual, serta sumber laman dengan skrip semakan sumber dan pembinaan semula. Manifes SHA-256 disertakan bersama muat turun, dan membaca tidak memerlukan akaun.

Halaman [contoh EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) pendamping menunjukkan hasilnya sebagai alat statik yang berfungsi dan bukannya tangkapan skrin: penjana tiket keluar yang menulis soalan pada aras Taksonomi SOLO yang dipilih, portfolio pelajar yang merupakan satu fail HTML di GitHub Pages, dan pustaka sumber pembangunan profesional yang boleh dicari, semuanya berjalan di pihak klien tanpa log masuk LMS.

## Untuk siapa ia

Guru dan [[learning-design|pereka pengajaran]] dalam [[k-12|K-12]] dan [[higher-ed|pendidikan tinggi]] yang boleh menerangkan alat yang mereka mahu dan sanggup menyemak apa yang dihasilkan pembantu itu. Ia juga sesuai untuk jabatan yang mahukan satu senarai semak bersama sebelum sesiapa menerbitkan alat untuk pelajar, dan untuk pensyarah yang mengajar [[ai-literacy|literasi AI]] melalui pembinaan dan bukannya melalui kritikan.

## Nota dan kaveat

Pusat itu panduan, bukan produk pematuhan: panduan pendidikan memisahkan perlindungan kejuruteraan daripada semakan undang-undang dan kebenaran sekolah, jadi semakan kejuruteraan tidak menggantikan mana-mana daripadanya. Panduan keselamatan meminta bukti sumber dan ujian sintetik yang selamat dan bukannya menganggap butang tersembunyi, log masuk yang berfungsi atau laporan pengimbas yang bersih sebagai bukti bahawa maklumat peribadi dilindungi. Membina semula halaman HTML yang diterbitkan memerlukan Python dan kebergantungan yang disenaraikan dalam `requirements.txt`, iaitu kebergantungan binaan dan bukan kebergantungan pelawat. Repositori itu berlesen MIT, manakala karya seni pihak ketiga dan projek yang dipautkan mengekalkan terma masing-masing, didokumenkan dalam `CREDITS.md`; laman itu mengkreditkan penghalusan reka bentuk kepada unslop oleh Damir Sokolovsky di bawah CC BY 4.0.
