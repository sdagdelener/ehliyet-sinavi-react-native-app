import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    question: 'Aşağıdakilerden hangisi trafik işaret levhalarından biri değildir?',
    options: [
      'Tehlike uyarı işaretleri',
      'Trafik tanzim işaretleri',
      'Bilgi işaretleri',
      'Reklam panoları'
    ],
    correctAnswer: 3,
    category: 'Trafik İşaretleri'
  },
  {
    id: 2,
    question: 'Kavşaklarda geçiş hakkı öncelikle kime aittir?',
    options: [
      'Sağdan gelen araca',
      'Soldan gelen araca',
      'Hızlı gelen araca',
      'Büyük araca'
    ],
    correctAnswer: 0,
    category: 'Trafik Kuralları'
  },
  {
    id: 3,
    question: 'Yerleşim yeri içinde azami hız sınırı kaç km/saattir?',
    options: [
      '30 km/s',
      '50 km/s',
      '82 km/s',
      '90 km/s'
    ],
    correctAnswer: 1,
    category: 'Hız Kuralları'
  },
  {
    id: 4,
    question: 'Sarı ışık ne anlama gelir?',
    options: [
      'Geç',
      'Dur',
      'Dikkatli ol, durmaya hazırlan',
      'Hızlan'
    ],
    correctAnswer: 2,
    category: 'Trafik Işıkları'
  },
  {
    id: 5,
    question: 'Alkollü araç kullanmanın cezası nedir?',
    options: [
      'Sadece para cezası',
      'Ehliyet iptali ve para cezası',
      'Sadece uyarı',
      'Araç trafikten men'
    ],
    correctAnswer: 1,
    category: 'Cezalar'
  },
  {
    id: 6,
    question: 'Yaya geçidine kaç metre kala park edilmez?',
    options: [
      '3 metre',
      '5 metre',
      '10 metre',
      '15 metre'
    ],
    correctAnswer: 1,
    category: 'Park Kuralları'
  },
  {
    id: 7,
    question: 'Emniyet kemeri takmak zorunlu mudur?',
    options: [
      'Sadece ön koltukta zorunlu',
      'Sadece şehir dışında zorunlu',
      'Tüm yolcular için zorunlu',
      'Zorunlu değil'
    ],
    correctAnswer: 2,
    category: 'Güvenlik'
  },
  {
    id: 8,
    question: 'Ters üçgen şeklindeki trafik işareti ne anlama gelir?',
    options: [
      'Dur',
      'Yol ver',
      'Girilmez',
      'Dikkat'
    ],
    correctAnswer: 1,
    category: 'Trafik İşaretleri'
  },
  {
    id: 9,
    question: 'Otoyolda minimum hız sınırı kaçtır?',
    options: [
      '40 km/s',
      '50 km/s',
      '60 km/s',
      'Minimum hız yok'
    ],
    correctAnswer: 0,
    category: 'Hız Kuralları'
  },
  {
    id: 10,
    question: 'Trafik kazası olduğunda ilk ne yapılmalıdır?',
    options: [
      'Olay yerinden ayrılmalı',
      'Sadece polisi aramalı',
      'Güvenli bir yere çekilip yardım çağırmalı',
      'Hiçbir şey yapmamalı'
    ],
    correctAnswer: 2,
    category: 'Kaza Durumları'
  }
];
