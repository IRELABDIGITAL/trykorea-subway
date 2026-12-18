// ============================================================
// WEB AUDIO API: REALISTIC FOOTSTEPS, TOUCH BEEP & COIN CLINK
// ============================================================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playStepSound(delaySec) {
  const ctx = getAudioCtx();
  if (!ctx || !state.audioOn) return;
  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(115, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

function playFootstepsAndChime() {
  [0, 0.44, 0.88, 1.32, 1.76].forEach((d) => playStepSound(d));
  const ctx = getAudioCtx();
  if (!ctx || !state.audioOn) return;
  const t = ctx.currentTime + 0.3;
  [659.25, 880].forEach((freq, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, t + i * 0.18);
    g.gain.setValueAtTime(0.07, t + i * 0.18);
    g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.18 + 0.35);
    o.connect(g).connect(ctx.destination);
    o.start(t + i * 0.18);
    o.stop(t + i * 0.18 + 0.36);
  });
}

function playTouchBeep() {
  const ctx = getAudioCtx();
  if (!ctx || !state.audioOn) return;
  const now = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(1040, now);
  g.gain.setValueAtTime(0.07, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  o.connect(g).connect(ctx.destination);
  o.start(now);
  o.stop(now + 0.07);
}

function playCoinClink() {
  const ctx = getAudioCtx();
  if (!ctx || !state.audioOn) return;
  const now = ctx.currentTime;
  [1850, 2420].forEach((f, idx) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f, now + idx * 0.09);
    g.gain.setValueAtTime(0.14, now + idx * 0.09);
    g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
    o.connect(g).connect(ctx.destination);
    o.start(now + idx * 0.09);
    o.stop(now + idx * 0.09 + 0.26);
  });
}

// ============================================================
// DATA & 2-LAYER VOICE TEXTS
// ============================================================
const STATIONS = [
  { name: "명동", en: "Myeongdong (424)", chosung: "ㅁㄷ", fare: 1400 },
  { name: "홍대입구", en: "Hongik Univ. (239)", chosung: "ㅎㄷㅇㄱ", fare: 1500 },
  { name: "강남", en: "Gangnam (222)", chosung: "ㄱㄴ", fare: 1500 },
  { name: "성수", en: "Seongsu (211)", chosung: "ㅅㅅ", fare: 1500 },
  { name: "잠실", en: "Jamsil (216)", chosung: "ㅈㅅ", fare: 1600 },
  { name: "경복궁", en: "Gyeongbokgung (327)", chosung: "ㄱㅂㄱ", fare: 1400 },
  { name: "서울역", en: "Seoul Station (133)", chosung: "ㅅㅇㅇ", fare: 1400 },
  { name: "안국", en: "Anguk (328)", chosung: "ㅇㄱ", fare: 1400 },
  { name: "동대문", en: "Dongdaemun (128)", chosung: "ㄷㄷㅁ", fare: 1400 },
  { name: "동대문역사문화공원", en: "DDP (205)", chosung: "ㄷㄷㅁㅇㅅㅁㅎㄱㅇ", fare: 1400 },
  { name: "이태원", en: "Itaewon (630)", chosung: "ㅇㅌㅇ", fare: 1400 },
  { name: "신촌", en: "Sinchon (240)", chosung: "ㅅㅊ", fare: 1500 },
  { name: "시청", en: "City Hall (132)", chosung: "ㅅㅊ", fare: 1400 },
  { name: "혜화", en: "Hyehwa (420)", chosung: "ㅎㅎ", fare: 1400 },
  { name: "회현", en: "Hoehyeon (425)", chosung: "ㅎㅎ", fare: 1400 },
  { name: "건대입구", en: "Konkuk Univ. (212)", chosung: "ㄱㄷㅇㄱ", fare: 1500 },
  { name: "여의도", en: "Yeouido (526)", chosung: "ㅇㅇㄷ", fare: 1500 },
  { name: "고속터미널", en: "Express Bus Term. (339)", chosung: "ㄱㅅㅌㅁㄴ", fare: 1500 },
  { name: "합정", en: "Hapjeong (238)", chosung: "ㅎㅈ", fare: 1500 },
  { name: "망원", en: "Mangwon (621)", chosung: "ㅁㅇ", fare: 1500 },
  { name: "용산", en: "Yongsan (135)", chosung: "ㅇㅅ", fare: 1400 },
  { name: "을지로입구", en: "Euljiro 1-ga (202)", chosung: "ㅇㅈㄹㅇㄱ", fare: 1400 },
  { name: "종로3가", en: "Jongno 3-ga (130)", chosung: "ㅈㄹ3ㄱ", fare: 1400 },
  { name: "종각", en: "Jonggak (131)", chosung: "ㅈㄱ", fare: 1400 },
  { name: "광화문", en: "Gwanghwamun (533)", chosung: "ㄱㅎㅁ", fare: 1400 },
  { name: "삼성", en: "Samseong (219)", chosung: "ㅅㅅ", fare: 1600 },
  { name: "압구정", en: "Apgujeong (336)", chosung: "ㅇㄱㅈ", fare: 1500 },
  { name: "신사", en: "Sinsa (337)", chosung: "ㅅㅅ", fare: 1500 },
  { name: "왕십리", en: "Wangsimni (208)", chosung: "ㅇㅅㄹ", fare: 1400 },
  { name: "청량리", en: "Cheongnyangni (124)", chosung: "ㅊㄹㄹ", fare: 1500 },
  { name: "영등포", en: "Yeongdeungpo (139)", chosung: "ㅇㄷㅍ", fare: 1500 },
  { name: "노량진", en: "Noryangjin (136)", chosung: "ㄴㄹㅈ", fare: 1500 },
  { name: "사당", en: "Sadang (226)", chosung: "ㅅㄷ", fare: 1500 },
  { name: "교대", en: "Gyodae (223)", chosung: "ㄱㄷ", fare: 1500 },
  { name: "충무로", en: "Chungmuro (331)", chosung: "ㅊㅁㄹ", fare: 1400 },
  { name: "불광", en: "Bulgwang (322)", chosung: "ㅂㄱ", fare: 1400 },
  { name: "연신내", en: "Yeonsinnae (321)", chosung: "ㅇㅅㄴ", fare: 1500 },
  { name: "구파발", en: "Gupabal (320)", chosung: "ㄱㅍㅂ", fare: 1500 },
  { name: "쌍문", en: "Ssangmun (413)", chosung: "ㅆㅁ", fare: 1500 },
  { name: "수유", en: "Suyu (414)", chosung: "ㅅㅇ", fare: 1500 },
  { name: "창동", en: "Chang-dong (412)", chosung: "ㅊㄷ", fare: 1500 },
  { name: "노원", en: "Nowon (411)", chosung: "ㄴㅇ", fare: 1500 },
  { name: "뚝섬", en: "Ttukseom (210)", chosung: "ㄸㅅ", fare: 1400 },
  { name: "서울숲", en: "Seoul Forest (K211)", chosung: "ㅅㅇㅅ", fare: 1400 },
  { name: "까치산", en: "Kkachisan (518)", chosung: "ㄲㅊㅅ", fare: 1500 },
  { name: "회기", en: "Hoegi (123)", chosung: "ㅎㅎ", fare: 1400 },
  { name: "안암", en: "Anam (639)", chosung: "ㅇㅇ", fare: 1400 },
  { name: "고려대", en: "Korea Univ. (640)", chosung: "ㄱㄹㄷ", fare: 1400 },
  { name: "성신여대입구", en: "Sungshin Women's Univ. (418)", chosung: "ㅅㅅㅇㄷㅇㄱ", fare: 1400 },
  { name: "공덕", en: "Gongdeok (529)", chosung: "ㄱㄷ", fare: 1400 },
  { name: "마포", en: "Mapo (528)", chosung: "ㅁㅍ", fare: 1400 },
  { name: "신도림", en: "Sindorim (234)", chosung: "ㅅㄷㄹ", fare: 1500 },
  { name: "구로", en: "Guro (141)", chosung: "ㄱㄹ", fare: 1500 },
  { name: "가산디지털단지", en: "Gasan Digital (142)", chosung: "ㄱㅅㄷㅈㅌㄷㅈ", fare: 1500 },
  { name: "서울대입구", en: "Seoul Nat'l Univ. (228)", chosung: "ㅅㅇㄷㅇㄱ", fare: 1500 },
  { name: "강변", en: "Gangbyeon (214)", chosung: "ㄱㅂ", fare: 1500 },
  { name: "천호", en: "Cheonho (547)", chosung: "ㅊㅎ", fare: 1500 },
  { name: "석촌", en: "Seokchon (815)", chosung: "ㅅㅊ", fare: 1500 },
  { name: "수서", en: "Suseo (349)", chosung: "ㅅㅅ", fare: 1600 },
  { name: "양재", en: "Yangjae (342)", chosung: "ㅇㅈ", fare: 1500 },
  { name: "이수", en: "Isu (432)", chosung: "ㅇㅅ", fare: 1500 },
  { name: "약수", en: "Yaksu (333)", chosung: "ㅇㅅ", fare: 1400 },
  { name: "옥수", en: "Oksu (335)", chosung: "ㅇㅅ", fare: 1400 },
  { name: "선릉", en: "Seolleung (220)", chosung: "ㅅㄹ", fare: 1500 },
  { name: "논현", en: "Nonhyeon (732)", chosung: "ㄴㅎ", fare: 1500 },
  { name: "신논현", en: "Sinnonhyeon (925)", chosung: "ㅅㄴㅎ", fare: 1500 },
  { name: "청담", en: "Cheongdam (729)", chosung: "ㅊㄷ", fare: 1500 },
  { name: "압구정로데오", en: "Apgujeongrodeo (K212)", chosung: "ㅇㄱㅈㄹㄷㅇ", fare: 1500 },
  { name: "김포공항", en: "Gimpo Airport (512)", chosung: "ㄱㅍㄱㅎ", fare: 1600 },
  { name: "봉은사", en: "Bongeunsa COEX (929)", chosung: "ㅂㅇㅅ", fare: 1500 },
  { name: "한남", en: "Hannam (K113)", chosung: "ㅎㄴ", fare: 1400 },
  { name: "녹사평", en: "Noksapyeong (629)", chosung: "ㄴㅅㅍ", fare: 1400 },
  { name: "삼각지", en: "Samgakji (428)", chosung: "ㅅㄱㅈ", fare: 1400 },
  { name: "신림", en: "Sillim (230)", chosung: "ㅅㄹ", fare: 1500 },
  { name: "문래", en: "Mullae (235)", chosung: "ㅁㄹ", fare: 1500 },
  { name: "올림픽공원", en: "Olympic Park (550)", chosung: "ㅇㄹㅍㄱㅇ", fare: 1600 },
  { name: "역삼", en: "Yeoksam (221)", chosung: "ㅇㅅ", fare: 1500 }
];

function normChosung(s) {
  return s.replace(/ㄲ/g, "ㄱ").replace(/ㄸ/g, "ㄷ").replace(/ㅃ/g, "ㅂ").replace(/ㅆ/g, "ㅅ").replace(/ㅉ/g, "ㅈ");
}

function matchStation(st, input) {
  if (!input) return true;
  if (st.chosung.startsWith(input)) return true;
  // Real Seoul Metro kiosks only have 14 basic consonants (ㄱ-ㅎ);
  // pressing ㅅ once matches both ㅅ and ㅆ (e.g., ㅅㅁ -> 쌍문).
  return normChosung(st.chosung).startsWith(normChosung(input));
}

const COACH = {
  en: {
    home_single: {
      badge: "MISSION 1 · STEP 1",
      title: "Find 'ENGLISH' or Tap '1회권 발매'",
      desc: "Real Korean kiosks boot in Korean. Look for the glowing 'ENGLISH' pill below or tap '1회권 발매' (Single Journey Ticket) directly on the left.",
      tip: "Tap 'ENGLISH' to preview English mode, or click '1회권 발매'!",
      voiceEn: "Real machines start in Korean. Tap English below, or tap Single Journey Ticket on the left."
    },
    home_reload: {
      badge: "MISSION 2 · STEP 1",
      title: "Place T-money on Blue Pad & Tap '교통카드 충전'",
      desc: "Rest your T-money card on the blue 'Ticket Reload' pad right below the screen, then tap '교통카드 충전'.",
      tip: "Click the blue pad on the photo (or 'Place T-money' in your wallet), then tap '교통카드 충전'.",
      voiceEn: "Place your T-money card on the blue pad below the screen, then tap Transit Card Reload."
    },
    station_search: {
      badge: "MISSION 1 · STEP 2",
      title: "Pick Station, Then Press '✓ 확인' (Confirm)",
      desc: "Selecting a station alone does NOT move to the next screen. First tap a station (e.g., 명동), then press the blue '✓ 확인' button on the right!",
      tip: "① Tap '명동 · Myeongdong' → ② Press blue '✓ 확인' on the right to continue.",
      voiceEn: "Select your destination station, then press Confirm."
    },
    ticket_count: {
      badge: "MISSION 1 · STEP 3",
      title: "Pick '1매', Then Press Bottom-Right '✓ 확인'",
      desc: "Single tickets are plastic cards with a 500 won deposit. After tapping '1매', you MUST press '✓ 확인' at the bottom-right corner of the screen to go to payment!",
      tip: "① Tap '1매' under 일반용 → ② Press blue '✓ 확인' at the bottom-right.",
      voiceEn: "Select 1 adult ticket. Notice the 500 won plastic card deposit added automatically."
    },
    pay_method: {
      badge: "MISSION 1 · STEP 4",
      title: "Pay with Foreign Card (2026+) or Cash",
      desc: "Since March 2026, new Seoul Metro kiosks accept foreign Visa/Mastercard for Single Tickets (+3.7% fee) as well as cash.",
      tip: "Choose Credit Card or Cash.",
      voiceEn: "You can pay with a foreign Visa or Mastercard, or with Korean cash."
    },
    card_tap: {
      badge: "MISSION 1 · STEP 5",
      title: "Tap Card on the Blinking Blue Reader",
      desc: "Look at the glowing reader on the bottom-left of the brushed-metal machine.",
      tip: "Click the glowing card reader on the machine photo (or 'Foreign Visa/MC' below).",
      voiceEn: "Tap your Visa or Mastercard on the blinking blue reader on the bottom left."
    },
    cash_insert: {
      badge: "MISSION 1 · STEP 5",
      title: "Insert Cash into the Green Bill Slot",
      desc: "Feed KRW bills into the glowing green slot on the right.",
      tip: "Click '💵 5,000원' or '💵 1,000원' below.",
      voiceEn: "Insert Korean won bills into the glowing green slot on the right."
    },
    single_done: {
      badge: "MISSION 1 · TICKET READY",
      title: "1) Take Card → 2) Go Tap at Ticket Gate!",
      desc: "First pick up your plastic card from the bottom tray, then walk to the Ticket Gate to ride! (Note: You only get your 500원 deposit back AFTER riding and exiting at your destination.)",
      tip: "① Click '🎫 1회용 카드 수령' in the tray → ② Click '🚇 Tap at Ticket Gate →' to board.",
      voiceEn: "Take your plastic card from the tray below. Next, tap it on the subway ticket gate to enter, and remember to refund your 500 won deposit after your ride!"
    },
    gate_tap: {
      badge: "MISSION 1 · STEP 6 (RIDE)",
      title: "Tap Gate to Ride (Refund is AFTER You Arrive!)",
      desc: "Tap your card on top of the gate to board. Do NOT refund before riding! Only after riding to your destination and exiting the gate do you return the card for 500원.",
      tip: "① Click the glowing sensor on top of the gate → ② After arriving, click the green Refund button.",
      voiceEn: "Do not insert the card into a slot! Simply tap your plastic card on the sensor pad on top of the gate, just like a T-money card. After your ride, return it to the green machine to get 500 won back."
    },
    place_card_prompt: {
      badge: "MISSION 2 · STEP 2",
      title: "Place T-money Card on the Blue Pad",
      desc: "The kiosk must read your current balance first.",
      tip: "Click the glowing blue 'Ticket Reload' pad on the machine.",
      voiceEn: "Place your T-money card onto the blue Ticket Reload pad."
    },
    reload_amount: {
      badge: "MISSION 2 · STEP 3",
      title: "Select Amount (Prepaid Reload = CASH ONLY!)",
      desc: "Read the red notice: '선불카드 충전은 현금 결제만 가능합니다.' Foreign cards cannot reload prepaid T-money.",
      tip: "Tap '10,000' on the screen.",
      voiceEn: "Prepaid T-money reload is cash only. Tap 10,000 won."
    },
    reload_cash: {
      badge: "MISSION 2 · STEP 4",
      title: "Insert Cash — Do NOT Lift Your Card!",
      desc: "Keep your T-money card flat on the blue pad while feeding bills into the green bill slot.",
      tip: "Click '💵 10,000원' below.",
      voiceEn: "Insert 10,000 won cash, and do not lift your T-money card yet!"
    },
    reloading: {
      badge: "MISSION 2 · WAIT 2 SEC",
      title: "Writing Balance... Do NOT Remove Card!",
      desc: "Lifting the card while the green LED blinks causes the #1 tourist reload error.",
      tip: "Wait 2 seconds until finished.",
      voiceEn: "Do not lift your card while the light is blinking. Wait two seconds."
    },
    reload_done: {
      badge: "MISSION 2 · ALMOST DONE!",
      title: "Click the Yellow Card to Pick It Up & Finish!",
      desc: "The screen says Reload Complete! Click the yellow T-money card sitting on the blue pad to take it — that finishes Mission 2.",
      tip: "Click the yellow T-money card on the blue pad below the screen to finish!",
      voiceEn: "Reload finished! You can now pick up your T-money card."
    },
    refund_view: {
      badge: "FINAL STEP · 500원 REFUND",
      title: "1) Insert Card → 2) Click 500원 Coin to Finish!",
      desc: "Drop your plastic card into the glowing upper slot, then click the '🪙 500원!' coin in the bottom cup to complete Mission 1!",
      tip: "① Click 'Insert Card' at the top slot → ② Click '🪙 500원!' at the bottom to finish.",
      voiceEn: "Insert your plastic card into the upper slot to get your 500 won coin back."
    },
    adjust_pad: {
      badge: "MISSION 3 · STEP 1",
      title: "Switch Language & Place Card on Fare Adjuster",
      desc: "Stuck at the exit gate because of low balance or extra distance? The real machine starts in Korean—first tap ENGLISH at the bottom of its screen, then place your card on the small T-money pad below!",
      tip: "① Tap 'ENGLISH' on the screen (if Korean) → ② Click the glowing 'Place Card' pad below the screen.",
      voiceEn: "Stuck at the exit gate? Find this Fare Adjustment machine inside the gate. Place your card on the small T-money pad right below the screen!"
    },
    adjust_pay: {
      badge: "MISSION 3 · STEP 2",
      title: "Insert 500원 Coin or 1,000원 Bill",
      desc: "The machine calculated 500 KRW extra fare. Insert a 500 won coin or 1,000 won bill into the right slots!",
      tip: "Click the glowing Coin slot or Bill slot on the right side of the machine.",
      voiceEn: "The screen shows 500 won extra fare. Insert cash into the coin or bill slot on the right side of the machine."
    },
    adjust_done: {
      badge: "MISSION 3 · COMPLETE!",
      title: "Adjustment Done! Exit the Gate",
      desc: "Take your card and any change from the bottom tray, then tap your card at the exit gate!",
      tip: "Mission 3 complete! Switch missions above to practice again.",
      voiceEn: "Adjustment complete! Take your card and change from the bottom tray, then tap your card at the exit gate to leave."
    },
    info_senior: {
      badge: "INFO · 우대권 발매",
      title: "Senior / Free Ticket (Korean Residents Only)",
      desc: "This button is only for Korean citizens aged 65+ or registered welfare card holders who scan a Korean Resident ID.",
      tip: "Foreign tourists cannot use this button. Press '← 이전' to return to the main screen.",
      voiceEn: "Senior free tickets require a Korean national ID. Press Back to return to the main menu."
    },
    info_buy: {
      badge: "INFO · 교통카드 구매",
      title: "Buy New Transit Card (Climate Card / T-money)",
      desc: "Use this menu to buy a new physical Climate Card (unlimited Seoul pass: 1, 2, 3, 5, or 7-day short passes support foreign Visa/Mastercard since March 2026) or a standard T-money card. Note: Convenience stores (CU/GS25) also sell cute T-money designs!",
      tip: "Press '← 이전' or '🏠 처음으로' to return and try Mission 1 or 2.",
      voiceEn: "Here you can buy a new physical Climate Card or T-money card. Short-term Climate passes support foreign credit cards."
    },
    info_refund: {
      badge: "INFO · 환불 / 권종변경",
      title: "Ticket Refund, Type Change & Reuse",
      desc: "Used when you bought a wrong Single Journey Ticket by mistake (unused ticket refund), need to switch a card between Adult and Youth/Child rates, or fix a gate-error card without visiting the station office.",
      tip: "Note: For the normal 500 won plastic card deposit after a ride, use the separate green 'Deposit Refund Machine' next to the gates!",
      voiceEn: "This menu is for refunding unused tickets or changing card age types. For your 500 won deposit after riding, use the green refund machine."
    }
  },
  ja: {
    home_single: { badge: "ミッション1 · ステップ1", title: "「ENGLISH」または「1회권 발매」を押す", desc: "実機は韓国語で起動します。下の「ENGLISH」または左の「1회권 발매」を押してください。", tip: "「1회권 발매」をクリック！", voiceEn: "実際の機械は韓国語で起動します。下のENGLISHを押すか、左の1回券発売を押してください。" },
    home_reload: { badge: "ミッション2 · ステップ1", title: "青いパッドにT-moneyを置いて「교통카드 충전」", desc: "画面下の青いパッドにT-moneyを置いてから、緑色の「교통카드 충전」を押してください。", tip: "青いパッドをクリックしてから「교통카드 충전」を押してください。", voiceEn: "画面下の青いパッドにT-moneyカードを置いてから、緑の交通カードチャージを押してください。" },
    station_search: { badge: "ミッション1 · ステップ2", title: "到着駅を選択する", desc: "観光駅ボタンまたはハングル子音キーで到着駅を選びます。", tip: "「명동 · Myeongdong」を選んで「✓ 확인」を押してください。", voiceEn: "到着駅を選んで、確認ボタンを押してください。" },
    ticket_count: { badge: "ミッション1 · ステップ3", title: "枚数を選択（保証金500ウォン自動加算）", desc: "1回券はプラスチックカードで、保証金500ウォンが自動で加算されます。", tip: "「1매」を選び「✓ 확인」を押してください。", voiceEn: "大人の枚数を選びます。プラスチックカードの保証金500ウォンが自動で加算されます。" },
    pay_method: { badge: "ミッション1 · ステップ4", title: "支払い方法を選択（海外カード / 現金）", desc: "2026年3月から海外Visa/Mastercardと現金の両方が使えます。", tip: "クレジットカードまたは現金を選択してください。", voiceEn: "海外のVisaやMastercard、または韓国ウォン現金でお支払いできます。" },
    card_tap: { badge: "ミッション1 · ステップ5", title: "左下の青いリーダーにカードをタッチ", desc: "光っているカードリーダーをクリックしてください。", tip: "左下のリーダーをクリック。", voiceEn: "左下の青く光るリーダーにカードをタッチしてください。" },
    cash_insert: { badge: "ミッション1 · ステップ5", title: "右側の緑の紙幣口に現金を投入", desc: "下のウォン紙幣ボタンをクリックして投入します。", tip: "1,000원 / 5,000원をクリック。", voiceEn: "右側の緑に光る紙幣投入口にウォン紙幣を入れてください。" },
    single_done: { badge: "ミッション1 · 発券完了！", title: "カードを受け取り → 改札 → 500ウォン返還！", desc: "下の取出口からカードを取り、改札にタッチして乗車します。降車後に保証金500ウォンが戻ります！", tip: "下の「🚇 Tap at Ticket Gate →」をクリック！", voiceEn: "下の取出口からプラスチックカードを受け取りましょう。この後、改札にタッチして乗車し、降車後に保証金返還機で500ウォンを受け取れます。" },
    gate_tap: { badge: "ステップ6 · 改札通過", title: "改札の上のセンサーに軽くタッチ！", desc: "カードは差し込まず、T-moneyのように改札上のセンサーにかざして通ります。降車後は緑の機械で500ウォン返還！", tip: "改札の上の光っているセンサーをクリック！", voiceEn: "カードは差し込まず、改札機の上のセンサーにT-moneyのように軽くタッチして通ります。降車後は緑の機械に返却すると500ウォンが戻ります。" },
    place_card_prompt: { badge: "ミッション2 · ステップ2", title: "T-moneyを青いパッドに置く", desc: "残高を読み取るため青いパッドに置いてください。", tip: "青いパッドをクリック！", voiceEn: "T-moneyカードを青いパッドに置いてください。" },
    reload_amount: { badge: "ミッション2 · ステップ3", title: "チャージ金額を選択（現金のみ！）", desc: "プリペイドチャージは現金決済のみ可能です。", tip: "「10,000」を押してください。", voiceEn: "プリペイドチャージは現金のみです。10,000ウォンを押してください。" },
    reload_cash: { badge: "ミッション2 · ステップ4", title: "現金投入（カードは動かさないで！）", desc: "カードはパッドに置いたまま紙幣を入れてください。", tip: "「10,000원」をクリック。", voiceEn: "10,000ウォン紙幣を入れてください。カードは絶対に持ち上げないでください。" },
    reloading: { badge: "ミッション2 · 待機", title: "チャージ中... カードを離さないで！", desc: "点滅が終わるまで2秒お待ちください。", tip: "2秒待機。", voiceEn: "点滅が終わるまでカードを取らずに2秒お待ちください。" },
    reload_done: { badge: "ミッション2 · 完了！", title: "チャージ完了！カードを受け取る", desc: "青いパッド上のカードをクリックして回収してください。", tip: "青いパッド上のカードをクリック！", voiceEn: "チャージ完了です！T-moneyカードをお取りください。" },
    refund_view: { badge: "ボーナス · 500ウォン返還機", title: "降車後にカードを入れて500ウォン受取！", desc: "目的地の改札を出た後、この緑の機械にカードを入れると500ウォン硬貨が出ます。", tip: "上の光っている投入口をクリック！", voiceEn: "降車後、改札横の緑の機械にカードを入れると、保証金500ウォン硬貨が戻ってきます。" },
    adjust_pad: { badge: "ミッション3 · ステップ1", title: "言語切替 ＆ 改札内の精算機にカードを置く", desc: "残高不足などで改札から出られない時は、まず画面下の「日本語」を押してから、すぐ下のT-moneyパッドにカードを置きます。", tip: "① 画面下の「日本語」をタップ → ② 光っている「Place Card」パッドをクリック！", voiceEn: "改札から出られない時は、改札内の精算機を使います。画面すぐ下のT-moneyパッドにカードを置いてください。" },
    adjust_pay: { badge: "ミッション3 · ステップ2", title: "追加運賃500ウォンを投入", desc: "右側のコインまたは紙幣投入口に現金を入れます。", tip: "右側の投入口をクリック！", voiceEn: "追加運賃500ウォンが表示されました。右側のコインまたは紙幣投入口に現金を入れてください。" },
    adjust_done: { badge: "ミッション3 · 完了！", title: "精算完了！改札から出られます", desc: "カードとお釣りを取り、もう一度改札にタッチして出てください。", tip: "ミッション3完了！", voiceEn: "精算完了です！下の取出口からカードとお釣りを取り、もう一度改札にタッチして出てください。" },
    info_senior: { badge: "案内 · 우대권 발매（敬老優待）", title: "敬老優待券（韓国在住65歳以上専用）", desc: "韓国の住民登録証・福祉カードを持つ満65歳以上の方専用です。外国人観光客は利用できません。", tip: "下の「← 이전（戻る）」を押してください。", voiceEn: "敬老優待券は満65歳以上の韓国国民または福祉カード所持者専用です。外国人観光客は利用できません。「이전（戻る）」を押してください。" },
    info_buy: { badge: "案内 · 교통카드 구매（カード購入）", title: "気候同行カード・T-money新規購入", desc: "無制限パス「気候同行カード（1〜7日短期券）」は2026年3月から海外クレジットカードでも購入できます。", tip: "戻るを押してミッション1・2をお試しください。", voiceEn: "新しい気候同行カードやT-moneyカードを購入するメニューです。1〜7日間の短期パスは海外クレジットカードも使えます。戻るを押してください。" },
    info_refund: { badge: "案内 · 환불/권종변경（払戻・変更）", title: "未使用切符の払戻・券種変更", desc: "未使用の1回券の払戻しや大人/子ども設定の変更用です。降車後の保証金500ウォンは改札外の緑の返還機をご利用ください！", tip: "下の「← 이전（戻る）」を押してください。", voiceEn: "未使用切符の払い戻しや券種変更のメニューです。乗車後の保証金500ウォンは、改札外の緑の保証金返還機をご利用ください。" }
  },
  zh: {
    home_single: { badge: "任务1 · 第1步", title: "点击「ENGLISH」或「1회권 발매」", desc: "韩国机器默认韩语界面，可先按下方 ENGLISH 或直接点左侧「1회권 발매」。", tip: "点击左侧「1회권 발매」！", voiceEn: "韩国机器默认以韩语启动。请点击下方的ENGLISH，或直接点击左侧的单程票发售。" },
    home_reload: { badge: "任务2 · 第1步", title: "把T-money放在蓝色感应区并点「교통카드 충전」", desc: "先将T-money放到屏幕下方蓝色感应区，再点绿色「교통카드 충전」。", tip: "点击蓝色感应区后再点「교통카드 충전」。", voiceEn: "请将T-money卡放在屏幕下方的蓝色感应区，然后点击绿色的交通卡充值。" },
    station_search: { badge: "任务1 · 第2步", title: "选择目的地车站", desc: "点击热门站点或输入韩文辅音首字母。", tip: "选择「명동 · Myeongdong」并按「✓ 확인」。", voiceEn: "请选择您的目的地车站，然后按确认键。" },
    ticket_count: { badge: "任务1 · 第3步", title: "选择数量（含500韩元塑料卡押金）", desc: "单程票是可重复使用的塑料卡，会自动加上500韩元押金。", tip: "选择「1매」并按「✓ 확인」。", voiceEn: "请选择成人票数量。系统会自动加上500韩元塑料卡押金。" },
    pay_method: { badge: "任务1 · 第4步", title: "选择支付方式（海外卡 / 现金）", desc: "2026年3月起支持海外Visa/Mastercard或韩元现金。", tip: "选择信用卡或现金。", voiceEn: "您可以使用海外Visa或Mastercard信用卡，或使用韩元现金支付。" },
    card_tap: { badge: "任务1 · 第5步", title: "在左下角蓝灯读卡器刷卡", desc: "点击左下角闪烁蓝光的读卡器。", tip: "点击左下角读卡器。", voiceEn: "请在左下角闪烁蓝光的读卡器上刷卡。" },
    cash_insert: { badge: "任务1 · 第5步", title: "向右侧绿灯投币口放入纸币", desc: "点击下方韩元纸币按钮投币。", tip: "点击 1,000원 / 5,000원。", voiceEn: "请将韩元纸币放入右侧亮绿灯的投币口。" },
    single_done: { badge: "任务1 · 出票完成！", title: "取卡 → 刷卡进闸机 → 出站退500韩元！", desc: "从下方取卡口拿卡，刷闸机进站乘车；出站后在绿色退押金机退回500韩元！", tip: "点击下方「🚇 Tap at Ticket Gate →」！", voiceEn: "请从下方取卡口拿走塑料车票。接下来刷卡进站，出站后别忘了到绿色退押金机领回500韩元！" },
    gate_tap: { badge: "第6步 · 刷卡进闸机", title: "轻触闸机顶部感应区（不用插卡！）", desc: "单程卡不用插槽！像T-money一样轻触闸机顶部感应区即可通行，出站后投绿色机器退500韩元。", tip: "点击闸机顶部闪烁的感应区！", voiceEn: "单程卡不用插进机器！像刷交通卡一样，直接轻触闸机顶部的感应区即可进站。出站后放入绿色退押金机就能拿回500韩元硬币。" },
    place_card_prompt: { badge: "任务2 · 第2步", title: "将T-money卡放在蓝色感应区", desc: "机器需要先读取当前余额。", tip: "点击蓝色感应区！", voiceEn: "请将T-money卡放在蓝色感应区上。" },
    reload_amount: { badge: "任务2 · 第3步", title: "选择充值金额（仅限现金！）", desc: "预付交通卡充值仅支持现金支付。", tip: "点击「10,000」。", voiceEn: "交通卡充值仅限现金。请点击10,000韩元。" },
    reload_cash: { badge: "任务2 · 第4步", title: "投入纸币（请勿拿走卡片！）", desc: "保持卡片放在蓝色感应区上，投入纸币。", tip: "点击「10,000원」。", voiceEn: "请投入10,000韩元纸币，充值完成前请勿拿走卡片。" },
    reloading: { badge: "任务2 · 请稍候", title: "正在充值... 请勿拿走卡片！", desc: "绿灯闪烁期间请等待2秒。", tip: "等待2秒自动完成。", voiceEn: "绿灯闪烁时请勿拿走卡片，请等待两秒钟。" },
    reload_done: { badge: "任务2 · 完成！", title: "充值完成！请取回T-money卡", desc: "点击蓝色感应区上的卡片取回。", tip: "点击蓝色感应区上的卡片！", voiceEn: "充值完成！现在可以取回您的T-money卡了。" },
    refund_view: { badge: "奖励 · 500韩元退押金机", title: "出站后投卡领回500韩元硬币！", desc: "到达目的地出站后，将单程卡放入这台绿色机器即可退回500韩元。", tip: "点击上方闪烁的投卡口！", voiceEn: "到达目的地出站后，将单程卡投入这台绿色机器，即可取回500韩元押金硬币。" },
    adjust_pad: { badge: "任务3 · 第1步", title: "切换语言并把卡放在补票机感应区", desc: "出站被拦住时，机器默认显示韩语——先点击屏幕下方的「中文」，再把卡放在下方T-money感应区。", tip: "① 点击屏幕下方「中文」 → ② 点击闪烁的感应区！", voiceEn: "出站刷卡被拦住时，请在闸机内侧找到这台补票机。把卡放在屏幕正下方的T-money感应区！" },
    adjust_pay: { badge: "任务3 · 第2步", title: "投入500韩元硬币或纸币", desc: "向右侧的硬币或纸币投入口放入现金。", tip: "点击右侧投币口！", voiceEn: "屏幕显示需要补票500韩元。请向右侧的硬币或纸币投入口放入现金。" },
    adjust_done: { badge: "任务3 · 完成！", title: "补票完成！可以刷卡出站了", desc: "从下方取回卡片和找零，然后再次刷卡出站。", tip: "任务3完成！", voiceEn: "补票完成！请从下方取回卡片和找零，然后再次刷卡出站。" },
    info_senior: { badge: "说明 · 우대권 발매（敬老优待）", title: "敬老优待票（仅限韩国居民）", desc: "仅限持有韩国身份证或福利卡的65岁以上居民使用，外国游客无法使用。", tip: "请按下方「← 이전（返回）」。", voiceEn: "敬老优待票仅限65岁以上韩国公民或福利卡持有者使用，外国游客无法使用。请按“이전（返回）”回到主界面。" },
    info_buy: { badge: "说明 · 교통카드 구매（购卡）", title: "购买气候同行卡 / T-money卡", desc: "首尔无限次乘车「气候同行卡（1~7日短期票）」自2026年3月起支持海外Visa/Mastercard购卡！", tip: "按返回后可体验任务1或2。", voiceEn: "这里是购买新气候同行卡或T-money卡的菜单。1至7日短期通票支持海外信用卡支付。请按返回。" },
    info_refund: { badge: "说明 · 환불/권종변경（退票/改签）", title: "未使用车票退票及票种变更", desc: "用于退还误购的未使用单程票或切换成人/儿童卡。乘车出站后的500韩元押金请使用绿色退押金机！", tip: "请按下方「← 이전（返回）」。", voiceEn: "此菜单用于退还未使用车票或变更票种。乘车出站后的500韩元押金，请使用闸机外的绿色退押金机。" }
  }
};

const VOICE_KR = {
  home_single: "원하시는 서비스를 선택해 주세요.",
  home_reload: "원하시는 서비스를 선택해 주세요.",
  station_search: "목적지의 초성을 입력해 주세요.",
  ticket_count: "권종과 매수를 선택하신 후 확인 버튼을 눌러주세요.",
  pay_method: "결제 수단을 선택해 주세요.",
  card_tap: "신용카드를 왼쪽 단말기에 태그해 주세요.",
  cash_insert: "오른쪽 지폐 입출구에 현금을 투입해 주세요.",
  single_done: "발매가 완료되었습니다. 하단 토출구에서 카드를 가져가세요.",
  place_card_prompt: "교통카드를 파란색 패드에 올려놓아 주세요.",
  reload_amount: "충전할 금액을 선택해 주세요. 선불카드 충전은 현금 결제만 가능합니다.",
  reload_cash: "현금을 투입해 주세요. 충전 중에는 카드를 떼지 마세요.",
  reloading: "충전 중입니다. 카드를 떼지 말고 잠시만 기다려 주세요.",
  reload_done: "충전이 완료되었습니다. 카드를 가져가세요.",
  gate_tap: "승차권을 게이트 단말기에 대고 통과하세요.",
  refund_view: "일회용 교통카드를 넣으시면 보증금 오백원이 반환됩니다.",
  adjust_pad: "정산할 교통카드를 아래 티머니 패드에 올려놓아 주십시오.",
  adjust_pay: "추가 운임 오백원을 동전이나 지폐로 넣어 주십시오.",
  adjust_done: "정산이 완료되었습니다. 카드와 거스름돈을 가져가신 후 개찰구로 나가세요.",
  info_senior: "우대권은 만 65세 이상 내국인 또는 복지카드 소지자 전용입니다. 이전 버튼을 눌러 돌아가세요.",
  info_buy: "신규 교통카드 구매 메뉴입니다. 기후동행카드 단기권은 해외 신용카드로도 구매할 수 있습니다.",
  info_refund: "미사용 승차권 환불 및 권종변경 메뉴입니다. 하차 후 보증금 500원은 초록색 보증금 환급기를 이용하세요."
};

const state = {
  view: "hall", // "hall" | "kiosk" | "refund"
  mission: "single",
  coachLang: "en",
  audioOn: true,
  kioskLang: "ko",
  adjLang: "ko",
  screen: "home",
  history: [],
  chosung: "",
  selectedStation: null,
  adultCount: 0,
  childCount: 0,
  payMethod: null,
  insertedCash: 0,
  tmoneyPlaced: false,
  tmoneyBalance: 1200,
  reloadAmount: 0,
  reloadInserted: 0,
  zoomed: false,
  highContrast: false,
  doneSet: new Set()
};

const el = (id) => document.getElementById(id);

let activeAudio = null;

function stopAllVoice() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.onended = null;
    activeAudio = null;
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
}

function playMp3(src, onEnd) {
  stopAllVoice();
  const a = new Audio(src);
  activeAudio = a;
  if (onEnd) a.onended = onEnd;
  a.play().catch(() => {});
}

function speakOne(text, langCode, mp3Src) {
  if (mp3Src) {
    playMp3(mp3Src);
  }
}

function speakDual(krText, coachText, stepKey) {
  if (!state.audioOn) return;
  if (stepKey && ["en", "ja", "zh"].includes(state.coachLang)) {
    // Play native coach MP3 (EN Jenny / JA Nanami / ZH Xiaoxiao) first, then Korean SunHi machine MP3!
    playMp3(`assets/audio/${state.coachLang}_${stepKey}.mp3`, () => {
      if (state.audioOn) playMp3(`assets/audio/kr_${stepKey}.mp3`);
    });
    return;
  }
  if (stepKey) {
    playMp3(`assets/audio/kr_${stepKey}.mp3`);
  }
}

function walkToKiosk() {
  el("hallPrompt").hidden = true;
  el("hallImg").classList.add("walking");
  playFootstepsAndChime();
  setTimeout(() => {
    state.view = "kiosk";
    el("sceneHall").hidden = true;
    el("sceneKiosk").hidden = false;
    el("coachFloat").hidden = false;
    render();
  }, 2450);
}

function walkToGate() {
  playFootstepsAndChime();
  state.view = "gate";
  el("sceneKiosk").hidden = true;
  el("sceneRefund").hidden = true;
  el("sceneGate").hidden = false;
  el("spotGatePad").hidden = false;
  el("gatePassBanner").hidden = true;
  renderCoach("gate_tap");
}

function walkToRefund() {
  playFootstepsAndChime();
  state.view = "refund";
  el("sceneKiosk").hidden = true;
  el("sceneGate").hidden = true;
  el("sceneRefund").hidden = false;
  el("spotRefIn").classList.add("pulse-target");
  el("spotRefCoin").hidden = true;
  renderCoach("refund_view");
}

function backToHall() {
  state.view = "hall";
  el("sceneKiosk").hidden = true;
  el("sceneGate").hidden = true;
  el("sceneRefund").hidden = true;
  el("sceneAdjust").hidden = true;
  el("coachFloat").hidden = true;
  el("hallImg").classList.remove("walking");
  el("hallPrompt").hidden = false;
  el("sceneHall").hidden = false;
}

let adjustStep = "adjust_pad";
function openAdjustMission() {
  state.view = "adjust";
  adjustStep = "adjust_pad";
  state.adjLang = state.kioskLang !== "ko" ? state.kioskLang : "ko";
  el("sceneHall").hidden = true;
  el("sceneKiosk").hidden = true;
  el("sceneGate").hidden = true;
  el("sceneRefund").hidden = true;
  el("sceneAdjust").hidden = false;
  el("coachFloat").hidden = false;
  renderAdjust();
}

function renderAdjust() {
  const lcd = el("adjustLcd");
  const lang = state.adjLang || "ko";
  const txt = {
    ko: {
      padT: "1회용 정산 · 교통카드 충전",
      padD: "교통카드를 아래 패드에 올려놓아 주십시오.",
      payT: "추가 운임 정산 (잔액 부족)",
      payA: "추가 운임: 500원",
      payD: "오른쪽 동전 또는 지폐 투입구에 넣어주십시오.",
      doneT: "✅ 정산 완료!",
      doneD: "아래 배출구에서 카드와 거스름돈을 가져가세요.",
      doneS: "👉 개찰구에 카드를 대고 나가시면 됩니다!"
    },
    en: {
      padT: "Fare Adjustment · Card Reload",
      padD: "Place your transit card on the pad below.",
      payT: "Extra Fare Due (Insufficient Balance)",
      payA: "Amount Due: 500 KRW",
      payD: "Insert coin or bill on the right.",
      doneT: "✅ Adjustment Complete!",
      doneD: "Take your card and change below.",
      doneS: "👉 Tap your card at the exit gate to leave!"
    },
    ja: {
      padT: "精算 · 交通カードチャージ",
      padD: "下のパッドに交通カードを置いてください。",
      payT: "追加運賃の精算（残高不足）",
      payA: "お支払い金額: 500ウォン",
      payD: "右側の硬貨または紙幣口に投入してください。",
      doneT: "✅ 精算完了！",
      doneD: "下の取出口からカードとお釣りをお取りください。",
      doneS: "👉 改札にタッチして出られます！"
    },
    zh: {
      padT: "车费补票 · 交通卡充值",
      padD: "请将交通卡放在下方感应区。",
      payT: "需要补票（余额不足）",
      payA: "应付金额: 500韩元",
      payD: "请向右侧投入硬币或纸币。",
      doneT: "✅ 补票完成！",
      doneD: "请从下方取回卡片和找零。",
      doneS: "👉 现在可以刷卡出站了！"
    }
  }[lang] || {};

  const langBar = `
    <div class="adj-lang-row" translate="no">
      <button class="adj-kl-btn ${lang === "ko" ? "active" : ""}" data-akl="ko" type="button">한국어</button>
      <button class="adj-kl-btn ${lang === "en" ? "active" : ""} ${lang === "ko" && state.coachLang === "en" ? "pulse-lang" : ""}" data-akl="en" type="button">ENGLISH</button>
      <button class="adj-kl-btn ${lang === "ja" ? "active" : ""} ${lang === "ko" && state.coachLang === "ja" ? "pulse-lang" : ""}" data-akl="ja" type="button">日本語</button>
      <button class="adj-kl-btn ${lang === "zh" ? "active" : ""} ${lang === "ko" && state.coachLang === "zh" ? "pulse-lang" : ""}" data-akl="zh" type="button">中文</button>
    </div>
  `;

  if (adjustStep === "adjust_pad") {
    lcd.innerHTML = `<div class="adj-title">${txt.padT}</div><div>${txt.padD}</div>${langBar}`;
    el("spotAdjPad").classList.add("pulse-target");
    el("spotAdjCoin").disabled = true;
    el("spotAdjBill").disabled = true;
    el("spotAdjCoin").classList.remove("pulse-target");
    el("spotAdjBill").classList.remove("pulse-target");
    el("spotAdjRet").hidden = true;
  } else if (adjustStep === "adjust_pay") {
    lcd.innerHTML = `<div class="adj-title">${txt.payT}</div><div class="adj-amt">${txt.payA}</div><div>${txt.payD}</div>${langBar}`;
    el("spotAdjPad").classList.remove("pulse-target");
    el("spotAdjCoin").disabled = false;
    el("spotAdjBill").disabled = false;
    el("spotAdjCoin").classList.add("pulse-target");
    el("spotAdjBill").classList.add("pulse-target");
  } else {
    lcd.innerHTML = `<div class="adj-title">${txt.doneT}</div><div>${txt.doneD}</div><small>${txt.doneS}</small>${langBar}`;
    el("spotAdjCoin").disabled = true;
    el("spotAdjBill").disabled = true;
    el("spotAdjCoin").classList.remove("pulse-target");
    el("spotAdjBill").classList.remove("pulse-target");
  }

  lcd.querySelectorAll(".adj-kl-btn").forEach((b) => {
    b.onclick = () => {
      playTouchBeep();
      state.adjLang = b.dataset.akl;
      if (["en", "ja", "zh"].includes(state.adjLang)) {
        state.coachLang = state.adjLang;
        document.querySelectorAll(".v-btn[data-coach]").forEach((x) => {
          x.classList.toggle("active", x.dataset.coach === state.coachLang);
        });
        applyUiLanguage();
        return;
      }
      renderAdjust();
    };
  });

  renderCoach(adjustStep);
}

function navigate(next) {
  playTouchBeep();
  state.history.push(state.screen);
  state.screen = next;
  render();
}

function resetMission(m) {
  if (m === "adjust") {
    state.mission = "adjust";
    openAdjustMission();
    return;
  }
  state.mission = m;
  el("sceneAdjust").hidden = true;
  state.screen = "home";
  state.history = [];
  state.chosung = "";
  state.selectedStation = null;
  state.adultCount = 0;
  state.childCount = 0;
  state.payMethod = null;
  state.insertedCash = 0;
  state.tmoneyPlaced = false;
  state.reloadAmount = 0;
  state.reloadInserted = 0;
  state.doneSet = new Set();
  el("spotTray").hidden = true;
  el("wGate").hidden = true;
  el("wRefund").hidden = true;
  el("sceneHall").hidden = true;
  el("sceneAdjust").hidden = true;
  el("sceneGate").hidden = true;
  el("sceneRefund").hidden = true;
  el("sceneKiosk").hidden = false;
  el("coachFloat").hidden = false;
  state.view = "kiosk";
  render();
}

function getCoachKey() {
  if (state.view === "adjust") return adjustStep;
  if (state.view === "gate") return "gate_tap";
  if (state.view === "refund") return "refund_view";
  if (state.screen === "home") return state.mission === "single" ? "home_single" : "home_reload";
  return state.screen;
}

function renderCoach(overrideKey) {
  const key = overrideKey || getCoachKey();
  const pack = (COACH[state.coachLang] && COACH[state.coachLang][key]) || COACH.en[key];
  if (!pack) return;
  el("cfBadge").textContent = pack.badge;
  el("cfTitle").textContent = pack.title;
  el("cfDesc").textContent = pack.desc;
  el("cfTip").textContent = "💡 " + pack.tip;
  const kr = VOICE_KR[key] || "";
  el("cfKr").textContent = kr;
  el("cfEn").textContent = pack.voiceEn;
  speakDual(kr, pack.voiceEn, key);

  const listMap = {
    en: {
      single: [
        ["home", "1. Tap '1회권 발매' (or ENGLISH)"],
        ["station", "2. Pick Station + Press '✓ 확인'"],
        ["count", "3. Pick '1매' + Press '✓ 확인'"],
        ["pay", "4. Pay (Card or Cash)"],
        ["pickup", "5. Take Card → Tap Gate → 500원 Refund"]
      ],
      reload: [
        ["pad", "1. Place T-money on Blue Pad"],
        ["menu", "2. Tap '교통카드 충전'"],
        ["amt", "3. Pick Amount (Cash Only!)"],
        ["cash", "4. Insert Bills & Wait 2 sec"],
        ["pickup", "5. Click Yellow Card to Pick Up & Finish"]
      ],
      adjust: [
        ["adjust_pad", "1. Place Card on Small T-money Pad"],
        ["adjust_pay", "2. Insert 500원 Coin or 1,000원 Bill"],
        ["adjust_done", "3. Take Card & Change → Exit Gate!"]
      ]
    },
    ja: {
      single: [
        ["home", "1. 「1회권 발매」（またはENGLISH）を押す"],
        ["station", "2. 駅を選び「✓ 확인（確認）」を押す"],
        ["count", "3. 「1매」を選び「✓ 확인」を押す"],
        ["pay", "4. 支払い（海外カードまたは現金）"],
        ["pickup", "5. 受取 → 改札タッチ → 500ウォン返還"]
      ],
      reload: [
        ["pad", "1. 青いパッドにT-moneyを置く"],
        ["menu", "2. 「교통카드 충전」を押す"],
        ["amt", "3. 金額を選ぶ（現金のみ！）"],
        ["cash", "4. 紙幣を入れて2秒待つ"],
        ["pickup", "5. 黄色いカードをクリックして完了"]
      ],
      adjust: [
        ["adjust_pad", "1. 小さなT-moneyパッドにカードを置く"],
        ["adjust_pay", "2. 500ウォン硬貨または1,000ウォン紙幣を入れる"],
        ["adjust_done", "3. カードとお釣りを取り改札を出る！"]
      ]
    },
    zh: {
      single: [
        ["home", "1. 点击「1회권 발매」（或ENGLISH）"],
        ["station", "2. 选站名后按「✓ 확인（确认）」"],
        ["count", "3. 选「1매」后按「✓ 확인」"],
        ["pay", "4. 支付（海外卡或现金）"],
        ["pickup", "5. 取卡 → 刷闸机 → 退500韩元押金"]
      ],
      reload: [
        ["pad", "1. 把T-money放在蓝色感应区"],
        ["menu", "2. 点击「교통카드 충전」"],
        ["amt", "3. 选择金额（仅限现金！）"],
        ["cash", "4. 投入纸币并等待2秒"],
        ["pickup", "5. 点击黄色卡片取回并完成"]
      ],
      adjust: [
        ["adjust_pad", "1. 把卡放在小T-money感应区"],
        ["adjust_pay", "2. 投入500韩元硬币或1,000韩元纸币"],
        ["adjust_done", "3. 取回卡和找零后刷卡出站！"]
      ]
    }
  };
  const langLists = listMap[state.coachLang] || listMap.en;
  let list = [];
  let curId = "";
  if (state.mission === "single") {
    list = langLists.single;
    const m1Cur = { home: "home", station_search: "station", ticket_count: "count", pay_method: "pay", card_tap: "pay", cash_insert: "pay", single_done: "pickup", gate_tap: "pickup", refund_view: "pickup" };
    curId = m1Cur[key] || "";
  } else if (state.mission === "reload") {
    list = langLists.reload;
    const m2Cur = { home: state.tmoneyPlaced ? "menu" : "pad", place_card_prompt: "pad", reload_amount: "amt", reload_cash: "cash", reloading: "cash", reload_done: "pickup" };
    curId = m2Cur[key] || "";
  } else {
    list = langLists.adjust;
    curId = adjustStep;
  }

  el("cfSteps").innerHTML = list
    .map(([id, label]) => {
      const isDone = state.doneSet.has(id) || (state.mission === "adjust" && ((adjustStep === "adjust_pay" && id === "adjust_pad") || adjustStep === "adjust_done"));
      const isCur = !isDone && curId === id;
      const cls = isDone ? "done" : isCur ? "current" : "";
      const icon = isDone ? "✅ " : isCur ? "👉 " : "⬜ ";
      return `<li class="${cls}">${icon}${label}</li>`;
    })
    .join("");
}

function updateHardware() {
  const needCard = state.screen === "card_tap";
  const needCash = state.screen === "cash_insert" || state.screen === "reload_cash";
  const needPad =
    state.screen === "place_card_prompt" ||
    (state.mission === "reload" && state.screen === "home" && !state.tmoneyPlaced) ||
    state.screen === "reload_done";

  el("spotCard").disabled = !needCard;
  el("spotCard").classList.toggle("pulse-target", needCard);
  el("wCard").disabled = !needCard;
  el("wCard").classList.toggle("pulse", needCard);

  el("spotPad").classList.toggle("pulse-target", needPad);
  el("wTmoney").classList.toggle("pulse", needPad);
  el("tmoneyOnPad").hidden = !state.tmoneyPlaced;
  el("tcBal").textContent = state.tmoneyBalance.toLocaleString() + "원";
  el("wBal").textContent = state.tmoneyBalance.toLocaleString() + "원";

  el("spotBills").disabled = !needCash;
  el("spotBills").classList.toggle("pulse-target", needCash);
  document.querySelectorAll(".wd-btn.cash").forEach((b) => {
    b.disabled = !needCash;
    b.classList.toggle("pulse", needCash);
  });
}

function getTicketTotal() {
  const unit = state.selectedStation ? state.selectedStation.fare : 1400;
  const count = state.adultCount + state.childCount;
  const fareSum = state.adultCount * unit + state.childCount * Math.max(500, Math.floor(unit * 0.5));
  const depSum = count * 500;
  return { fareSum, depSum, total: fareSum + depSum, count };
}

function render() {
  const body = el("lcdBody");
  const act = el("lcdAction");
  act.innerHTML = "";

  const kl = state.kioskLang;
  const subLang = kl === "ko" ? state.coachLang : kl;
  const KS = {
    en: {
      s1: "Single Ticket", s2: "ID Required", s3: "Cash Only", s4: "Climate / T-money", s5: "Refund",
      padT: "Place your transit card on the blue pad", padB: "Click the blue 'Ticket Reload' pad below",
      relPre: "Balance Before", relEtc: "Other", relRed: "Prepaid reload is CASH ONLY (현금 결제만 가능)",
      cPre: "Before", cAft: "After", cAmt: "Reload", cIn: "Inserted", cKeep: "Do NOT lift card!", cFeed: "Insert bills",
      relIng: "Reloading transit card...", relWarn: "Do NOT lift card while green LED blinks!",
      relDone: "Reload Complete! Click yellow card to pick up.", relBal: "New Balance",
      tSingle: "Please select a service", tRelAmt: "Select Reload Amount", tRelCash: "Insert Cash", tRelIng: "Reloading...", tRelDone: "Reload Complete",
      stTip: "Initials (쌍자음 ㅆ→ㅅ)", stSel: "Selected", stFound: "found", stClr: "Clear", stOk: "✓ Confirm",
      cntTo: "To", cntAdult: "Adult", cntChild: "Child", cntFare: "Fare", cntDep: "Deposit", cntTot: "Total", cntCancel: "Cancel",
      cntRed: "⚠️ 500원 deposit is refunded AFTER arriving & exiting at destination (NOT before riding!).",
      payTot: "Total Due", payFee: "~3.7% foreign card fee", payCardT: "Credit Card", payCashT: "Cash (Bills)", payCashS: "KRW Bills / Change",
      tapT: "Tap card on the blinking left reader", tapB: "Click the blinking reader below",
      cDep: "Deposit", cTot: "Total", cChg: "Change", cMax: "Max 15 bills", cSlot: "Click green bill slot or wallet",
      doneT: "Ticket Issued! Now go board:", doneB: "① Take card below → ② Tap at Gate (⚠️ 500원 refund is AFTER arriving & exiting!)", doneRec: "Receipt"
    },
    ja: {
      s1: "1回券発売", s2: "韓国人65歳+", s3: "現金のみ", s4: "カード購入", s5: "払戻・変更",
      padT: "交通カードを青いパッドに置いてください", padB: "下の青い「Ticket Reload」パッドをクリック",
      relPre: "チャージ前残高", relEtc: "その他", relRed: "プリペイドチャージは現金のみです (현금 결제만 가능)",
      cPre: "チャージ前", cAft: "チャージ後", cAmt: "チャージ額", cIn: "投入金額", cKeep: "カード動かさないで！", cFeed: "紙幣を投入",
      relIng: "交通カード チャージ中...", relWarn: "緑ランプ点滅中はカードを離さないでください！",
      relDone: "チャージ完了！黄色いカードをクリックして受取", relBal: "チャージ後残高",
      tSingle: "ご希望のサービスを選択してください", tRelAmt: "チャージ金額選択", tRelCash: "現金投入", tRelIng: "チャージ中...", tRelDone: "チャージ完了",
      stTip: "初声入力 (濃音 ㅆ→ㅅ)", stSel: "選択", stFound: "件", stClr: "訂正", stOk: "✓ 確認",
      cntTo: "行", cntAdult: "大人", cntChild: "子ども", cntFare: "運賃", cntDep: "保証金", cntTot: "合計", cntCancel: "取消",
      cntRed: "⚠️ 保証金500ウォンは降車して改札を出た後に返還されます（乗車前ではありません）。",
      payTot: "合計金額", payFee: "海外カード手数料約3.7%", payCardT: "クレジットカード", payCashT: "現金決済", payCashS: "ウォン紙幣投入",
      tapT: "左下の光るリーダーにカードをタッチ", tapB: "下の点滅しているリーダーをクリック",
      cDep: "保証金", cTot: "合計", cChg: "お釣り", cMax: "紙幣最大15枚", cSlot: "緑の紙幣口またはウォレットをクリック",
      doneT: "発券完了！改札へ向かいましょう：", doneB: "① 下のカード受取 → ② 改札タッチ（500ウォン返金は降車後！）", doneRec: "領収書"
    },
    zh: {
      s1: "单程票", s2: "仅限韩国老人", s3: "仅限现金", s4: "购买新卡", s5: "退票·变更",
      padT: "请将交通卡放在蓝色感应区", padB: "点击下方蓝色「Ticket Reload」感应区",
      relPre: "充值前余额", relEtc: "其他", relRed: "预付卡充值仅限现金 (현금 결제만 가능)",
      cPre: "充值前", cAft: "充值后", cAmt: "充值金额", cIn: "已投入", cKeep: "请勿拿走卡片！", cFeed: "投入纸币",
      relIng: "正在充值...", relWarn: "绿灯闪烁期间请勿拿走卡片！",
      relDone: "充值完成！点击黄色卡片取回", relBal: "充值后余额",
      tSingle: "请选择您需要的服务", tRelAmt: "选择充值金额", tRelCash: "投入现金", tRelIng: "正在充值...", tRelDone: "充值完成",
      stTip: "首字母 (双辅音 ㅆ→ㅅ)", stSel: "已选", stFound: "个站", stClr: "更正", stOk: "✓ 确认",
      cntTo: "方向", cntAdult: "成人", cntChild: "儿童", cntFare: "车费", cntDep: "押金", cntTot: "合计", cntCancel: "取消",
      cntRed: "⚠️ 500韩元押金在到达目的地出站后退还（不是进站前！）。",
      payTot: "应付金额", payFee: "海外卡手续费约3.7%", payCardT: "信用卡支付", payCashT: "现金支付", payCashS: "投入韩元纸币",
      tapT: "请在左下角闪烁读卡器刷卡", tapB: "点击下方闪烁的读卡器",
      cDep: "押金", cTot: "合计", cChg: "找零", cMax: "最多15张纸币", cSlot: "点击绿灯投币口或钱包现金",
      doneT: "出票完成！请前往进站：", doneB: "① 下方取卡 → ② 刷闸机进站（500韩元出站后再退！）", doneRec: "收据"
    }
  }[subLang] || {};

  const isEn = kl === "en";
  const isJa = kl === "ja";
  const isZh = kl === "zh";
  const titles = {
    home: kl === "ko" ? "원하시는 서비스를 선택해 주세요" : KS.tSingle,
    station_search: isEn ? "Search Destination" : isJa ? "駅名検索" : isZh ? "搜索站名" : "역명 검색",
    ticket_count: isEn ? "Select Ticket & Quantity" : isJa ? "券種・枚数選択" : isZh ? "选择票种与数量" : "권종 및 매수 선택",
    pay_method: isEn ? "Select Payment Method" : isJa ? "お支払い方法" : isZh ? "选择支付方式" : "결제 수단 선택",
    card_tap: isEn ? "Credit Card Payment" : isJa ? "クレジットカード決済" : isZh ? "信用卡支付" : "신용카드 결제",
    cash_insert: isEn ? "Insert Cash" : isJa ? "現金投入" : isZh ? "投入现金" : "현금 투입",
    single_done: isEn ? "Ticket Issued" : isJa ? "発券完了" : isZh ? "出票完成" : "발매 완료",
    place_card_prompt: isEn ? "Tap Transit Card" : isJa ? "カード認識" : isZh ? "识别交通卡" : "교통카드 인식",
    reload_amount: kl === "ko" ? `충전 금액 선택 (${KS.s3})` : KS.tRelAmt,
    reload_cash: kl === "ko" ? `현금 투입 (${KS.s3})` : KS.tRelCash,
    reloading: kl === "ko" ? `충전 중 (${KS.tRelIng})` : KS.tRelIng,
    reload_done: kl === "ko" ? `충전 완료 (${KS.tRelDone})` : KS.tRelDone,
    info_senior: isEn ? "Senior / Free Ticket" : isJa ? "敬老優待券案内" : isZh ? "敬老优待票说明" : "우대권 발매 안내",
    info_buy: isEn ? "Buy New Transit Card" : isJa ? "交通カード購入案内" : isZh ? "购买新卡说明" : "교통카드 구매 안내",
    info_refund: isEn ? "Refund / Type Change" : isJa ? "払戻・券種変更案内" : isZh ? "退票・变更说明" : "환불 · 권종변경 안내"
  };
  el("lcdTitle").textContent = titles[state.screen] || "서울교통공사";
  el("btnPrev").textContent = isEn ? "← Back" : isJa ? "← 戻る" : isZh ? "← 返回" : "← 이전";
  el("btnHome").textContent = isEn ? "🏠 Home" : isJa ? "🏠 最初へ" : isZh ? "🏠 首页" : "🏠 처음으로";
  el("btnZoom").textContent = isEn ? "🔍 Zoom" : isJa ? "🔍 拡大" : isZh ? "🔍 放大" : "🔍 확대";
  el("btnContrast").textContent = isEn ? "◐ Contrast" : isJa ? "◐ 高コントラスト" : isZh ? "◐ 高对比度" : "◐ 고대비";
  el("btnPrev").disabled = state.history.length === 0 || state.screen === "reloading";

  if (state.screen === "home") {
    const noticeTxt = isEn
      ? "No transfer between 1-way & Commuter pass at Seoul Station (L1/L4/AREX ↔ Gyeongui)"
      : isJa
      ? "定期券・1回券の乗換不可：ソウル駅（1・4号線・空港鉄道 ↔ 京義中央線）"
      : isZh
      ? "定期票·单程票不可换乘：首尔站（1·4号线·机场铁路 ↔ 京义中央线）"
      : "정기권·1회용 환승 불가: 서울역 (1·4호선·공항철도 ↔ 경의중앙선)";
    body.innerHTML = `
      <div class="home-notice">${noticeTxt}</div>
      <div class="home-grid-5">
        <button class="hc-btn c1" id="btnHomeSingle" type="button">
          <div><div class="hc-t">${isEn ? "Single<br/>Ticket" : isJa ? "1回券<br/>発売" : isZh ? "单程票<br/>发售" : "1회권<br/>발매"}</div><div class="hc-s">${KS.s1}</div></div>
          <div class="hc-i">🎫</div>
        </button>
        <button class="hc-btn c2" id="btnHomeSenior" type="button">
          <div><div class="hc-t">${isEn ? "Senior<br/>Ticket" : isJa ? "敬老<br/>優待券" : isZh ? "敬老<br/>优待票" : "우대권<br/>발매"}</div><div class="hc-s">${KS.s2}</div></div>
          <div class="hc-i">🪪</div>
        </button>
        <button class="hc-btn c3" id="btnHomeReload" type="button">
          <div><div class="hc-t">${isEn ? "Transit<br/>Reload" : isJa ? "カード<br/>チャージ" : isZh ? "交通卡<br/>充值" : "교통카드<br/>충전"}</div><div class="hc-s">${KS.s3}</div></div>
          <div class="hc-i">💳</div>
        </button>
        <button class="hc-btn c4" id="btnHomeBuy" type="button">
          <div><div class="hc-t">${isEn ? "Buy<br/>Card" : isJa ? "カード<br/>購入" : isZh ? "购买<br/>新卡" : "교통카드<br/>구매"}</div><div class="hc-s">${KS.s4}</div></div>
          <div class="hc-i">🏷️</div>
        </button>
        <button class="hc-btn c5" id="btnHomeRefund" type="button">
          <div><div class="hc-t">${isEn ? "Refund /<br/>Reuse" : isJa ? "払戻<br/>券種変更" : isZh ? "退票<br/>变更" : "환불<br/>권종변경"}</div><div class="hc-s">${KS.s5}</div></div>
          <div class="hc-i">🔄</div>
        </button>
      </div>
      <div class="lang-row">
        <button class="kl-btn ${state.kioskLang === "ko" ? "active" : ""}" data-kl="ko" type="button">한국어</button>
        <button class="kl-btn ${state.kioskLang === "ko" && state.coachLang === "en" ? "pulse-en" : ""} ${state.kioskLang === "en" ? "active" : ""}" data-kl="en" type="button">ENGLISH</button>
        <button class="kl-btn ${state.kioskLang === "ko" && state.coachLang === "ja" ? "pulse-en" : ""} ${state.kioskLang === "ja" ? "active" : ""}" data-kl="ja" type="button">日本語</button>
        <button class="kl-btn ${state.kioskLang === "ko" && state.coachLang === "zh" ? "pulse-en" : ""} ${state.kioskLang === "zh" ? "active" : ""}" data-kl="zh" type="button">中國語</button>
      </div>
    `;
    el("btnHomeSingle").onclick = () => { state.doneSet.add("home"); navigate("station_search"); };
    el("btnHomeSenior").onclick = () => navigate("info_senior");
    el("btnHomeBuy").onclick = () => navigate("info_buy");
    el("btnHomeRefund").onclick = () => navigate("info_refund");
    el("btnHomeReload").onclick = () => {
      state.doneSet.add("menu");
      if (state.tmoneyPlaced) { state.doneSet.add("pad"); navigate("reload_amount"); }
      else navigate("place_card_prompt");
    };
    body.querySelectorAll(".kl-btn").forEach((b) => {
      b.onclick = () => {
        playTouchBeep();
        state.kioskLang = b.dataset.kl;
        if (["en", "ja", "zh"].includes(state.kioskLang)) {
          state.coachLang = state.kioskLang;
          document.querySelectorAll(".v-btn[data-coach]").forEach((x) => {
            x.classList.toggle("active", x.dataset.coach === state.coachLang);
          });
          applyUiLanguage();
        }
        render();
      };
    });
  } else if (state.screen === "station_search") {
    const matched = state.chosung ? STATIONS.filter((s) => matchStation(s, state.chosung)) : STATIONS;
    const chosungLbl = isEn ? "Input: " : isJa ? "入力: " : isZh ? "输入: " : "초성: ";
    const noMatchTxt = isEn ? `No match. Press ${KS.stClr}` : isJa ? `一致なし。「${KS.stClr}」を押してください` : isZh ? `无匹配，请按 ${KS.stClr}` : `검색 결과 없음. ${KS.stClr} 버튼을 누르세요`;
    body.innerHTML = `
      <div class="search-bar">
        <span>${state.chosung ? chosungLbl + state.chosung : KS.stTip}</span>
        <small style="color:#184b9c;">${state.selectedStation ? `${KS.stSel}: ${state.selectedStation.name}` : `${matched.length} ${KS.stFound}`}</small>
      </div>
      <div class="st-chips">
        ${
          matched.length > 0
            ? matched.slice(0, 8).map((s) => `<button class="st-chip ${state.selectedStation && state.selectedStation.name === s.name ? "selected" : ""}" data-st="${s.name}" type="button">${s.name} · ${s.en.split(" (")[0]}</button>`).join("")
            : `<div style="grid-column:1/-1;text-align:center;font-size:8.5px;color:#c62828;font-weight:800;padding:4px;">${noMatchTxt}</div>`
        }
      </div>
      <div class="kp-wrap">
        <div class="kp-keys">
          ${["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"].map((k) => `<button class="k-dark" data-k="${k}" type="button">${k}</button>`).join("")}
        </div>
        <div class="k-acts">
          <button class="k-blue" id="btnKClear" type="button">${KS.stClr}</button>
          <button class="k-blue" id="btnKOk" type="button" ${!state.selectedStation && matched.length === 0 ? "disabled" : ""}>${KS.stOk}</button>
        </div>
      </div>
    `;
    act.innerHTML = `<button class="act-blue" id="btnKOkFoot" type="button" ${!state.selectedStation && matched.length === 0 ? "disabled" : ""}>${KS.stOk}</button>`;
    const confirmStation = () => {
      if (!state.selectedStation && matched.length > 0) state.selectedStation = matched[0];
      if (!state.selectedStation) return;
      if (state.adultCount === 0 && state.childCount === 0) state.adultCount = 1;
      state.doneSet.add("station");
      navigate("ticket_count");
    };
    body.querySelectorAll("[data-st]").forEach((b) => {
      b.onclick = () => {
        playTouchBeep();
        state.selectedStation = matched.find((s) => s.name === b.dataset.st) || STATIONS.find((s) => s.name === b.dataset.st);
        render();
      };
    });
    body.querySelectorAll("[data-k]").forEach((b) => {
      b.onclick = () => {
        playTouchBeep();
        if (state.chosung.length < 6) state.chosung += b.dataset.k;
        const m = STATIONS.filter((s) => matchStation(s, state.chosung));
        state.selectedStation = m.length === 1 ? m[0] : null;
        render();
      };
    });
    el("btnKClear").onclick = () => {
      playTouchBeep();
      state.chosung = state.chosung.slice(0, -1);
      const m = state.chosung ? STATIONS.filter((s) => matchStation(s, state.chosung)) : STATIONS;
      state.selectedStation = m.length === 1 ? m[0] : null;
      render();
    };
    el("btnKOk").onclick = confirmStation;
    el("btnKOkFoot").onclick = confirmStation;
  } else if (state.screen === "ticket_count") {
    const { fareSum, depSum, total, count } = getTicketTotal();
    body.innerHTML = `
      <div class="sum-bar"><div>${state.selectedStation.name} ${KS.cntTo}</div><div>${KS.cntAdult} <span class="y">${state.adultCount}</span></div><div>${KS.cntChild} <span class="y">${state.childCount}</span></div></div>
      <div class="cnt-layout">
        <div class="fare-card">
          <div>${KS.cntFare}: ${fareSum.toLocaleString()}원</div>
          <div>${KS.cntDep}: ${depSum.toLocaleString()}원</div>
          <div class="fare-total">${KS.cntTot}: ${total.toLocaleString()}원</div>
        </div>
        <div class="cnt-box">
          <h4>${kl === "ko" ? `일반용 (${KS.cntAdult})` : KS.cntAdult}</h4>
          <div class="cnt-grid">
            ${[1,2,3,4,5].map((n) => `<button class="c-btn ${state.adultCount===n?"active":""}" data-a="${n}" type="button">${n}</button>`).join("")}
            <button class="c-btn cancel" data-a="0" type="button">${KS.cntCancel}</button>
          </div>
        </div>
        <div class="cnt-box">
          <h4>${kl === "ko" ? `어린이용 (${KS.cntChild})` : KS.cntChild}</h4>
          <div class="cnt-grid">
            ${[1,2,3,4,5].map((n) => `<button class="c-btn ${state.childCount===n?"active":""}" data-c="${n}" type="button">${n}</button>`).join("")}
            <button class="c-btn cancel" data-c="0" type="button">${KS.cntCancel}</button>
          </div>
        </div>
      </div>
      <div class="red-note">${KS.cntRed}</div>
    `;
    act.innerHTML = `<button class="act-blue" id="btnCntOk" type="button" ${count === 0 ? "disabled" : ""}>${KS.stOk}</button>`;
    body.querySelectorAll("[data-a]").forEach((b) => { b.onclick = () => { playTouchBeep(); state.adultCount = Number(b.dataset.a); render(); }; });
    body.querySelectorAll("[data-c]").forEach((b) => { b.onclick = () => { playTouchBeep(); state.childCount = Number(b.dataset.c); render(); }; });
    el("btnCntOk").onclick = () => { state.doneSet.add("count"); navigate("pay_method"); };
  } else if (state.screen === "pay_method") {
    const { total } = getTicketTotal();
    body.innerHTML = `
      <div class="home-notice">${KS.payTot}: <strong>${total.toLocaleString()}원</strong> (${KS.payFee})</div>
      <div class="pay-cards">
        <button class="pay-big" id="btnGoCard" type="button">
          <div class="ico">💳</div>
          <div class="ttl">${KS.payCardT}</div>
          <div class="sub">Visa / Mastercard (2026.03+)</div>
        </button>
        <button class="pay-big" id="btnGoCash" type="button">
          <div class="ico">💵</div>
          <div class="ttl">${KS.payCashT}</div>
          <div class="sub">${KS.payCashS}</div>
        </button>
      </div>
    `;
    el("btnGoCard").onclick = () => { state.payMethod = "card"; navigate("card_tap"); };
    el("btnGoCash").onclick = () => { state.payMethod = "cash"; navigate("cash_insert"); };
  } else if (state.screen === "card_tap") {
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:28px;">💳</div>
        <div style="font-size:12px;font-weight:900;">${KS.tapT}</div>
        <div class="led-blink-bar"><span class="led-dot"></span>${KS.tapB}</div>
      </div>
    `;
  } else if (state.screen === "cash_insert") {
    const { depSum, total } = getTicketTotal();
    const change = Math.max(0, state.insertedCash - total);
    body.innerHTML = `
      <div class="cash-split">
        <div class="cash-rows">
          <div class="cr"><span>${KS.cDep}</span><span>${depSum.toLocaleString()}원</span></div>
          <div class="cr"><span>${KS.cTot}</span><span>${total.toLocaleString()}원</span></div>
          <div class="cr"><span>${KS.cIn}</span><span>${state.insertedCash.toLocaleString()}원</span></div>
          <div class="cr hi"><span>${KS.cChg}</span><span>${change.toLocaleString()}원</span></div>
        </div>
        <div class="cash-guide-box">
          <div style="font-size:20px;">💵</div>
          <strong style="color:#c62828;">${KS.cMax}</strong>
          <span>${KS.cSlot}</span>
        </div>
      </div>
    `;
  } else if (state.screen === "single_done") {
    el("spotTray").hidden = false;
    el("wGate").hidden = false;
    el("wRefund").hidden = true;
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:24px;">🎫✅</div>
        <div style="font-size:11.5px;font-weight:900;">${KS.doneT}</div>
        <div style="font-size:9px;color:#334155;">${KS.doneB}</div>
      </div>
    `;
    act.innerHTML = `<button class="act-blue" id="btnPrintReceipt" type="button">${KS.doneRec}</button>`;
    el("btnPrintReceipt").onclick = () => {
      playTouchBeep();
      const rMsg = {
        en: "🧾 Receipt printed! Now take your card from the tray below and tap at the Ticket Gate.",
        ja: "🧾 領収書を発行しました！下の取出口からカードを取って改札へ進みましょう。",
        zh: "🧾 已打印收据！请从下方取卡口拿卡前往闸机进站。"
      };
      answerQuestion(rMsg[state.coachLang] || rMsg.en, `${state.coachLang}_receipt_ok.mp3`);
    };
  } else if (state.screen === "place_card_prompt") {
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:26px;">🟦💳</div>
        <div style="font-size:11.5px;font-weight:900;">${kl === "ko" ? "교통카드를 파란색 패드에 올려주세요" : KS.padT}</div>
        <div class="led-blink-bar"><span class="led-dot"></span>${KS.padB}</div>
      </div>
    `;
  } else if (state.screen === "reload_amount") {
    const amts = [1000,2000,3000,4000,5000,6000,7000,10000,20000,30000,50000];
    body.innerHTML = `
      <div class="sum-bar"><div>${KS.relPre}</div><div></div><div class="y">${state.tmoneyBalance.toLocaleString()}원</div></div>
      <div class="reload-grid">
        ${amts.map((a) => `<button class="r-amt" data-amt="${a}" type="button">${a.toLocaleString()}</button>`).join("")}
        <button class="r-amt etc" id="btnEtc" type="button">${KS.relEtc}</button>
      </div>
      <div class="red-note">${KS.relRed}</div>
    `;
    body.querySelectorAll("[data-amt]").forEach((b) => {
      b.onclick = () => { state.reloadAmount = Number(b.dataset.amt); state.doneSet.add("amt"); navigate("reload_cash"); };
    });
    el("btnEtc").onclick = () => { state.reloadAmount = 15000; state.doneSet.add("amt"); navigate("reload_cash"); };
  } else if (state.screen === "reload_cash") {
    body.innerHTML = `
      <div class="cash-split">
        <div class="cash-rows">
          <div class="cr"><span>${KS.cPre}</span><span>${state.tmoneyBalance.toLocaleString()}원</span></div>
          <div class="cr"><span>${KS.cAft}</span><span>${(state.tmoneyBalance + state.reloadAmount).toLocaleString()}원</span></div>
          <div class="cr"><span>${KS.cAmt}</span><span>${state.reloadAmount.toLocaleString()}원</span></div>
          <div class="cr hi"><span>${KS.cIn}</span><span>${state.reloadInserted.toLocaleString()}원</span></div>
        </div>
        <div class="cash-guide-box">
          <div class="led-blink-bar"><span class="led-dot"></span>${KS.cKeep}</div>
          <span>${KS.cFeed}: <strong>${state.reloadAmount.toLocaleString()}원</strong></span>
        </div>
      </div>
    `;
  } else if (state.screen === "reloading") {
    body.innerHTML = `
      <div class="full-banner-box">
        <div class="spinner"></div>
        <div style="font-size:12px;font-weight:900;">${KS.relIng}</div>
        <div style="font-size:9.5px;color:#c62828;font-weight:800;">${KS.relWarn}</div>
      </div>
    `;
  } else if (state.screen === "reload_done") {
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:26px;">✅💳</div>
        <div style="font-size:11.5px;font-weight:900;">${KS.relDone}</div>
        <div style="font-size:10px;color:#184b9c;font-weight:800;">${KS.relBal}: ${state.tmoneyBalance.toLocaleString()}원</div>
      </div>
    `;
  } else if (state.screen === "info_senior") {
    const t = isEn ? ["Senior / Welfare Free Ticket", "Korean residents 65+ with Korean ID only. Foreign tourists cannot use this menu.<br/>Press <strong>← Back</strong> below to return."]
      : isJa ? ["敬老・福祉優待券（韓国居住者専用）", "韓国の住民登録証を持つ65歳以上のみ利用可能です。外国人観光客は利用できません。<br/>下の<strong>← 戻る</strong>を押してください。"]
      : isZh ? ["敬老·福利优待票（仅限韩国居民）", "仅限持有韩国身份证的65岁以上居民使用，外国游客无法使用。<br/>请按下方<strong>← 返回</strong>。"]
      : ["우대권 발매 (만 65세 이상·복지카드 전용)", "신분증/복지카드 소지자 전용입니다. 일반 승객은 <strong>← 이전</strong>을 눌러주세요."];
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:22px;">🪪</div>
        <div style="font-size:11px;font-weight:900;">${t[0]}</div>
        <div style="font-size:8.5px;color:#334155;">${t[1]}</div>
      </div>
    `;
  } else if (state.screen === "info_buy") {
    const t = isEn ? ["Buy New Transit Card (Climate / T-money)", "Unlimited Seoul pass <strong>Climate Card (1–7 days)</strong> accepts foreign Visa/Mastercard!<br/>Press <strong>← Back</strong> to try Single Ticket or T-money Reload."]
      : isJa ? ["交通カード購入（気候同行カード / T-money）", "ソウル乗り放題<strong>気候同行カード（1〜7日券）</strong>は海外カード決済可！<br/>下の<strong>← 戻る</strong>を押してください。"]
      : isZh ? ["购买新交通卡（气候同行卡 / T-money）", "首尔无限次<strong>气候同行卡（1~7日券）</strong>支持海外Visa/Mastercard！<br/>请按下方<strong>← 返回</strong>。"]
      : ["교통카드 구매 (기후동행카드 / 티머니)", "기후동행카드(1~7일권)는 해외카드 결제가 가능합니다. <strong>← 이전</strong>을 눌러 돌아가세요."];
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:22px;">🏷️</div>
        <div style="font-size:11px;font-weight:900;">${t[0]}</div>
        <div style="font-size:8.5px;color:#334155;">${t[1]}</div>
      </div>
    `;
  } else if (state.screen === "info_refund") {
    const t = isEn ? ["Unused Ticket Refund / Age Change", "For <strong>unused</strong> tickets only. For your <strong>500원 deposit AFTER arriving & exiting</strong>, use the green Deposit Refund Machine!"]
      : isJa ? ["未使用切符の払戻・券種変更", "<strong>未使用</strong>の切符のみ対象です。乗車・降車後の<strong>保証金500ウォン返金</strong>は緑色の保証金返還機をご利用ください！"]
      : isZh ? ["未使用车票退票・票种变更", "仅限<strong>未使用</strong>车票。到达目的地出站后退还<strong>500韩元押金</strong>请使用绿色押金退还机！"]
      : ["환불 · 권종변경 (미사용 승차권 전용)", "미사용 승차권만 가능합니다. 하차 후 <strong>보증금 500원 환급</strong>은 개찰구 밖 초록색 환급기를 이용하세요."];
    body.innerHTML = `
      <div class="full-banner-box">
        <div style="font-size:22px;">🔄</div>
        <div style="font-size:11px;font-weight:900;">${t[0]}</div>
        <div style="font-size:8.5px;color:#334155;">${t[1]}</div>
      </div>
    `;
  }

  renderCoach();
  updateHardware();
}

function showBillAnim() {
  const b = el("billAnim");
  b.hidden = false;
  setTimeout(() => { b.hidden = true; }, 450);
}

function insertCashBill(amt) {
  playTouchBeep();
  if (state.screen === "cash_insert") {
    showBillAnim();
    state.insertedCash += amt;
    if (state.insertedCash >= getTicketTotal().total) {
      state.doneSet.add("pay");
      navigate("single_done");
    } else render();
  } else if (state.screen === "reload_cash") {
    showBillAnim();
    state.reloadInserted += amt;
    if (state.reloadInserted >= state.reloadAmount) {
      state.doneSet.add("cash");
      navigate("reloading");
      setTimeout(() => {
        state.tmoneyBalance += state.reloadAmount;
        navigate("reload_done");
      }, 1800);
    } else render();
  }
}

function handlePad() {
  playTouchBeep();
  if (state.screen === "reload_done") {
    state.tmoneyPlaced = false;
    state.doneSet.add("pickup");
    updateHardware();
    renderCoach();
    const doneMsg = {
      en: "Mission 2 complete! Now walk to the silver Ticket Gates, tap your T-money card on the top sensor pad ('삑!'), and enjoy your ride in Seoul! (You can also try Mission 3: Fare Adjust above.)",
      ja: "ミッション2完了！銀色の改札機へ行き、上のセンサーにT-moneyを軽くタッチ（「ピッ！」）して乗車してください！",
      zh: "任务2完成！现在前往银色闸机，把T-money卡轻触顶部感应区（“嘀！”）即可进站乘车！"
    };
    answerQuestion(doneMsg[state.coachLang] || doneMsg.en, `${state.coachLang}_m2_done.mp3`);
    return;
  }
  state.tmoneyPlaced = true;
  state.doneSet.add("pad");
  if (state.screen === "place_card_prompt" || state.screen === "home") {
    state.mission = "reload";
    document.querySelectorAll(".m-btn").forEach((x) => x.classList.toggle("active", x.dataset.mission === "reload"));
    state.doneSet.add("menu");
    navigate("reload_amount");
  } else render();
}

function handleCard() {
  if (state.screen !== "card_tap") return;
  playTouchBeep();
  state.doneSet.add("pay");
  navigate("single_done");
}

// Event Bindings
el("btnWalkIn").onclick = walkToKiosk;
el("btnBackHall").onclick = backToHall;
el("spotCard").onclick = handleCard;
el("wCard").onclick = handleCard;
el("spotPad").onclick = handlePad;
el("wTmoney").onclick = handlePad;
el("spotBills").onclick = () => insertCashBill(10000);
document.querySelectorAll(".wd-btn.cash").forEach((b) => {
  b.onclick = () => insertCashBill(Number(b.dataset.bill));
});
el("spotTray").onclick = () => {
  playTouchBeep();
  el("spotTray").hidden = true;
  el("wGate").classList.add("pulse");
  const trayMsg = {
    en: "🎫 Card picked up! Now click the glowing blue '🚇 Tap at Ticket Gate →' button at the bottom to board the subway! (You will refund the 500원 deposit AFTER riding.)",
    ja: "🎫 カードを受け取りました！次は下の光っている「🚇 Tap at Ticket Gate →」を押して改札を通過しましょう！（500ウォン返金は降車後です）",
    zh: "🎫 已取卡！请点击下方闪烁的蓝色「🚇 Tap at Ticket Gate →」按钮刷卡进站！（500韩元押金在到达下车后再退）"
  };
  answerQuestion(trayMsg[state.coachLang] || trayMsg.en, `${state.coachLang}_tray_pickup.mp3`);
};
el("wGate").onclick = walkToGate;
el("wRefund").onclick = walkToRefund;
el("spotGatePad").onclick = () => {
  playTouchBeep();
  el("spotGatePad").hidden = true;
  el("gatePassBanner").hidden = false;
};
el("btnGoRefundFromGate").onclick = walkToRefund;

el("spotRefIn").onclick = () => {
  playCoinClink();
  el("spotRefIn").classList.remove("pulse-target");
  el("spotRefCoin").hidden = false;
};
el("spotRefCoin").onclick = () => {
  playTouchBeep();
  el("spotRefCoin").hidden = true;
  state.doneSet.add("pickup");
  renderCoach("refund_view");
  const m1DoneMsg = {
    en: "Mission 1 complete! Put that 500 won coin in your pocket and head straight up the stairs to exit the station! Next, try Mission 2 (T-money Reload) or Mission 3 (Fare Adjust) at the top.",
    ja: "ミッション1完了！500ウォン硬貨を受け取ったら、そのまま駅の出口へお進みください。次は上の「T-moneyチャージ」や「精算機」もお試しください！",
    zh: "任务1完成！收好这枚500韩元硬币，就可以直接出站了！接下来可以试试顶部的「T-money充值」或「补票精算机」。"
  };
  answerQuestion(m1DoneMsg[state.coachLang] || m1DoneMsg.en, `${state.coachLang}_m1_done.mp3`);
};

function callStationStaff() {
  playTouchBeep();
  const callMsg = {
    en: "📞 Calling Station Staff (역 직원 연결): If your card gets stuck, cash isn't returned, or you see an error, don't panic! Press the red/labeled 'Call (역 직원 통화)' button on the right side of the machine and wait right there—station staff will assist you remotely or come out within 1 minute.",
    ja: "📞 駅員呼び出し（역 직원 연결）：カードが詰まった・お釣りが出ない・エラーが出た時は焦らず、機械右側の赤い「通話（역 직원 통화）」ボタンを押してそのままお待ちください。1分以内に駅員が遠隔または直接対応してくれます！",
    zh: "📞 呼叫站务员（역 직원 연결）：如果遇到吞卡、未找零或机器报错，请不要慌！按下机器右侧红色的「通话（역 직원 통화）」按钮并在原地等候，站务员会在1分钟内远程或现场协助您！"
  };
  answerQuestion(callMsg[state.coachLang] || callMsg.en, `${state.coachLang}_staff_call.mp3`);
}

el("spotCall").onclick = callStationStaff;
el("wCall").onclick = callStationStaff;
el("spotAdjCall").onclick = callStationStaff;

el("spotAdjPad").onclick = () => {
  if (adjustStep !== "adjust_pad") return;
  playTouchBeep();
  adjustStep = "adjust_pay";
  renderAdjust();
};
el("spotAdjCoin").onclick = () => {
  if (adjustStep !== "adjust_pay") return;
  playCoinClink();
  adjustStep = "adjust_done";
  renderAdjust();
};
el("spotAdjBill").onclick = () => {
  if (adjustStep !== "adjust_pay") return;
  playTouchBeep();
  el("spotAdjRet").hidden = false;
  adjustStep = "adjust_done";
  renderAdjust();
};

el("btnPrev").onclick = () => { if (state.history.length > 0) { state.screen = state.history.pop(); render(); } };
el("btnHome").onclick = () => resetMission(state.mission);
el("btnZoom").onclick = () => { state.zoomed = !state.zoomed; el("embeddedLcd").classList.toggle("zoomed", state.zoomed); };
el("btnContrast").onclick = () => { state.highContrast = !state.highContrast; el("embeddedLcd").classList.toggle("high-contrast", state.highContrast); };

document.querySelectorAll(".m-btn").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".m-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    resetMission(b.dataset.mission);
  };
});

document.querySelectorAll(".v-btn[data-coach]").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".v-btn[data-coach]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    state.coachLang = b.dataset.coach;
    if (state.kioskLang !== "ko") {
      state.kioskLang = state.coachLang;
    }
    if (state.view === "adjust" || state.adjLang !== "ko") {
      state.adjLang = state.coachLang;
    }
    applyUiLanguage();
    if (state.view === "kiosk") render();
    else renderCoach();
  };
});

// ============================================================
// FULL UI LOCALIZATION (EN / JA / ZH) & FLOW GUIDE MODAL
// ============================================================
const UI_LOCALE = {
  en: {
    mSingle: "🎫 Single Ticket (1회권)",
    mReload: "💳 T-money Reload (충전)",
    mAdjust: "⚖️ Fare Adjust (정산기)",
    mFlow: "🗺️ Subway Flow Guide",
    hallTitle: "Walk up to the ticket machine just like in real life.",
    hallDesc: "Follow the yellow tactile strip to the brushed-metal Ticket Kiosk ahead. Hear real station footsteps, Korean machine audio, and English coaching.",
    btnFlowHall: "🗺️ How Seoul Subway Works (Enter → Exit)",
    btnWalk: "🚶 Walk Up to the Kiosk →",
    backHall: "↩ Back to Hall",
    playCoach: "🎧 Hear English Coach",
    playKr: "🔊 Hear Korean Machine",
    qaTitle: "❓ Stuck? Ask Coach (Text + Voice)",
    qaPh: "Ask e.g. 'card declined', '500 won', 'cash'...",
    qaSend: "Ask",
    flowTitle: "Seoul Subway: Full Journey (Enter → Exit)",
    flowSub: "Understand the 5-step station flow before touching the machine:",
    flowStart: "🚶 Got It! Practice on the Machine →",
    flowSteps: [
      ["1. Prepare Ticket", "Buy a Single Journey Card (foreign card/cash, +500원 deposit) or reload T-money (cash only) at the kiosk."],
      ["2. Tap Gate to Enter", "Do NOT insert into a slot! Tap your plastic card or T-money on the sensor on top of the gate ('삑!')."],
      ["3. Ride & Watch Stops", "Check the station number (e.g. 424 Myeongdong) on screen/announcements and get off."],
      ["4. Exit Gate (or Adjust)", "Tap your card on the exit gate. If blocked by low balance, use the Fare Adjust machine just inside the gate!"],
      ["5. Refund 500원 Deposit", "For Single Journey Cards, drop the card into the green Refund Machine outside the gate to get 500원 back!"]
    ]
  },
  ja: {
    mSingle: "🎫 1回券発売",
    mReload: "💳 T-moneyチャージ",
    mAdjust: "⚖️ 精算機",
    mFlow: "🗺️ 地下鉄の乗り方全体",
    hallTitle: "実際の駅のように券売機まで歩いてみましょう。",
    hallDesc: "点字ブロックに沿って券売機へ向かいます。足音・韓国語の機械音声・日本語コーチガイドで練習できます。",
    btnFlowHall: "🗺️ 改札の入り方〜出方（全体手順）",
    btnWalk: "🚶 券売機の前へ進む →",
    backHall: "↩ 駅コンコースへ",
    playCoach: "🎧 日本語コーチを聴く",
    playKr: "🔊 韓国語機械音を聴く",
    qaTitle: "❓ 困った時のQ&A（テキスト＋音声）",
    qaPh: "例: card, 500, cash など質問を入力...",
    qaSend: "質問",
    flowTitle: "ソウル地下鉄：乗車から降車・返金までの流れ",
    flowSub: "機械を操作する前に、改札を通ってから出るまでの5ステップを確認しましょう：",
    flowStart: "🚶 わかりました！券売機で練習する →",
    flowSteps: [
      ["1. 切符/カード準備", "券売機で1回用カード（海外カード/現金、保証金500ウォン）を買うか、T-moneyを現金チャージします。"],
      ["2. 改札はタッチして入場", "差込口はありません！改札の上のセンサーに「ピッ！」と軽くタッチして入ります。"],
      ["3. 乗車・駅番号を確認", "車内案内や駅番号（例：424 明洞）を見て目的の駅で降ります。"],
      ["4. 改札を出る（精算機）", "降りたら改札にタッチして出ます。残高不足で開かない時は改札内の精算機を使います！"],
      ["5. 保証金500ウォン返還", "1回用カードは改札を出た横の緑の「保証金返還機」に入れると500ウォン硬貨が戻ります！"]
    ]
  },
  zh: {
    mSingle: "🎫 单程票购买",
    mReload: "💳 T-money充值",
    mAdjust: "⚖️ 补票精算机",
    mFlow: "🗺️ 地铁乘车全流程",
    hallTitle: "像在真实韩国地铁站一样走到购票机前。",
    hallDesc: "沿着盲道走到售票机前，体验真实脚步声、韩语机器语音和中文教练指导。",
    btnFlowHall: "🗺️ 先看进站到出站完整路线",
    btnWalk: "🚶 走到购票机前 →",
    backHall: "↩ 返回大厅",
    playCoach: "🎧 听中文教练讲解",
    playKr: "🔊 听韩语机器原声",
    qaTitle: "❓ 遇到问题？问教练（文字+语音）",
    qaPh: "输入关键词如 card, 500, cash...",
    qaSend: "提问",
    flowTitle: "首尔地铁：从进站到出站退押金全流程",
    flowSub: "操作机器前，先花10秒了解坐韩国地铁的5个步骤：",
    flowStart: "🚶 明白了！去机器上练习 →",
    flowSteps: [
      ["1. 买票或充值", "在购票机买单程塑料卡（支持海外卡/现金，含500韩元押金）或给T-money充值（仅现金）。"],
      ["2. 刷卡进闸机", "不用插卡！像交通卡一样，把卡轻触闸机顶部感应区“嘀！”一声即可进站。"],
      ["3. 乘车看站号", "留意车厢屏幕和站名编号（如 424 明洞），到站后下车。"],
      ["4. 刷卡出站（或补票）", "在出口闸机再次刷卡。若余额不足被拦住，使用闸机内侧的补票精算机即可！"],
      ["5. 退回500韩元押金", "单程卡出站后，投入闸机旁绿色“退押金机”，即可领回500韩元硬币！"]
    ]
  }
};

function applyUiLanguage() {
  const t = UI_LOCALE[state.coachLang] || UI_LOCALE.en;
  document.querySelector("[data-mission='single']").textContent = t.mSingle;
  document.querySelector("[data-mission='reload']").textContent = t.mReload;
  document.querySelector("[data-mission='adjust']").textContent = t.mAdjust;
  el("btnOpenFlow").textContent = t.mFlow;
  document.querySelector("#hallPrompt h2").textContent = t.hallTitle;
  document.querySelector("#hallPrompt p").textContent = t.hallDesc;
  el("btnOpenFlowHall").textContent = t.btnFlowHall;
  el("btnWalkIn").textContent = t.btnWalk;
  el("btnBackHall").textContent = t.backHall;
  el("btnPlayEn").textContent = t.playCoach;
  el("btnPlayKr").textContent = t.playKr;
  document.querySelector(".qa-title").textContent = t.qaTitle;
  el("qaInput").placeholder = t.qaPh;
  document.querySelector(".qa-send").textContent = t.qaSend;

  el("fmTitle").textContent = t.flowTitle;
  el("fmSub").textContent = t.flowSub;
  el("btnStartFromFlow").textContent = t.flowStart;
  el("fmSteps").innerHTML = t.flowSteps
    .map(([title, desc], idx) => `<div class="fm-card"><span class="fm-num">STEP ${idx + 1}</span><h4>${title}</h4><p>${desc}</p></div>`)
    .join("");

  // Localize physical hotspot labels too (e.g. Fare Adjust change tray)
  const adjRet = document.querySelector("#spotAdjRet .coin-drop");
  if (adjRet) adjRet.textContent = state.coachLang === "ja" ? "🪙 お釣り!" : state.coachLang === "zh" ? "🪙 找零!" : "🪙 Change!";
  if (state.view === "adjust") renderAdjust();
  const adjPadTip = document.querySelector("#spotAdjPad .spot-tip");
  if (adjPadTip) adjPadTip.textContent = state.coachLang === "ja" ? "カードを置く" : state.coachLang === "zh" ? "放卡" : "Place Card";
  const refInTip = document.querySelector("#spotRefIn .spot-tip");
  if (refInTip) refInTip.textContent = state.coachLang === "ja" ? "カード投入" : state.coachLang === "zh" ? "插卡" : "Insert Card";
  el("wCall").textContent = state.coachLang === "ja" ? "📞 駅員呼出" : state.coachLang === "zh" ? "📞 呼叫站务员" : "📞 Call Staff (직원 호출)";
  el("wGate").textContent = state.coachLang === "ja" ? "🚇 改札にタッチ →" : state.coachLang === "zh" ? "🚇 刷卡进闸机 →" : "🚇 Tap at Ticket Gate →";
  if (state.view === "kiosk") render();
}

el("btnOpenFlow").onclick = () => {
  applyUiLanguage();
  el("flowModal").hidden = false;
  if (state.audioOn) playMp3(`assets/audio/${state.coachLang}_flow_overview.mp3`);
};
el("btnOpenFlowHall").onclick = () => {
  applyUiLanguage();
  el("flowModal").hidden = false;
  if (state.audioOn) playMp3(`assets/audio/${state.coachLang}_flow_overview.mp3`);
};
el("btnCloseFlow").onclick = () => { stopAllVoice(); el("flowModal").hidden = true; };
el("btnStartFromFlow").onclick = () => {
  stopAllVoice();
  el("flowModal").hidden = true;
  if (state.view === "hall") walkToKiosk();
};
applyUiLanguage();

el("btnAudioToggle").onclick = () => {
  state.audioOn = !state.audioOn;
  el("btnAudioToggle").textContent = state.audioOn ? "🔊 Dual Voice ON" : "🔇 Voice OFF";
  el("btnAudioToggle").classList.toggle("muted", !state.audioOn);
  if (!state.audioOn) stopAllVoice();
};

el("btnPlayEn").onclick = () => {
  const key = getCoachKey();
  const coachLangCode = state.coachLang === "ja" ? "ja-JP" : state.coachLang === "zh" ? "zh-CN" : "en-US";
  speakOne(el("cfEn").textContent, coachLangCode, `assets/audio/${state.coachLang}_${key}.mp3`);
};
el("btnPlayKr").onclick = () => {
  const key = getCoachKey();
  speakOne(el("cfKr").textContent, "ko-KR", `assets/audio/kr_${key}.mp3`);
};

// ============================================================
// INTERACTIVE Q&A ASSISTANT (ENGLISH TEXT + VOICE)
// ============================================================
const QA_KB = [
  {
    keys: ["visa", "master", "declined", "credit", "foreign", "fail", "error", "카드", "해외"],
    q: "My foreign card isn't working!",
    a: "Two important rules: (1) Since March 2026, foreign Visa/Mastercard works ONLY for Single Journey Tickets and Climate Card short passes (+3.7% fee). (2) Prepaid T-money reload is CASH ONLY! If your card still declines on a Single Ticket, tap '현금 결제 (Cash)' or visit a convenience store (CU/GS25) with cash.",
    q_ja: "海外カードが使えない！",
    a_ja: "2026年3月以降、海外Visa/Mastercardは「1回券」と「気候同行カード短期券」のみ対応（手数料約3.7%）です。T-moneyチャージは現金のみ！1回券でも通らない場合は「현금 결제（現金）」を選ぶかコンビニをご利用ください。",
    q_zh: "海外银行卡刷不了怎么办？",
    a_zh: "2026年3月起，海外Visa/Mastercard仅限购买「单程票」和「气候同行卡短期券」（手续费约3.7%），T-money充值仅限现金！如果仍被拒，请改选「현금 결제（现金）」或去便利店充值。"
  },
  {
    keys: ["500", "deposit", "refund", "보증금", "환급", "plastic"],
    q: "Why does it add 500 won?",
    a: "Korean single subway tickets are reusable plastic cards, not paper. Every ticket includes a 500 KRW deposit. After exiting the subway gate at your destination, drop the card into the green 'Deposit Refund Machine (보증금 환급기)' to get your 500 won coin back!",
    q_ja: "なぜ500ウォン多く請求されるの？",
    a_ja: "韓国の1回券は再利用プラスチックカードのため、保証金500ウォンが含まれます。降車後、改札横の緑の「保証金返還機」にカードを入れると500ウォン硬貨が戻ります！",
    q_zh: "为什么会多收500韩元？",
    a_zh: "韩国地铁单程票是可重复使用的塑料卡，包含500韩元押金。到达目的地出站后，将卡片投入绿色「退押金机」即可领回500韩元硬币！"
  },
  {
    keys: ["tmoney", "t-money", "reload", "charge", "cash", "티머니", "충전", "현금"],
    q: "Can I reload T-money by card?",
    a: "No! Prepaid T-money card reload at subway kiosks is CASH ONLY (Korean Won bills). Place your card flat on the blue Seoul Metro pad, insert KRW bills, and do NOT lift your card until the screen says Reload Complete.",
    q_ja: "T-moneyはクレカでチャージできる？",
    a_ja: "いいえ、駅の券売機でのT-moneyチャージは「現金のみ」です。青いパッドにカードを置いたままウォン紙幣を入れ、完了表示が出るまで動かさないでください。",
    q_zh: "T-money可以用信用卡充值吗？",
    a_zh: "不行，地铁站内的T-money预付卡充值「仅限现金」。请将卡平放在蓝色感应区，投入韩元纸币，直到屏幕显示充值完成前请勿拿走卡片。"
  },
  {
    keys: ["station", "korean", "search", "english", "find", "역", "한글", "영어"],
    q: "I can't type Korean station names!",
    a: "Tap the 'ENGLISH' button at the bottom of the home screen to switch station search to English letters, or use the '노선검색 (Line Map)' button to tap your station directly on the subway map.",
    q_ja: "ハングルで駅名が入力できない！",
    a_ja: "最初の画面下の「日本語」または「ENGLISH」ボタンを押すと、駅名検索も英語/日本語表記に切り替わります。",
    q_zh: "不会输入韩文站名怎么办？",
    a_zh: "点击首页底部的「中文」或「ENGLISH」按钮，即可将站名搜索切换为中文或英文显示。"
  },
  {
    keys: ["lift", "removed", "early", "blink", "led", "떼", "오류"],
    q: "What if I lifted my card early?",
    a: "If you lift your T-money card while the green LED is blinking, the reload can fail before writing the balance. Leave your card on the blue pad for 2–3 seconds until the screen says '충전이 완료되었습니다 (Reload Complete)'.",
    q_ja: "チャージ中にカードを動かしてしまった！",
    a_ja: "緑のランプが点滅している間にカードを取るとエラーになります。「충전 완료（チャージ完了）」が表示されるまで2〜3秒そのまま置いてください。",
    q_zh: "充值时提前拿走卡片怎么办？",
    a_zh: "绿灯闪烁期间拿走卡片会导致写入失败。请保持卡片平放2~3秒，直到屏幕显示「충전 완료（充值完成）」。"
  },
  {
    keys: ["child", "kid", "age", "어린이", "아이"],
    q: "Who can use a Child ticket?",
    a: "Child tickets (어린이용) are for ages 6 to 12. Children under 6 ride free with an adult. Teens (13–18) use the Adult/Youth (일반용) button on single-ticket machines.",
    q_ja: "子ども料金（어린이용）は何歳まで？",
    a_ja: "子ども（어린이용）は6〜12歳が対象です。6歳未満は大人同伴で無料、13〜18歳は1回券では「일반용（一般・青少年）」を選びます。",
    q_zh: "儿童票（어린이용）适用年龄？",
    a_zh: "儿童票（어린이용）适用于6~12岁；6岁以下在成人陪同下免费；13~18岁在单程票机上选择「일반용（成人/青少年）」。"
  },
  {
    keys: ["climate", "arex", "airport", "incheon", "기후동행", "공항", "인천"],
    q: "Climate Card & Incheon Airport?",
    a: "The Climate Card works on the AREX All-Stop train going TO Incheon Airport, but does NOT work coming FROM Incheon Airport into Seoul, and never works on the AREX Express train. From the airport, use a regular T-money card, single ticket, or express ticket.",
    q_ja: "気候同行カードは仁川空港で使える？",
    a_ja: "気候同行カードはソウル市内から仁川空港へ向かう一般列車では使えますが、仁川空港から市内へ入る時や直通列車では使えません。空港からはT-moneyや1回券をご利用ください。",
    q_zh: "气候同行卡能去仁川机场吗？",
    a_zh: "气候同行卡可以用于从首尔市区前往仁川机场的普通列车，但不能用于从仁川机场进市区，也不能乘坐直达特快列车。从机场出发请使用T-money或单程票。"
  },
  {
    keys: ["wrong", "direction", "platform", "re-entry", "mistake", "반대", "방향"],
    q: "Entered wrong direction/platform?",
    a: "Entered the wrong platform side? With a T-money card, Seoul Metro allows a free same-station re-entry within 10 minutes if you tap out and tap into the opposite gate! If you used a Single Journey Card, press the red Call button for station staff.",
    q_ja: "反対方向のホームに入ってしまった！",
    a_ja: "反対方向のホームに入ってしまった場合、T-moneyなら10分以内であれば同じ駅での再入場が無料になります。1回券の場合は赤い通話ボタンで駅員をお呼びください。",
    q_zh: "走错乘车方向/站台怎么办？",
    a_zh: "如果走错了乘车方向，使用T-money卡在10分钟内同站刷出再刷入对面闸机可免费一次；如果是单程卡，请按红色通话按钮联系站务员。"
  },
  {
    keys: ["transfer", "bus", "tap out", "discount", "환승", "버스"],
    q: "How do bus/subway transfers work?",
    a: "Always tap your card on the exit gate! T-money gives you free or discounted transfers between subway and buses within 30 minutes. Single Journey Cards do NOT include bus transfers and require a separate ticket.",
    q_ja: "バスとの乗り換え割引はある？",
    a_ja: "降りる時は必ず改札にタッチしてください。T-moneyなら30分以内のバス乗り換え割引がありますが、1回券はバス乗り換え割引がありません。",
    q_zh: "换乘公交和地铁有优惠吗？",
    a_zh: "出站时请务必刷卡！使用T-money在30分钟内换乘公交可享免费或优惠换乘，但单程票不支持公交换乘优惠。"
  },
  {
    keys: ["last", "midnight", "hour", "night", "close", "24", "막차", "시간"],
    q: "When is the last subway train?",
    a: "Seoul subways are NOT 24 hours. Most lines stop running between midnight and 1 AM, and even earlier on weekends. Check Naver Map or KakaoMap for exact last-train times.",
    q_ja: "終電は何時頃ですか？",
    a_ja: "ソウル地下鉄は24時間運行ではありません。多くの路線は深夜0時〜1時頃に終電となります。正確な終電時間はNaverマップやKakaoMapで確認してください。",
    q_zh: "首尔地铁末班车几点？",
    a_zh: "首尔地铁并非24小时运营，大部分线路在午夜12点至凌晨1点左右停运。请使用Naver地图或KakaoMap查询末班车时间。"
  },
  {
    keys: ["map", "google", "naver", "kakao", "express", "luggage", "지도", "급행"],
    q: "Does Google Maps work for subway?",
    a: "Do not rely on Google Maps for Seoul subway routes—download Naver Map or KakaoMap instead! Also watch out for Express trains on Line 9, which skip more than half the stations.",
    q_ja: "Googleマップで乗換案内は使える？",
    a_ja: "ソウルではGoogleマップの経路案内が不正確なため、NaverマップかKakaoMapをご利用ください。また9号線の急行電車は半数以上の駅を通過するのでご注意ください。",
    q_zh: "在首尔可以用谷歌地图查地铁吗？",
    a_zh: "在首尔不建议依赖谷歌地图查询地铁，请下载Naver地图或KakaoMap！另外搭乘9号线时请注意区分急行与普通列车。"
  },
  {
    keys: ["stuck", "lost", "broken", "eat", "help", "staff", "고장", "먹통", "직원"],
    q: "What if the machine eats my card?",
    a: "If the machine eats your card, fails to return change, or shows an error, stay right there and press the red Call button on the right side of the machine. Station staff will assist you within one minute.",
    q_ja: "カードやお金が詰まった時は？",
    a_ja: "カードが出てこない、お釣りが出ない、エラーが出た時は、機械右側の赤い通話ボタンを押してそのままお待ちください。1分以内に駅員が対応します。",
    q_zh: "机器吞卡或没找零怎么办？",
    a_zh: "如果遇到吞卡、未找零或机器报错，请站在原地按下机器右侧红色的通话按钮，站务员会在1分钟内协助您处理。"
  }
];

function renderQaPills() {
  const ctxMap = {
    home_single: [3, 6, 10],
    home_reload: [2, 6, 8],
    station_search: [3, 10, 9],
    ticket_count: [1, 5, 8],
    pay_method: [0, 1, 6],
    card_tap: [0, 2, 11],
    cash_insert: [1, 0, 11],
    single_done: [7, 8, 1],
    gate_tap: [7, 8, 1],
    place_card_prompt: [2, 4, 11],
    reload_amount: [2, 4, 8],
    reload_cash: [2, 4, 11],
    reloading: [4, 2, 11],
    reload_done: [2, 7, 9],
    refund_view: [1, 8, 9],
    adjust_pad: [11, 2, 7],
    adjust_pay: [11, 2, 8],
    adjust_done: [7, 8, 9],
    info_buy: [6, 2, 8]
  };
  const indices = ctxMap[getCoachKey()] || [0, 1, 2];
  const lang = state.coachLang;
  el("qaPills").innerHTML = indices
    .map((idx) => {
      const label = lang === "ja" ? QA_KB[idx].q_ja : lang === "zh" ? QA_KB[idx].q_zh : QA_KB[idx].q;
      return `<button class="qa-pill" data-qa="${idx}" type="button">${label}</button>`;
    })
    .join("");
  el("qaPills").querySelectorAll(".qa-pill").forEach((b) => {
    b.onclick = () => {
      const idx = Number(b.dataset.qa);
      const ans = lang === "ja" ? QA_KB[idx].a_ja : lang === "zh" ? QA_KB[idx].a_zh : QA_KB[idx].a;
      const mp3 = lang === "ja" ? `qa_ja_${idx}.mp3` : lang === "zh" ? `qa_zh_${idx}.mp3` : `qa_${idx}.mp3`;
      answerQuestion(ans, mp3);
    };
  });
}

function answerQuestion(text, mp3File) {
  const box = el("qaAnswer");
  box.hidden = false;
  box.textContent = "🎧 " + text;
  if (state.audioOn && mp3File) {
    playMp3(`assets/audio/${mp3File}`);
  }
}

el("qaForm").onsubmit = (e) => {
  e.preventDefault();
  const q = el("qaInput").value.trim().toLowerCase();
  if (!q) return;
  const hitIdx = QA_KB.findIndex((item) => item.keys.some((k) => q.includes(k)));
  const lang = state.coachLang;
  if (hitIdx >= 0) {
    const ans = lang === "ja" ? QA_KB[hitIdx].a_ja : lang === "zh" ? QA_KB[hitIdx].a_zh : QA_KB[hitIdx].a;
    const mp3 = lang === "ja" ? `qa_ja_${hitIdx}.mp3` : lang === "zh" ? `qa_zh_${hitIdx}.mp3` : `qa_${hitIdx}.mp3`;
    answerQuestion(ans, mp3);
  } else {
    const key = getCoachKey();
    const pack = (COACH[lang] && COACH[lang][key]) || COACH.en[key];
    answerQuestion(`${pack.desc} ${pack.tip}`, `${lang}_${key}.mp3`);
  }
  el("qaInput").value = "";
};

const _origRenderCoach = renderCoach;
renderCoach = function (overrideKey) {
  _origRenderCoach(overrideKey);
  renderQaPills();
};

setInterval(() => {
  const d = new Date();
  el("lcdClock").textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
}, 1000);
