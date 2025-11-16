// src/data/ikanLaut.js

// Impor 2 gambar lama
import clownfishImage from "../assets/images/ikan-badut.jpg";
import snapperImage from "../assets/images/kakap-merah.jpg";

// Impor 5 gambar baru
import tunaImage from "../assets/images/tuna.jpg";
import kerapuImage from "../assets/images/kerapu.jpg";
import cakalangImage from "../assets/images/cakalang.jpg";
import tenggiriImage from "../assets/images/tenggiri.jpg";
import hiuPausImage from "../assets/images/hiu-paus.jpg";

export const DataIkanLaut = {
  ikan: {
    ikan1: {
      id: 1,
      name: "Ikan Badut (Clownfish)",
      description:
        "Ikan Badut (Amphiprioninae) adalah ikan dari subfamili Pomacentridae. Mereka dikenal karena warnanya yang cerah (oranye, kuning, atau kemerahan) dengan garis-garis putih dan hidup bersimbiosis dengan anemon laut.",
      habitat: "Terumbu Karang & Anemon",
      characteristics: [
        "Warna oranye cerah bergaris putih",
        "Hidup bersimbiosis dengan anemon",
        "Mampu berganti jenis kelamin (hermaprodit)",
        "Perenang yang tidak terlalu lincah",
      ],
      image_url: clownfishImage,
    },
    ikan2: {
      id: 2,
      name: "Ikan Kakap Merah",
      description:
        "Ikan Kakap Merah (Lutjanus campechanus) adalah salah satu ikan konsumsi paling populer di perairan laut tropis. Ikan ini memiliki tubuh yang gempal dengan warna dominan kemerahan atau merah muda.",
      habitat: "Perairan Dalam & Karang",
      characteristics: [
        "Warna sisik kemerahan",
        "Ikan demersal (hidup di dasar)",
        "Populer sebagai ikan konsumsi",
        "Dapat tumbuh besar",
      ],
      image_url: snapperImage,
    },
    ikan3: {
      id: 3,
      name: "Ikan Tuna",
      description:
        "Ikan Tuna (Thunnus sp.) adalah ikan perenang cepat dan predator ulung di samudra terbuka. Dikenal secara komersial sebagai salah satu ikan tangkapan paling penting di dunia.",
      habitat: "Samudra Terbuka",
      characteristics: [
        "Perenang sangat cepat",
        "Tubuh berbentuk torpedo",
        "Daging berwarna merah (kaya mioglobin)",
        "Ikan komersial bernilai tinggi",
      ],
      image_url: tunaImage,
    },
    ikan4: {
      id: 4,
      name: "Ikan Kerapu",
      description:
        "Ikan Kerapu (Epinephelus sp.) adalah ikan predator yang hidup di terumbu karang. Mereka dikenal dengan mulutnya yang besar dan kemampuannya berkamuflase untuk menyergap mangsa.",
      habitat: "Terumbu Karang",
      characteristics: [
        "Predator penyergap",
        "Mulut dan kepala berukuran besar",
        "Sering ditemukan di dasar atau celah karang",
        "Ikan konsumsi premium",
      ],
      image_url: kerapuImage,
    },
    ikan5: {
      id: 5,
      name: "Ikan Cakalang",
      description:
        "Ikan Cakalang (Katsuwonus pelamis) adalah ikan yang masih berkerabat dengan tuna. Dikenal dengan garis-garis horizontal gelap di bagian perutnya dan sangat penting untuk industri ikan kaleng.",
      habitat: "Perairan Tropis",
      characteristics: [
        "Garis-garis gelap di perut",
        "Hidup bergerombol dalam jumlah besar",
        "Bahan baku utama ikan kaleng",
        "Penting untuk perikanan komersial",
      ],
      image_url: cakalangImage,
    },
    ikan6: {
      id: 6,
      name: "Ikan Tenggiri",
      description:
        "Ikan Tenggiri (Scomberomorus sp.) adalah ikan predator yang hidup di perairan pantai. Memiliki tubuh panjang, ramping, dan gigi yang sangat tajam. Sangat populer di Indonesia sebagai bahan baku pempek.",
      habitat: "Perairan Pantai",
      characteristics: [
        "Tubuh panjang dan ramping (torpedo)",
        "Gigi tajam",
        "Predator cepat",
        "Bahan baku pempek, siomay, kerupuk",
      ],
      image_url: tenggiriImage,
    },
    ikan7: {
      id: 7,
      name: "Hiu Paus",
      description:
        "Hiu Paus (Rhincodon typus) adalah ikan terbesar di dunia. Meskipun berukuran raksasa, ikan ini adalah pemakan plankton yang jinak dan sering ditemukan di perairan hangat Indonesia seperti di Gorontalo atau Cenderawasih.",
      habitat: "Samudra Hangat",
      characteristics: [
        "Ikan terbesar di dunia",
        "Pemakan plankton (filter feeder)",
        "Pola bintik-bintik unik di tubuhnya",
        "Jinak dan sering berinteraksi dengan penyelam",
      ],
      image_url: hiuPausImage,
    },
  },
};
