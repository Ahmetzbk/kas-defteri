/* Canned AI replies for the dev server and the tests (KD_YZ=sahte in tools/sun.js): the shape of a Claude reply with
   structured output, so the app's AI screens can be built and tested with no key and no cost. */
export let son = null; // the last request, for the tests

export async function sahteCagir(env, istek) {
  son = istek;
  const foto = Array.isArray(istek.icerik);
  const v = foto
    ? {
        kalemler: [
          { ad: 'Rice pilaf', ad_tr: 'Pirinç pilavı', gram: 180, kcal: 230, protein: 4.3, karb: 50, yag: 1.5 },
          { ad: 'Grilled chicken breast', ad_tr: 'Tavuk göğsü, ızgara', gram: 150, kcal: 248, protein: 46, karb: 0, yag: 5.4 },
          { ad: 'Shepherd salad', ad_tr: 'Çoban salatası', gram: 120, kcal: 60, protein: 1.5, karb: 6, yag: 3.5 },
        ],
        emin: 'orta',
        not: 'Check the oil in the salad.',
      }
    : {
        baslik: 'Sağlam bir bacak günü: squat yine yukarıda',
        iyi: ['Squat 100 kg × 8 ile geçen haftayı 2,5 kg geçti.', 'Romanian deadlift üç sette de 10 tekrara ulaştı.'],
        eksik: ['Bacak uzatmanın son setini atladın.'],
        sonraki: ['Romanian deadlift: 62,5 kg ile dene.', 'Squat: aynı kilo, her sete bir tekrar ekle.'],
      };
  return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(v) }] };
}
