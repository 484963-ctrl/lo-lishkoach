// אייקונים מאוירים של „לא לשכוח”: ציורים פשוטים בסגנון אחיד (רקע צבעוני מעוגל, צורות שטוחות).
// כל ציור: מזהה, שם, אימוג׳י חלופי (לטקסט ולרשימות בחירה), מילים שמציעות אותו לפי שם, צבע רקע, והציור עצמו (viewBox 64×64).
// בחירה של ציור שומרת אותו כתמונה (data:image/svg+xml), כך שהוא עובר בסנכרון ומוצג בכל מכשיר.
window.ART = [
  ['synagogue', 'בית כנסת', '🕍', ['בית כנסת', 'בית הכנסת', 'תפילה', 'כנסת'], '#E8EEFF',
    '<path d="M14 54V29l18-12 18 12v25z" fill="#F4D58D"/><path d="M10 31l22-15 22 15" fill="none" stroke="#B5651D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 24l6 10H26zM32 38l-6-10h12z" fill="none" stroke="#2F5BD3" stroke-width="2.2" stroke-linejoin="round"/><path d="M26 54V45a6 6 0 0 1 12 0v9z" fill="#8B5E34"/><rect x="8" y="53" width="48" height="3" rx="1.5" fill="#B5651D"/>'],
  ['menorah', 'חנוכייה', '🕎', ['חנוכ', 'חנוכייה'], '#FFF3D6',
    '<g fill="none" stroke="#C9922E" stroke-width="3" stroke-linecap="round"><path d="M32 20v22M20 28a12 12 0 0 0 24 0M24 28a8 8 0 0 0 16 0M28 28a4 4 0 0 0 8 0"/><path d="M22 54h20M32 42v12"/></g><g fill="#FF8A1F"><ellipse cx="20" cy="23" rx="2" ry="3.5"/><ellipse cx="24" cy="23" rx="2" ry="3.5"/><ellipse cx="28" cy="23" rx="2" ry="3.5"/><ellipse cx="32" cy="15" rx="2.4" ry="4"/><ellipse cx="36" cy="23" rx="2" ry="3.5"/><ellipse cx="40" cy="23" rx="2" ry="3.5"/><ellipse cx="44" cy="23" rx="2" ry="3.5"/></g><g fill="#FFD34D"><circle cx="20" cy="24" r="1"/><circle cx="24" cy="24" r="1"/><circle cx="28" cy="24" r="1"/><circle cx="32" cy="16" r="1.2"/><circle cx="36" cy="24" r="1"/><circle cx="40" cy="24" r="1"/><circle cx="44" cy="24" r="1"/></g>'],
  ['pot', 'סיר בישול', '🍲', ['בישול', 'לבשל', 'מרק', 'חמין', 'אוכל', 'ארוחה', 'מתכון'], '#FFE9E0',
    '<path d="M26 21c-3-3 3-5 0-9M33 20c-3-3 3-5 0-9M40 21c-3-3 3-5 0-9" fill="none" stroke="#B9C3CC" stroke-width="2.5" stroke-linecap="round"/><path d="M16 30h32" stroke="#5A6B7B" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="26" r="3" fill="#5A6B7B"/><path d="M18 32h28v14a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" fill="#E4572E"/><path d="M18 37h-5M46 37h5" stroke="#E4572E" stroke-width="4" stroke-linecap="round"/><path d="M22 40h20" stroke="#FF8A6A" stroke-width="2" stroke-linecap="round"/>'],
  ['candles', 'נרות שבת', '🕯️', ['שבת', 'נרות', 'נר '], '#EDE7FF',
    '<ellipse cx="24" cy="20" rx="3" ry="5" fill="#FF8A1F"/><ellipse cx="24" cy="21.5" rx="1.5" ry="2.5" fill="#FFD34D"/><ellipse cx="40" cy="20" rx="3" ry="5" fill="#FF8A1F"/><ellipse cx="40" cy="21.5" rx="1.5" ry="2.5" fill="#FFD34D"/><rect x="20" y="27" width="8" height="23" rx="2" fill="#fff" stroke="#C9B8F0" stroke-width="2"/><rect x="36" y="27" width="8" height="23" rx="2" fill="#fff" stroke="#C9B8F0" stroke-width="2"/><rect x="16" y="49" width="16" height="5" rx="2.5" fill="#C9922E"/><rect x="32" y="49" width="16" height="5" rx="2.5" fill="#C9922E"/>'],
  ['challah', 'חלה', '🍞', ['חלה', 'חלות', 'לחם', 'מאפ'], '#FFF1DA',
    '<g fill="#D9893B" stroke="#A85F22" stroke-width="2"><ellipse cx="20" cy="37" rx="9" ry="7"/><ellipse cx="44" cy="37" rx="9" ry="7"/><ellipse cx="32" cy="33" rx="10" ry="8"/></g><g fill="#FFF6E0"><circle cx="29" cy="30" r="1"/><circle cx="34" cy="29" r="1"/><circle cx="31" cy="35" r="1"/><circle cx="19" cy="35" r="1"/><circle cx="45" cy="35" r="1"/></g>'],
  ['pharmacy', 'בית מרקחת', '💊', ['מרקחת', 'פארם', 'תרופ', 'ויטמי', 'מרשם'], '#E3F6EE',
    '<g transform="rotate(-40 32 34)"><rect x="14" y="26" width="36" height="16" rx="8" fill="#fff" stroke="#2E9E6A" stroke-width="2.5"/><path d="M32 26h10a8 8 0 0 1 0 16H32z" fill="#2E9E6A"/></g><path d="M48 10v10M43 15h10" stroke="#E4572E" stroke-width="4" stroke-linecap="round"/>'],
  ['ticket', 'כרטיס / פיס', '🎟️', ['פיס', 'לוטו', 'הגרלה', 'כרטיס', 'הופעה'], '#FFF0F5',
    '<path d="M10 22h44v6a4 4 0 0 0 0 8v6H10v-6a4 4 0 0 0 0-8z" fill="#FF5C8A"/><path d="M22 24v16" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/><path d="M38 25l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#FFE066"/>'],
  ['cosmetics', 'תמרוקים', '🧴', ['תמרוק', 'קוסמטיקה', 'איפור', 'שמפו', 'קרם', 'סבון'], '#FDEEF4',
    '<rect x="20" y="16" width="8" height="9" rx="2" fill="#5A6B7B"/><rect x="16" y="24" width="16" height="28" rx="4" fill="#9FD3E8"/><rect x="19" y="32" width="10" height="8" rx="2" fill="#fff" opacity=".8"/><rect x="38" y="36" width="10" height="16" rx="2" fill="#C9922E"/><path d="M39 36V26l8-5v15z" fill="#E4407A"/>'],
  ['plates', 'חד פעמי', '🍽️', ['חד פעמי', 'חד-פעמי', 'צלחות', 'סכו"ם', 'כלים'], '#EEF2F6',
    '<circle cx="32" cy="34" r="15" fill="#fff" stroke="#C5CED8" stroke-width="2.5"/><circle cx="32" cy="34" r="9" fill="none" stroke="#DDE3EA" stroke-width="2"/><path d="M12 16v8a3 3 0 0 0 6 0v-8M15 16v34" fill="none" stroke="#8796A5" stroke-width="2.5" stroke-linecap="round"/><path d="M52 16c-4 4-4 13 0 15v19" fill="none" stroke="#8796A5" stroke-width="2.5" stroke-linecap="round"/>'],
  ['bag', 'קניות בחנות', '🛍️', ['קניות', 'חנות', 'מקס סטוק', 'קניון', 'בגדים'], '#FFF3E0',
    '<path d="M24 26v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#B5651D" stroke-width="3" stroke-linecap="round"/><path d="M16 24h32l-3 28H19z" fill="#FF9F43"/><path d="M22 34h20" stroke="#FFD08A" stroke-width="2.5" stroke-linecap="round"/>'],
  ['cart', 'סופר', '🛒', ['סופר', 'מכולת', 'רמי לוי', 'שופרסל', 'קניות בסופר'], '#E7F7EE',
    '<rect x="24" y="25" width="7" height="9" rx="1.5" fill="#FF8A1F"/><rect x="33" y="22" width="8" height="12" rx="1.5" fill="#5B5BD6"/><path d="M10 16h6l5 24h24l5-16H19" fill="none" stroke="#2FB36B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="48" r="4" fill="#2FB36B"/><circle cx="42" cy="48" r="4" fill="#2FB36B"/>'],
  ['box', 'חבילה', '📦', ['אליאקספרס', 'חבילה', 'משלוח', 'הזמנה', 'דואר'], '#FFF4E0',
    '<path d="M12 22l20-9 20 9v22l-20 9-20-9z" fill="#E0A35B"/><path d="M12 22l20 9 20-9M32 31v22" fill="none" stroke="#B37633" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 17.5l20 9" stroke="#F7D9A8" stroke-width="4"/>'],
  ['tasks', 'משימות', '✅', ['משימות', 'לעשות', 'רשימה', 'סידורים'], '#E9F7EF',
    '<rect x="16" y="14" width="32" height="40" rx="5" fill="#fff" stroke="#2FB36B" stroke-width="2.5"/><rect x="25" y="10" width="14" height="8" rx="3" fill="#2FB36B"/><path d="M22 30l3 3 5-6M22 42l3 3 5-6" fill="none" stroke="#2FB36B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 31h8M34 43h8" stroke="#B9C3CC" stroke-width="2.5" stroke-linecap="round"/>'],
  ['building', 'בנייה ושיפוץ', '🏗️', ['בנייה', 'שיפוץ', 'קבלן', 'אדריכל', 'תוכניות'], '#FFF6D6',
    '<path d="M18 54V12M18 14h32M18 22l8-8M44 14v13" fill="none" stroke="#F2B705" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="27" width="8" height="6" rx="1" fill="#5A6B7B"/><rect x="28" y="38" width="24" height="16" fill="#E4572E"/><path d="M28 46h24M40 38v8M34 46v8M46 46v8" stroke="#FFF6D6" stroke-width="1.5"/><rect x="10" y="53" width="46" height="3" rx="1.5" fill="#8B5E34"/>'],
  ['receipt', 'קבלה', '🧾', ['קבלה', 'קבלות', 'חשבונית'], '#F1F4F8',
    '<path d="M18 10h28v44l-4-3-4 3-4-3-4 3-4-3-4 3-4-3z" fill="#fff" stroke="#8796A5" stroke-width="2" stroke-linejoin="round"/><path d="M24 20h16M24 27h16M24 34h10" stroke="#B9C3CC" stroke-width="2.5" stroke-linecap="round"/><path d="M34 42h6" stroke="#2FB36B" stroke-width="3" stroke-linecap="round"/>'],
  ['balloons', 'מסיבה', '🎉', ['מסיבה', 'מסיבת', 'יום הולדת', 'יומולדת', 'אירוע', 'חגיגה', 'בר מצווה', 'בת מצווה'], '#F3EDFF',
    '<path d="M24 33c0 8 6 10 8 22M40 31c0 8-6 12-8 24M33 40v15" fill="none" stroke="#8796A5" stroke-width="1.5"/><ellipse cx="24" cy="22" rx="9" ry="11" fill="#FF5C8A"/><ellipse cx="40" cy="20" rx="9" ry="11" fill="#5B5BD6"/><ellipse cx="33" cy="30" rx="8" ry="10" fill="#FFC23D"/><ellipse cx="21" cy="18" rx="2" ry="3" fill="#fff" opacity=".5"/><ellipse cx="37" cy="16" rx="2" ry="3" fill="#fff" opacity=".5"/>'],
  ['gift', 'מתנה', '🎁', ['מתנה', 'מתנות'], '#FFECEC',
    '<rect x="14" y="28" width="36" height="24" rx="3" fill="#E4572E"/><rect x="12" y="22" width="40" height="8" rx="2" fill="#FF6B6B"/><path d="M32 22v30" stroke="#FFD34D" stroke-width="5"/><path d="M32 22c-8-10-16-4-10 0zM32 22c8-10 16-4 10 0z" fill="#FFD34D"/>'],
  ['car', 'רכב', '🚗', ['רכב', 'אוטו', 'טסט', 'מוסך', 'דלק', 'נסיעה'], '#E6F2FF',
    '<path d="M8 44V36l8-12h28l10 12h2v8z" fill="#2F80ED"/><path d="M19 27h10v8H14zM33 27h9l6 8H33z" fill="#BFE0FF"/><circle cx="20" cy="45" r="6" fill="#2B3440"/><circle cx="20" cy="45" r="2.5" fill="#B9C3CC"/><circle cx="45" cy="45" r="6" fill="#2B3440"/><circle cx="45" cy="45" r="2.5" fill="#B9C3CC"/>'],
  ['home', 'בית', '🏠', ['בית', 'דירה', 'שכירות', 'לבית'], '#E8F7F2',
    '<path d="M17 28v24h30V28L32 16z" fill="#F4D58D"/><path d="M12 30L32 13l20 17" fill="none" stroke="#E4572E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="28" y="38" width="8" height="14" rx="1.5" fill="#8B5E34"/><rect x="38" y="31" width="6" height="6" fill="#9FD3E8"/><rect x="20" y="31" width="6" height="6" fill="#9FD3E8"/>'],
  ['card', 'תשלום', '💳', ['תשלום', 'לשלם', 'חשבון', 'אשראי', 'ארנונה', 'חשמל'], '#EAF0FF',
    '<rect x="10" y="18" width="44" height="28" rx="5" fill="#5B5BD6"/><rect x="10" y="24" width="44" height="6" fill="#2B2B8C"/><rect x="15" y="35" width="10" height="6" rx="1.5" fill="#FFD34D"/><path d="M30 38h18" stroke="#BFC6FF" stroke-width="2.5" stroke-linecap="round"/>'],
  ['money', 'כסף', '💵', ['כסף', 'בנק', 'חיסכון', 'משכורת', 'מזומן'], '#E9F7EF',
    '<rect x="14" y="16" width="40" height="24" rx="4" fill="#7FD1A8"/><rect x="10" y="22" width="44" height="26" rx="4" fill="#2FB36B"/><circle cx="32" cy="35" r="7" fill="#A7E3C3"/><circle cx="17" cy="35" r="2" fill="#A7E3C3"/><circle cx="47" cy="35" r="2" fill="#A7E3C3"/>'],
  ['school', 'לימודים', '📚', ['בית ספר', 'בית הספר', 'לימוד', 'שיעורי', 'ספר', 'גן '], '#FFF7E0',
    '<path d="M32 18c-6-4-14-4-20-2v32c6-2 14-2 20 2 6-4 14-4 20-2V16c-6-2-14-2-20 2z" fill="#fff" stroke="#5B5BD6" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 18v32" stroke="#5B5BD6" stroke-width="2.5"/><path d="M17 24h10M17 30h10M17 36h7M37 24h10M37 30h10M37 36h7" stroke="#B9C3CC" stroke-width="2" stroke-linecap="round"/>'],
  ['phone', 'טלפון', '📞', ['להתקשר', 'טלפון', 'לשאול', 'שיחה'], '#E9F8EF',
    '<rect x="18" y="10" width="24" height="44" rx="5" fill="#2B3440"/><rect x="21" y="15" width="18" height="30" rx="2" fill="#7FD1A8"/><circle cx="30" cy="49" r="2" fill="#B9C3CC"/><path d="M46 22a8 8 0 0 1 0 10M50 18a14 14 0 0 1 0 18" fill="none" stroke="#2FB36B" stroke-width="2.5" stroke-linecap="round"/>'],
  ['doctor', 'בריאות', '🩺', ['רופא', 'בריאות', 'קופת חולים', 'בדיקה', 'בדיקות', 'מרפאה'], '#FFEFF2',
    '<path d="M32 51S12 39 12 25a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 14-20 26-20 26z" fill="#FF5C7A"/><path d="M32 24v14M25 31h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'],
  ['shirt', 'בגדים', '👕', ['בגד', 'חולצ', 'מכנס', 'שמלה', 'הלבשה'], '#EAF4FF',
    '<path d="M24 12l-12 8 5 9 5-3v26h20V26l5 3 5-9-12-8c-1 4-4 6-8 6s-7-2-8-6z" fill="#2F80ED"/><path d="M24 12c1 4 4 6 8 6s7-2 8-6" fill="none" stroke="#1C5DB8" stroke-width="2"/>'],
  ['pizza', 'פיצה', '🍕', ['פיצ'], '#FFF1E0',
    '<path d="M32 54L12 16c12-6 28-6 40 0z" fill="#FFC857"/><path d="M12 16c12-6 28-6 40 0l-2 5c-11-5-25-5-36 0z" fill="#D98B3A"/><circle cx="27" cy="27" r="3.5" fill="#E4572E"/><circle cx="38" cy="29" r="3" fill="#E4572E"/><circle cx="32" cy="40" r="3" fill="#E4572E"/>'],
  ['donut', 'סופגנייה', '🍩', ['סופגני', 'עוגה', 'עוגות', 'מתוק', 'קינוח'], '#FFF0F6',
    '<circle cx="32" cy="36" r="17" fill="#E0A35B"/><path d="M15 34c2-10 9-15 17-15s15 5 17 15" fill="#fff" opacity=".9"/><circle cx="32" cy="21" r="4" fill="#E4407A"/><g fill="#fff"><circle cx="24" cy="44" r="1"/><circle cx="38" cy="46" r="1"/><circle cx="31" cy="49" r="1"/></g>'],
  ['wine', 'קידוש', '🍷', ['יין', 'קידוש', 'תירוש', 'כוס'], '#F6ECFF',
    '<path d="M20 10h24v12a12 12 0 0 1-24 0z" fill="#B9C3CC"/><path d="M22 15h20v7a10 10 0 0 1-20 0z" fill="#8E2C4F"/><path d="M32 34v13M24 52h16" stroke="#B9C3CC" stroke-width="4" stroke-linecap="round"/><path d="M26 48h12l2 4H24z" fill="#B9C3CC"/>'],
  ['dog', 'חיית מחמד', '🐶', ['כלב', 'חתול', 'וטרינר', 'חיות'], '#FFF4E6',
    '<ellipse cx="18" cy="28" rx="5" ry="10" fill="#8B5E34" transform="rotate(20 18 28)"/><ellipse cx="46" cy="28" rx="5" ry="10" fill="#8B5E34" transform="rotate(-20 46 28)"/><circle cx="32" cy="34" r="14" fill="#C98B4E"/><circle cx="27" cy="32" r="2" fill="#2B3440"/><circle cx="37" cy="32" r="2" fill="#2B3440"/><ellipse cx="32" cy="39" rx="3.5" ry="2.5" fill="#2B3440"/><path d="M32 41v3" stroke="#2B3440" stroke-width="1.5"/>'],
  ['plant', 'גינה', '🌱', ['גינה', 'צמח', 'עציץ', 'דשא', 'פרחים'], '#EAF7E6',
    '<path d="M32 40V24" stroke="#2E9E6A" stroke-width="3"/><path d="M32 31c-10 0-14-8-12-14 8 0 12 6 12 14zM32 27c0-8 6-14 14-12 0 8-6 12-14 12z" fill="#2FB36B"/><path d="M22 40h20l-3 14H25z" fill="#E4572E"/>'],
  ['calendar', 'פגישה', '📅', ['פגישה', 'תור', 'אירועים', 'לוח', 'אסיפה'], '#EEF0FF',
    '<rect x="12" y="16" width="40" height="36" rx="5" fill="#fff" stroke="#5B5BD6" stroke-width="2.5"/><path d="M12 21a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v7H12z" fill="#5B5BD6"/><path d="M22 12v8M42 12v8" stroke="#2B2B8C" stroke-width="3" stroke-linecap="round"/><g fill="#B9C3CC"><circle cx="21" cy="35" r="2"/><circle cx="32" cy="35" r="2"/><circle cx="43" cy="35" r="2"/><circle cx="21" cy="44" r="2"/><circle cx="32" cy="44" r="2"/></g><circle cx="43" cy="44" r="3" fill="#FF5C8A"/>'],
].map(([id, name, emoji, words, bg, body]) => ({id, name, emoji, words, bg, body}));

// הציור כקובץ SVG שלם, וככתובת תמונה (data:) לשמירה
window.artSvg = a => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${a.bg}"/>${a.body}</svg>`;
window.artUrl = a => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(window.artSvg(a));
// ציורים שמתאימים לשם יופיעו ראשונים
window.artFor = name => {
  const t = ' ' + (name || '') + ' ';
  const hit = a => a.words.some(w => t.includes(w));
  return [...window.ART.filter(hit), ...window.ART.filter(a => !hit(a))].map(a => ({...a, match: hit(a)}));
};
