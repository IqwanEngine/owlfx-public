import {
  RoadtourStateData,
  IBRegionData,
  SetupProofItem,
  TraderTestimonial,
  CommunityLinks,
  AlgoMetric,
  LiveEventAlertData,
  SiteContent,
} from "../types";

export const INITIAL_LIVE_EVENT_ALERTS: LiveEventAlertData[] = [];

export const INITIAL_LIVE_EVENT_ALERT: LiveEventAlertData | null = null;

export const INITIAL_SITE_CONTENT: SiteContent = {
  heroHeadline: "GERBANG EKOSISTEM TRADING INSTITUSI NO. 1 ASIA TENGGARA",
  heroSubheadline:
    "Memperkasakan komuniti pedagang dengan algoritma kuantitatif berprestasi tinggi, infrastruktur Introducing Broker bertaraf antarabangsa, dan program jelajah edukasi berimpak di seluruh Malaysia.",
  roadtourTagline:
    "Siri Jelajah 14 Negeri: Mempertemukan Pedagang Runcit & Rangkaian Pembiayaan Institusi",
  algoTagline:
    "Teknologi Algoritma Pintar: Penunjuk Arah & Zon Kecairan Pasaran Tanpa Emosi",
};

export const INITIAL_COMMUNITY_LINKS: CommunityLinks = {
  telegramVip: "https://t.me/OWLfxPublicChannel",
  whatsAppCareline:
    "http://wasap.my/+60102263677/(Website)Hai,%20saya%20nak%20tahu%20lebih%20mendalam%20tentang%20OWLFX",
  tiktok: "https://www.tiktok.com/@wan.owlfx",
  youtube: "https://www.youtube.com/@owlfx.official",
  instagram: "https://www.instagram.com/wan.owlfx",
};

export const INITIAL_ROADTOUR_1_STATES: RoadtourStateData[] = [
  {
    id: "kuala-lumpur",
    name: "Kuala Lumpur",
    code: "KUL",
    zone: "Tengah",
    hotel: "Grand Ballroom, Mandarin Oriental Kuala Lumpur",
    date: "01 - 02 Mac 2026",
    attendees: "300+ Traders",
    status: "completed",
    highlight:
      "Sesi Tertutup Pembiayaan Akaun Institusi & Pelancaran Modul IB Platinum",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-23_at_09.55.27.jpg?v=1781330207&width=900",
    gallery: [
      {
        url: "https://i.imgur.com/DQ5zaFU.jpg",
        caption:
          "Majlis gilang-gemilang di Mandarin Oriental KL bersama rakan pelaburan.",
      },
      {
        url: "https://i.imgur.com/Whq4Ltz.jpg",
        caption:
          "Sesi menandatangani memorandum persefahaman IB bersama institusi antarabangsa.",
      },
      {
        url: "https://i.imgur.com/aCQ6hLX.jpg",
        caption:
          "300+ Traders elit menghadiri sesi penerangan strategi kuantitatif.",
      },
    ],
  },
  {
    id: "selangor",
    name: "Selangor",
    code: "SGR",
    zone: "Tengah",
    hotel: "Grand Lagoon Ballroom, Sunway Resort Hotel",
    date: "22 - 23 Februari 2026",
    attendees: "80+ Traders",
    status: "completed",
    highlight:
      "Konvensyen Tahunan Quantitative Trading Summit & IB Recognition Gala",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.57_2_280706c2-5d7d-4286-9bc2-e3a8d8b6e18f.jpg?v=1778819928&width=900",
    gallery: [
      {
        url: "https://i.imgur.com/DQ5zaFU.jpg",
        caption: "680+ peserta memenuhi auditorium Sunway Resort Hotel.",
      },
      {
        url: "https://i.imgur.com/Whq4Ltz.jpg",
        caption: "Tayangan algoritma multi-timeframe live latency under 12ms.",
      },
      {
        url: "https://i.imgur.com/aCQ6hLX.jpg",
        caption: "Sesi 'Breakout Rooms' bersama Master IB OWLFX.",
      },
    ],
  },
  {
    id: "johor",
    name: "Johor",
    code: "JHR",
    zone: "Selatan",
    hotel: "Royal Ballroom, Thistle Hotel Johor Bahru",
    date: "28 - 29 Januari 2026",
    attendees: "100+ Traders",
    status: "completed",
    highlight:
      "Sesi Masterclass Institutional Order Flow & Algorithmic Scalping",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.58_2_1d2b6890-d74d-4eed-a575-06d8bf5a5559.jpg?v=1778819895&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Dewan utama Thistle JB bergema dengan kehadiran 410+ komuniti selatan.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Demonstrasi setup Order Block & Liquidity Pool pada carta TradingView.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Pemberian rebat tunai eksklusif dan cabutan bertuah trading capital.",
      },
    ],
  },
  {
    id: "pulau-pinang",
    name: "Pulau Pinang",
    code: "PNG",
    zone: "Utara",
    hotel: "Grand Ballroom, Eastern & Oriental (E&O) Hotel Penang",
    date: "10 - 11 Februari 2026",
    attendees: "40+ Traders",
    status: "completed",
    highlight:
      "Pelancaran Valetax MIB Node & Sistem Pengagihan Rebat Automatik",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.58_ef864d9e-f6a5-4956-88e4-6850fe995626.jpg?v=1778819877&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Majlis Makan Malam Berprestij & Roadtour Wilayah Utara di E&O Penang.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Perbincangan meja bulat antara IB terkemuka zon Utara bersama Founder.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption: "Sesi foto rasmi delegasi traders kuantitatif Pulau Pinang.",
      },
    ],
  },
  {
    id: "perak",
    name: "Perak",
    code: "PRK",
    zone: "Utara",
    hotel: "The Grand Ballroom, WEIL Hotel Ipoh",
    date: "03 Mei 2026",
    attendees: "40+ Traders",
    status: "completed",
    highlight:
      "Bengkel Algoritma Lanjutan & Transformasi IB Tempatan Menjadi Agensi Global",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-23_at_09.55.25.jpg?v=1781329626&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Dewan WEIL Hotel Ipoh dipenuhi barisan pemimpin komuniti Perak.",
      },
    ],
  },
  {
    id: "kedah",
    name: "Kedah",
    code: "KDH",
    zone: "Utara",
    hotel: "Grand Ballroom, Grand Alora Hotel Alor Setar",
    date: "17 Mei 2026",
    attendees: "30+ Traders",
    status: "completed",
    highlight:
      "Sesi Pemantapan Mentaliti Trader Kuantitatif & Disiplin Execution",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.59.jpg?v=1778818652&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption: "Perkongsian berwibawa di Grand Alora Hotel Alor Setar.",
      },
    ],
  },
  {
    id: "melaka",
    name: "Melaka",
    code: "MLK",
    zone: "Selatan",
    hotel: "Grand Ballroom, Hatten Hotel Melaka",
    date: "08 April 2026",
    attendees: "60+ Traders",
    status: "completed",
    highlight:
      "Sinergi Komuniti Trader Bersepadu Zon Selatan & Agihan Rebat Harian",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.59_3.jpg?v=1778818540&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Hatten Hotel Melaka mengumpulkan ratusan trader pelbagai latar belakang.",
      },
    ],
  },
  {
    id: "negeri-sembilan",
    name: "Negeri Sembilan",
    code: "NSE",
    zone: "Selatan",
    hotel: "Seremban Grand Hall, Royale Chulan Seremban",
    date: "19 April 2026",
    attendees: "30+ Traders",
    status: "completed",
    highlight:
      "Sesi Praktikal OWL ALGO Live Scanner & Pemilihan Pair Volatiliti Tinggi",
    coverImage:
      "https://owlfx.online/cdn/shop/files/photo_2026-06-17_09.51.21.jpg?v=1781661132&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption: "Sesi bimbingan 1-on-1 bersama jurulatih teknikal Seremban.",
      },
    ],
  },
  {
    id: "pahang",
    name: "Pahang",
    code: "PHG",
    zone: "Pantai Timur",
    hotel: "Grand Ballroom, The Zenith Hotel Kuantan",
    date: "25 Mac 2026",
    attendees: "40+ Traders",
    status: "completed",
    highlight: "Bedah Analisis Struktur Pasaran Pasca-NFP & Pengoptimuman Lot",
    coverImage: "https://i.imgur.com/mPkSU5x.jpeg",
    gallery: [
      {
        url: "https://i.imgur.com/Whq4Ltz.jpeg",
        caption:
          "Peserta Pahang tekun meneliti carta unjuran volatiliti pasaran.",
      },
    ],
  },
  {
    id: "terengganu",
    name: "Terengganu",
    code: "TRG",
    zone: "Pantai Timur",
    hotel: "Convention Hall, Duyong Marina & Resort Kuala Terengganu",
    date: "15 Mac 2026",
    attendees: "30+ Traders",
    status: "completed",
    highlight:
      "Bengkel Formula Pengurusan Modal Kuantitatif & Sistem Rebat Pantas",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.57.jpg?v=1778819909&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Suasana Duyong Marina Resort dipenuhi usahawan dagangan Terengganu.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Pemberian kit eksklusif trader dan perkongsian rahsia lot sizing.",
      },
    ],
  },
  {
    id: "kelantan",
    name: "Kelantan",
    code: "KEL",
    zone: "Pantai Timur",
    hotel: "Grand Ballroom, Hotel Perdana Kota Bharu",
    date: "14 - 15 Januari 2026",
    attendees: "30+ Traders",
    status: "completed",
    highlight: "Pelancaran Kod Kuantitatif OWL ALGO & Sesi Live Analysis Gold",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.57_3.jpg?v=1778818675&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Suasana Grand Ballroom Hotel Perdana dipenuhi 340+ peserta dari seluruh Kelantan.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Sesi pembentangan Quantitative Risk Engine oleh Senior Lead Analyst.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Sesi Q&A intensif & bedah setup live market XAUUSD bersama komuniti.",
      },
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Penyerahan cenderahati rasmi OWLFX Gold Pin & sijil pentauliahan peserta.",
      },
    ],
  },
  {
    id: "perlis",
    name: "Perlis",
    code: "PLS",
    zone: "Utara",
    hotel: "Putra Ballroom, Putra Regency Hotel Kangar",
    date: "28 Mei 2026",
    attendees: "30+ Traders",
    status: "completed",
    highlight:
      "Meraikan Komuniti Utara & Penyusunan Struktur Akaun Trading Berskala",
    coverImage: "https://i.imgur.com/BcZZ0rU.jpeg",
    gallery: [
      {
        url: "https://i.imgur.com/aCQ6hLX.jpeg?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Komuniti Perlis menyambut mesra ketibaan delegasi rasmi OWLFX.",
      },
    ],
  },
  {
    id: "sabah",
    name: "Sabah",
    code: "SBH",
    zone: "Borneo",
    hotel: "Grand Ballroom, Le Méridien Kota Kinabalu",
    date: "12 - 13 Jun 2026",
    attendees: "Sasaran 400 Peserta (Pendaftaran Dibuka)",
    status: "upcoming",
    highlight:
      "Borneo Institutional Trading Symposium & Pelancaran Hub Komuniti Sabah",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-11_at_01.06.56_ceacde49-47b1-4183-97f5-0a81e8020125.jpg?v=1778818388&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Pratonton venue rasmi Le Méridien Kota Kinabalu bagi acara Jun 2026.",
      },
    ],
  },
  {
    id: "sarawak",
    name: "Sarawak",
    code: "SWK",
    zone: "Borneo",
    hotel: "Colosseum Ballroom, Pullman Hotel Kuching",
    date: "26 - 27 Jun 2026",
    attendees: "Sasaran 450 Peserta (Pendaftaran Dibuka)",
    status: "upcoming",
    highlight:
      "Siri Kemuncak Jelajah Borneo & Pengumuman Dana Padanan IB Wilayah",
    coverImage:
      "https://owlfx.online/cdn/shop/files/WhatsApp_Image_2026-05-23_at_09.55.24.jpg?v=1781328629&width=900",
    gallery: [
      {
        url: "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=1000&q=80",
        caption:
          "Pratonton venue Pullman Kuching yang bakal menempatkan 450 usahawan dagangan.",
      },
    ],
  },
];

export const INITIAL_ROADTOUR_2_STATES: RoadtourStateData[] = [
  {
    id: "selangor",
    name: "Selangor",
    code: "SGR",
    zone: "Tengah",
    hotel: "Grand Lagoon Ballroom, Sunway Resort Hotel",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 500+ Pedagang",
    status: "coming_soon",
    highlight:
      "Siri Jelajah Roadtour 2.0: Pelancaran Ekosistem Algoritma & Rangkaian Pembiayaan Institusi",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "pulau-pinang",
    name: "Pulau Pinang",
    code: "PNG",
    zone: "Utara",
    hotel: "Grand Ballroom, Eastern & Oriental (E&O) Hotel Penang",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 350+ Pedagang",
    status: "coming_soon",
    highlight:
      "Siri Jelajah Wilayah Utara: Bedah Strategi Liquidity Pool & Node Agihan Rebat Terkini",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "perak",
    name: "Perak",
    code: "PRK",
    zone: "Utara",
    hotel: "The Grand Ballroom, WEIL Hotel Ipoh",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 300+ Pedagang",
    status: "coming_soon",
    highlight:
      "Sesi Lanjutan Algoritma Kuantitatif & Pembangunan Komuniti Trader Berdikari",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "kedah",
    name: "Kedah",
    code: "KDH",
    zone: "Utara",
    hotel: "Grand Ballroom, Grand Alora Hotel Alor Setar",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 250+ Pedagang",
    status: "coming_soon",
    highlight: "Pemerkasaan Disiplin Eksekusi & Pengurusan Risiko Tanpa Emosi",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "kuala-lumpur",
    name: "Kuala Lumpur",
    code: "KUL",
    zone: "Tengah",
    hotel: "Grand Ballroom, Mandarin Oriental Kuala Lumpur",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 600+ Pedagang VIP",
    status: "coming_soon",
    highlight:
      "Kemuncak Siri 2.0 Wilayah Persekutuan: Majlis Pengiktirafan Master IB & Dana Padanan Institusi",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "johor",
    name: "Johor",
    code: "JHR",
    zone: "Selatan",
    hotel: "Royal Ballroom, Thistle Hotel Johor Bahru",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 450+ Pedagang",
    status: "coming_soon",
    highlight:
      "Hub Dagangan Selatan: Integrasi Model Kuantitatif & Pertemuan Elit Pelabur Antarabangsa",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "pahang",
    name: "Pahang",
    code: "PHG",
    zone: "Pantai Timur",
    hotel: "Grand Ballroom, The Zenith Hotel Kuantan",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 300+ Pedagang",
    status: "coming_soon",
    highlight:
      "Bengkel Analisis Volatiliti Pasaran & Pengoptimuman Lot Komuniti Pantai Timur",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "terengganu",
    name: "Terengganu",
    code: "TRG",
    zone: "Pantai Timur",
    hotel: "Convention Hall, Duyong Marina & Resort Kuala Terengganu",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 250+ Pedagang",
    status: "coming_soon",
    highlight:
      "Sinergi Keusahawanan Trading & Formula Pengurusan Modal Kuantitatif",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "kelantan",
    name: "Kelantan",
    code: "KEL",
    zone: "Pantai Timur",
    hotel: "Grand Ballroom, Hotel Perdana Kota Bharu",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 350+ Pedagang",
    status: "coming_soon",
    highlight:
      "Sesi Live Analysis Komuniti Serambi & Penyelarasan Sistem Rebat Automatik",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "melaka",
    name: "Melaka",
    code: "MLK",
    zone: "Selatan",
    hotel: "Grand Ballroom, Hatten Hotel Melaka",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 250+ Pedagang",
    status: "coming_soon",
    highlight: "Jalinan Rakan Niaga IB & Penstrukturan Akaun Dagangan Berskala",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "negeri-sembilan",
    name: "Negeri Sembilan",
    code: "NSE",
    zone: "Selatan",
    hotel: "Seremban Grand Hall, Royale Chulan Seremban",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 250+ Pedagang",
    status: "coming_soon",
    highlight:
      "Bengkel Amali Scanner Algoritma & Pendedahan Setup Berketepatan Tinggi",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "sabah",
    name: "Sabah",
    code: "SBH",
    zone: "Borneo",
    hotel: "Grand Ballroom, Le Méridien Kota Kinabalu",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 400+ Pedagang",
    status: "coming_soon",
    highlight:
      "Simposium Institusi Borneo: Pelancaran Hab Pembelajaran & Hub Komuniti Sabah",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "sarawak",
    name: "Sarawak",
    code: "SWK",
    zone: "Borneo",
    hotel: "Colosseum Ballroom, Pullman Hotel Kuching",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 450+ Pedagang",
    status: "coming_soon",
    highlight: "Siri Kemuncak Jelajah Borneo & Inisiatif Dana Padanan Wilayah",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
  {
    id: "perlis",
    name: "Perlis",
    code: "PLS",
    zone: "Utara",
    hotel: "Putra Ballroom, Putra Regency Hotel Kangar",
    date: "Akan Diumumkan 2026",
    attendees: "Sasaran 200+ Pedagang",
    status: "coming_soon",
    highlight:
      "Pertemuan Mesra Komuniti Perlis & Bimbingan Pengurusan Risiko Berstruktur",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    gallery: [],
    version: "2.0",
  },
];

export const INITIAL_ROADTOUR_STATES: RoadtourStateData[] =
  INITIAL_ROADTOUR_2_STATES;

export const IB_REGIONS_DATA: Record<"MY" | "ID", IBRegionData> = {
  MY: {
    id: "MY",
    region: "MY",
    title: "Program Pembangunan IB Wilayah Malaysia",
    badge: "🇲🇾 Rasmi Malaysia Ecosystem",
    description:
      "Infrastruktur sokongan Introducing Broker (IB) paling komprehensif di Malaysia. Akses kepada sistem agihan komisen berbilang lapisan, rebat tunai automatik, sistem CRM trader, dan bantuan latihan fizikal di 14 negeri.",
    coverImage: "https://i.imgur.com/aCQ6hLX.jpg",
    registrationUrl: "/my/ib_development",
    registerLink: "/my/ib_development",
    buttonText: "Daftar IB Malaysia",
    stats: {
      activeIB: "100+ IB",
      totalVolume: "$18.4M+ Lot Sebulan",
      monthlyRebate: "RM 1,250,000+",
      tierCommission: "Hingga $15 / Lot",
    },
    albumImages: [
      {
        id: "my-act-1",
        url: "https://i.imgur.com/dz1wYRT.jpg",
        caption: "Bengkel Pemantapan Kepimpinan IB Kebangsaan — KLCC",
      },
      {
        id: "my-act-2",
        url: "https://i.imgur.com/Zne4BXm.jpg",
        caption: "Dinner Pengiktirafan IB Platinum & Diamond — Grand Hyatt KL",
      },
      {
        id: "my-act-3",
        url: "https://i.imgur.com/WR4jSzv.jpg",
        caption:
          "Kit Rasmi & Merchandise Korporat OWLFX Exclusive — HQ Bangsar South",
      },
      {
        id: "my-act-4",
        url: "https://i.imgur.com/kICBFpB.jpg",
        caption: "Sesi Inkubator IB Wilayah & Geran Pemasaran — Cyberjaya Hub",
      },
    ],
    activities: [
      {
        id: "my-act-1",
        title: "Bengkel Pemantapan Kepimpinan IB Kebangsaan",
        date: "Februari 2026",
        location: "Kuala Lumpur Convention Centre (KLCC)",
        category: "Workshop",
        imageUrl: "https://i.imgur.com/dz1wYRT.jpg",
        url: "https://i.imgur.com/dz1wYRT.jpg",
        caption: "Bengkel Pemantapan Kepimpinan IB Kebangsaan — KLCC",
        description:
          "Latihan intensif pembinaan rangkaian trader, pematuhan pengawalseliaan, dan strategi pengoptimuman saluran rebat terus.",
      },
      {
        id: "my-act-2",
        title: "Dinner Pengiktirafan IB Platinum & Diamond",
        date: "Mac 2026",
        location: "Grand Hyatt Kuala Lumpur",
        category: "Dinner",
        imageUrl: "https://i.imgur.com/WR4jSzv.jpg",
        url: "https://i.imgur.com/WR4jSzv.jpg",
        caption: "Dinner Pengiktirafan IB Platinum & Diamond — Grand Hyatt KL",
        description:
          "Malam anugerah gilang-gemilang meraikan pencapaian cemerlang IB bernilai jutaan dolar berserta trofi bersadur emas.",
      },
      {
        id: "my-act-3",
        title: "Kit Rasmi & Merchandise Korporat OWLFX Exclusive",
        date: "Sepanjang Musim 2026",
        location: "Ibu Pejabat OWLFX Bangsar South",
        category: "Merchandise",
        imageUrl: "https://i.imgur.com/kICBFpB.jpg",
        url: "https://i.imgur.com/kICBFpB.jpg",
        caption:
          "Kit Rasmi & Merchandise Korporat OWLFX Exclusive — HQ Bangsar South",
        description:
          "Set merchandise premium terdiri daripada Exclusive Polo Embroidery, Gold Metal Card, Leather Portfolio, dan Custom Cold Ledger.",
      },
      {
        id: "my-act-4",
        title: "Sesi Inkubator IB Wilayah & Geran Pemasaran",
        date: "Januari 2026",
        location: "Cyberjaya Innovation Hub",
        category: "Leadership",
        imageUrl: "https://i.imgur.com/kICBFpB.jpg",
        url: "https://i.imgur.com/kICBFpB.jpg",
        caption: "Sesi Inkubator IB Wilayah & Geran Pemasaran — Cyberjaya Hub",
        description:
          "Peruntukan geran pemasaran berstruktur dan penyediaan fasiliti dewan seminar secara percuma untuk IB aktif.",
      },
    ],
  },
  ID: {
    id: "ID",
    region: "ID",
    title: "Program Pengembangan IB Wilayah Indonesia",
    badge: "🇮🇩 Resmi Indonesia Ecosystem",
    description:
      "Inisiatif strategis ekspansi pasar Nusantara untuk para Introducing Broker dan pengelola komunitas trading di Indonesia. Didukung oleh integrasi deposit lokal kilat, komisi tertinggi, dan program edukasi terstruktur.",
    coverImage: "https://i.imgur.com/gjUvrHK.jpeg",
    registrationUrl: "/id/ib_development",
    registerLink: "/id/ib_development",
    buttonText: "Daftar IB Indonesia",
    stats: {
      activeIB: "280+ Mitra IB Nusantara",
      totalVolume: "$12.8M+ Volume Bulanan",
      monthlyRebate: "Rp 3.8 Miliar+",
      tierCommission: "Hingga $16 / Lot",
    },
    albumImages: [
      {
        id: "id-act-1",
        url: "https://i.imgur.com/2dlBSD2.jpeg",
        caption:
          "Workshop Master IB & Edukasi Finansial Jakarta — The Ritz-Carlton Jakarta, Mega Kuningan",
      },
      {
        id: "id-act-2",
        url: "https://i.imgur.com/C9ZbrMs.jpeg",
        caption: "Pelajari Teknik Trading Sebenar — Vasa Hotel Surabaya",
      },
      {
        id: "id-act-3",
        url: "https://i.imgur.com/FAgoayr.jpeg",
        caption:
          "Official Swag Bag & Welcome Kit Garuda Trader — Jakarta Hub & Bali Branch",
      },
      {
        id: "id-act-4",
        url: "https://i.imgur.com/gjUvrHK.jpeg",
        caption:
          "Roadshow Edukasi Finansial Bandung & Medan — Grand Mercure Bandung Setiabudi",
      },
    ],
    activities: [
      {
        id: "id-act-1",
        title: "Workshop Master IB & Edukasi Finansial Jakarta",
        date: "Januari 2026",
        location: "The Ritz-Carlton Jakarta, Mega Kuningan",
        category: "Workshop",
        imageUrl: "https://i.imgur.com/2dlBSD2.jpeg",
        url: "https://i.imgur.com/2dlBSD2.jpeg",
        caption:
          "Workshop Master IB & Edukasi Finansial Jakarta — The Ritz-Carlton Mega Kuningan",
        description:
          "Pelatihan pembentukan agensi IB profesional dan pemanfaatan sistem dashboard analitik MIB.",
      },
      {
        id: "id-act-2",
        title: "Pelajari Teknik Trading Sebenar",
        date: "Februari 2026",
        location: "Vasa Hotel Surabaya",
        category: "Student",
        imageUrl: "https://i.imgur.com/C9ZbrMs.jpeg",
        url: "https://i.imgur.com/C9ZbrMs.jpeg",
        caption: "Pelajari Teknik Trading Sebenar — Vasa Hotel Surabaya",
        description:
          "Perayaan pencapaian likuiditas trading dan penyerahan penghargaan IB Teladan Indonesia 2026.",
      },
      {
        id: "id-act-3",
        title: "Official Swag Bag & Welcome Kit Garuda Trader",
        date: "Sepanjang Musim 2026",
        location: "Jakarta Hub & Bali Branch",
        category: "Merchandise",
        imageUrl: "https://i.imgur.com/FAgoayr.jpeg",
        url: "https://i.imgur.com/FAgoayr.jpeg",
        caption:
          "Official Swag Bag & Welcome Kit Garuda Trader — Jakarta Hub & Bali Branch",
        description:
          "Paket selamat datang eksklusif berupa Jaket Bomber Eksklusif OWLFX, Pin Emas 24K, dan Hard Drive materi analitik.",
      },
      {
        id: "id-act-4",
        title: "Roadshow Edukasi Finansial Bandung & Medan",
        date: "Maret 2026",
        location: "Grand Mercure Bandung Setiabudi",
        category: "Leadership",
        imageUrl: "https://i.imgur.com/gjUvrHK.jpeg",
        url: "https://i.imgur.com/gjUvrHK.jpeg",
        caption:
          "Roadshow Edukasi Finansial Bandung & Medan — Grand Mercure Bandung Setiabudi",
        description:
          "Penyelarasan strategi mitigasi risiko bagi komunitas trader ritel agar bertumbuh secara berkesinambungan.",
      },
    ],
  },
};

export const INITIAL_SETUP_PROOFS: SetupProofItem[] = [
  {
    id: "setup-1",
    pair: "XAUUSD (GOLD)",
    type: "BUY",
    gainPips: "+480 Pips",
    rrRatio: "1 : 4.8",
    date: "03 Mac 2026",
    imageUrl: "https://i.imgur.com/nmDGV9c.png",
    chartDescription:
      "Liquidity Sweep di bawah zon H4 Order Block 2845.00 diikuti pengesahan volum kuantitatif OWL ALGO.",
  },
  {
    id: "setup-2",
    pair: "XAUUSD (GOLD)",
    type: "SELL",
    gainPips: "+135 Pips",
    rrRatio: "1 : 3.6",
    date: "28 Februari 2026",
    imageUrl: "https://i.imgur.com/wTnZnSl.jpeg",
    chartDescription:
      "Bearish Fair Value Gap mitigation pada pembukaan London Session, sasaran Liquidity Low tercapai tepat.",
  },
  {
    id: "setup-3",
    pair: "BTCUSD",
    type: "BUY",
    gainPips: "+4,200 Pips",
    rrRatio: "1 : 5.2",
    date: "25 Februari 2026",
    imageUrl: "https://i.imgur.com/5D8fnft.png",
    chartDescription:
      "Break of Structure (BOS) berserta petunjuk Bullish Confirmation Matrix dari algoritma OWL FX.",
  },
  {
    id: "setup-4",
    pair: "NAS100 (US TECH)",
    type: "SELL",
    gainPips: "+320 Pips",
    rrRatio: "1 : 3.8",
    date: "21 Februari 2026",
    imageUrl:
      "https://lh3.googleusercontent.com/rd-d/ALs6j_EiGMKhiZdiG4boktvHWgFRufcVRl7WPlADXGcUfT1SZhnIMGxWzVRBoYM_i95HqtqzCd8Nm9S0ZmMoVeVdJSUohMm9ajOjAlC7mGt9jqEj3mGGOWBIxqB1pntNh1TivRpa_q9vlsXdhukTi3uMTML9JEJ2HbX-hAPXvP-Tr_N2Y4eT84V-ImVwqXxKoUAY3iZR5MXmHI-zBdFRsuTPV9rH2N0RQ_5cNSXbLugkVGZY8BE5p5_qxbT1jO4jBkZ1-jFygquhfr3yVBE4IMlwPIcVhS55eelNFe3gpjmjG9N5aXivQ1a1HQU6DROrVYIiZwByMwWaCqr_eQNu_whaYg-bEX-3Rw8EDriSfuYwcDhXu-MssFy92JgVuSpw_PZHy9nCnb0qU-p6_LN-eMSvnpCv9vJH84XcBkvGgYHQ6m6taqfijyIqp3UXImlyEeGooWjZJd_-oXPuuybCg6kNMnHqWXkZi50lUenMWdMpx0idV4qo1pbSOOfIgDGt2qnjpsj6s5Tg7J-TvqiW5hM1glEL9KvwDRo461WAOvypHrmfAoYgpz_xB8na4h-3Vv69j06594kWs3PvxCRfrpmBzVfPncxNpLmAITTUXpDV-aVZ7H7sjmrpuDQMcEyXqkk1ruluH4c3kD2JSFxlGjFfUEUrRkLkj90h8o2Cb3wEF_kcDod48OT969ez1VNEYnOZPiplupq9ynj9K5ltOr2BCQ3pwKkJg3Yzp2RWaGtSsR3MZuAFrtZscfBaJOW63qb7ugY0t6uKlyjD5tcT2kfoziaiMmRmOm5QGA6LLUqEO9VOcJOvXT0EqkPoeI-L28qHVNeklNyxun2HrNYM-qYV7oanUh8eIExbOAI4j25iLcL-q5Ej_pkA76KTe6bI0ELwjvtkDkv_iKkqU6uEUjMb7wRwMoRlaoE7ZQ2_KvFvYSuowaDhTmqZGl596Drb6HF0nSOnNxGXgZ8x4OIHhUkqAV_xnVIMf85IppfPtdHPRAPj9XrR91n9a2IhohEjA3CkCTZANdbzwZ9KCx_YlbfxVvC68o9F314JkHnQI1z9rfMUUyMoLWWUyE_FWN0wX41XXeFs9lBC1n1ep4UhrA74tDMLmDPlOqcf46ITGqm3uVojnuAczsaYLS5QiNVHIljy6UC4QURju-E=w1920-h911?auditContext=prefetch?auto=format&fit=crop&w=900&q=80",
    chartDescription:
      "Rejection di premium zone harian semasa pengumuman data CPI, TP3 cecah sasaran dalam tempoh 4 jam.",
  },
];

export const INITIAL_TESTIMONIALS: TraderTestimonial[] = [
  {
    id: "test-1",
    name: "Mr Cepris.",
    role: "Full-Time Trader & IB Lead",
    location: "Kuala Lumpur, MY",
    rating: 5,
    avatar:
      "https://brocepris.com/cdn/shop/files/photo_2026-07-17_23.20.10.jpg?v=1784301644&width=1200",
    profit: "Private",
    comment:
      "Sistem self-rebate OWLFX sangat telus. Setiap pusingan lot yang saya dan anak buah dagangkan terus dikreditkan tanpa sebarang kelewatan. Ditambah pula dengan ketepatan zon OWL ALGO yang mengurangkan 'emotional trading'.",
    verifiedBadge: true,
  },
  {
    id: "test-2",
    name: "Bambang Wicaksono",
    role: "Komunitas Trader Garuda",
    location: "Surabaya, ID",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    profit: "Private",
    comment:
      "Sebagai IB yang mengelola ratusan member di Jawa Timur, dukungan material workshop dan kecepatan penarikan rebat dari akun trading di bawah naungan OWLFX adalah yang terbaik yang pernah saya rasakan.",
    verifiedBadge: true,
  },
  {
    id: "test-3",
    name: "Dr. Azlan Shah",
    role: "Part-time Swing Trader",
    location: "Kelantan, MY",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    profit: "+$18,900 YTD",
    comment:
      "Saya hadir ke Roadtour Kota Bharu di Hotel Perdana bulan lepas. Penerangan risk management blueprint betul-betul membuka mata. Drawdown akaun saya kini terkawal di bawah 5%!",
    verifiedBadge: true,
  },
  {
    id: "test-4",
    name: "Hj. Razif Harun",
    role: "Senior Algorithmic Trader",
    location: "Pulau Pinang, MY",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    profit: "+$42,100 YTD",
    comment:
      "Gabungan indicator TradingView OWL ALGO dengan disiplin stop-loss institusi membolehkan saya mengekalkan winrate purata 82% untuk 6 bulan berturut-turut.",
    verifiedBadge: true,
  },
];

export const ALGO_BACKTEST_METRICS: AlgoMetric[] = [
  {
    pair: "XAUUSD (GOLD)",
    timeframe: "H1",
    winrate: "84.2%",
    profitFactor: "2.86",
    avgRR: "1 : 3.4",
    maxDrawdown: "4.1%",
    totalTrades: "520",
  },
  {
    pair: "EURUSD",
    timeframe: "M15",
    winrate: "81.8%",
    profitFactor: "2.45",
    avgRR: "1 : 2.9",
    maxDrawdown: "3.2%",
    totalTrades: "430",
  },
  {
    pair: "NAS100",
    timeframe: "H1",
    winrate: "83.5%",
    profitFactor: "3.12",
    avgRR: "1 : 3.8",
    maxDrawdown: "5.4%",
    totalTrades: "290",
  },
  {
    pair: "GBPUSD",
    timeframe: "H4",
    winrate: "80.4%",
    profitFactor: "2.38",
    avgRR: "1 : 3.1",
    maxDrawdown: "3.8%",
    totalTrades: "180",
  },
];
