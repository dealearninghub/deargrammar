'use strict';
(function () {
  const app = document.getElementById('app'), who = document.getElementById('who'), side = document.getElementById('side');
  const URL_ = (window.GF_CONFIG && window.GF_CONFIG.SHEET_URL || '').trim();
  const COLS = ['yel', 'lil', 'blue', 'mint', 'pink', 'peach'];
  const PICS = {"owl":"<path d=\"M20 40 L18 12 L38 22 Q50 18 62 22 L82 12 L80 40 C90 70 76 92 50 92 C24 92 10 70 20 40 Z\" fill=\"#D6C2FF\"/><circle cx=\"36\" cy=\"43\" r=\"15\" fill=\"#FFFFFF\"/><circle cx=\"64\" cy=\"43\" r=\"15\" fill=\"#FFFFFF\"/><circle cx=\"37\" cy=\"44\" r=\"6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"38.2\" cy=\"42.7\" r=\"1.98\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"63\" cy=\"44\" r=\"6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"64.2\" cy=\"42.7\" r=\"1.98\" fill=\"#fff\" stroke=\"none\"/><path d=\"M44 55 L56 55 L50 66 Z\" fill=\"#FFE58A\"/><ellipse cx=\"50\" cy=\"77\" rx=\"17\" ry=\"12\" fill=\"#FFF3DA\"/><path d=\"M21 56 Q12 70 25 80 M79 56 Q88 70 75 80\" fill=\"none\"/>","cat":"<path d=\"M24 46 L22 14 L42 28 Z\" fill=\"#FFC9A3\"/><path d=\"M76 46 L78 14 L58 28 Z\" fill=\"#FFC9A3\"/><ellipse cx=\"50\" cy=\"55\" rx=\"33\" ry=\"30\" fill=\"#FFC9A3\"/><circle cx=\"38\" cy=\"50\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"39.2\" cy=\"48.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"62\" cy=\"50\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"63.2\" cy=\"48.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M46 60 L54 60 L50 65 Z\" fill=\"#FFB3C7\"/><path d=\"M50 65 Q45 73 40 68 M50 65 Q55 73 60 68\" fill=\"none\"/><path d=\"M6 54 L26 58 M7 68 L26 64 M94 54 L74 58 M93 68 L74 64\" fill=\"none\"/>","dog":"<ellipse cx=\"50\" cy=\"53\" rx=\"30\" ry=\"32\" fill=\"#F3D9B1\"/><path d=\"M26 28 C6 22 4 62 18 68 C28 70 30 48 32 34 Z\" fill=\"#D9A77A\"/><path d=\"M74 28 C94 22 96 62 82 68 C72 70 70 48 68 34 Z\" fill=\"#D9A77A\"/><circle cx=\"39\" cy=\"47\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"40.2\" cy=\"45.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"61\" cy=\"47\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"62.2\" cy=\"45.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><ellipse cx=\"50\" cy=\"66\" rx=\"16\" ry=\"13\" fill=\"#FFFFFF\"/><ellipse cx=\"50\" cy=\"60\" rx=\"7\" ry=\"5\" fill=\"#161616\"/><path d=\"M50 65 L50 70 M43 71 Q50 76 57 71\" fill=\"none\"/><path d=\"M46 75 Q50 90 55 75 Z\" fill=\"#FF8C94\"/>","fish":"<path d=\"M70 52 L93 31 Q87 52 93 73 Z\" fill=\"#FFE58A\"/><ellipse cx=\"43\" cy=\"52\" rx=\"33\" ry=\"25\" fill=\"#AEDCFF\"/><path d=\"M40 28 Q52 11 62 33\" fill=\"#FFE58A\"/><circle cx=\"27\" cy=\"45\" r=\"4.5\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"28.2\" cy=\"43.7\" r=\"1.485\" fill=\"#fff\" stroke=\"none\"/><path d=\"M12 58 Q19 64 27 60\" fill=\"none\"/><path d=\"M48 38 Q58 52 48 66 M60 41 Q68 52 60 63\" fill=\"none\"/>","bird":"<path d=\"M70 48 L94 38 L88 58 Z\" fill=\"#AEDCFF\"/><ellipse cx=\"46\" cy=\"54\" rx=\"32\" ry=\"28\" fill=\"#AEDCFF\"/><path d=\"M40 52 Q62 50 62 70 Q46 76 40 52 Z\" fill=\"#D6C2FF\"/><circle cx=\"32\" cy=\"45\" r=\"4.5\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"33.2\" cy=\"43.7\" r=\"1.485\" fill=\"#fff\" stroke=\"none\"/><path d=\"M16 50 L2 57 L18 62 Z\" fill=\"#FFE58A\"/><path d=\"M40 82 L38 94 M54 82 L56 94\" fill=\"none\"/><path d=\"M44 26 Q46 14 56 14\" fill=\"none\"/>","butterfly":"<path d=\"M48 48 C30 6 2 14 8 40 C10 54 30 56 48 52 C22 56 14 90 34 90 C46 90 49 70 50 58 Z\" fill=\"#D6C2FF\"/><path d=\"M52 48 C70 6 98 14 92 40 C90 54 70 56 52 52 C78 56 86 90 66 90 C54 90 51 70 50 58 Z\" fill=\"#D6C2FF\"/><circle cx=\"24\" cy=\"32\" r=\"6\" fill=\"#FFE58A\"/><circle cx=\"76\" cy=\"32\" r=\"6\" fill=\"#FFE58A\"/><circle cx=\"32\" cy=\"74\" r=\"5\" fill=\"#FFB3C7\"/><circle cx=\"68\" cy=\"74\" r=\"5\" fill=\"#FFB3C7\"/><ellipse cx=\"50\" cy=\"56\" rx=\"6\" ry=\"28\" fill=\"#FFE58A\"/><circle cx=\"50\" cy=\"25\" r=\"9\" fill=\"#FFE58A\"/><path d=\"M46 18 Q40 6 30 6 M54 18 Q60 6 70 6\" fill=\"none\"/><circle cx=\"47\" cy=\"25\" r=\"2\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"48.2\" cy=\"23.7\" r=\"0.66\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"54\" cy=\"25\" r=\"2\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"55.2\" cy=\"23.7\" r=\"0.66\" fill=\"#fff\" stroke=\"none\"/>","apple":"<path d=\"M50 31 C36 18 12 27 14 52 C16 76 34 94 50 84 C66 94 84 76 86 52 C88 27 64 18 50 31 Z\" fill=\"#FF8C94\"/><path d=\"M50 31 Q49 19 56 10\" fill=\"none\"/><path d=\"M55 20 Q68 6 80 15 Q70 29 55 20 Z\" fill=\"#8FD694\"/><path d=\"M25 46 Q27 36 37 35\" fill=\"none\"/>","house":"<rect x=\"20\" y=\"46\" width=\"60\" height=\"44\" rx=\"3\" fill=\"#FFF3DA\"/><path d=\"M10 50 L50 13 L90 50 Z\" fill=\"#FF8C94\"/><rect x=\"42\" y=\"62\" width=\"17\" height=\"28\" rx=\"3\" fill=\"#D9A77A\"/><rect x=\"26\" y=\"56\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#AEDCFF\"/><rect x=\"63\" y=\"56\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#AEDCFF\"/><circle cx=\"55\" cy=\"77\" r=\"1.5\" fill=\"#161616\"/>","boat":"<path d=\"M8 66 L92 66 L78 90 L22 90 Z\" fill=\"#D9A77A\"/><path d=\"M50 66 L50 8\" fill=\"none\"/><path d=\"M54 12 L84 58 L54 58 Z\" fill=\"#FFE58A\"/><path d=\"M46 18 L20 58 L46 58 Z\" fill=\"#FFB3C7\"/><path d=\"M6 96 Q18 90 28 96 Q40 90 50 96 Q62 90 72 96 Q84 90 94 96\" fill=\"none\"/>","kite":"<path d=\"M52 6 L82 36 L52 70 L22 36 Z\" fill=\"#FFE58A\"/><path d=\"M52 6 L52 36 L22 36 Z\" fill=\"#FFB3C7\"/><path d=\"M52 36 L82 36 L52 70 Z\" fill=\"#AEDCFF\"/><path d=\"M52 70 Q34 78 48 85 Q62 91 44 97\" fill=\"none\"/><path d=\"M36 74 L46 80 L35 84 Z\" fill=\"#D6C2FF\"/>","openbook":"<path d=\"M50 26 Q30 12 6 20 L6 80 Q30 72 50 86 Z\" fill=\"#FFFFFF\"/><path d=\"M50 26 Q70 12 94 20 L94 80 Q70 72 50 86 Z\" fill=\"#FFFFFF\"/><path d=\"M14 34 Q28 30 42 38 M14 46 Q28 42 42 50 M58 38 Q72 30 86 34 M58 50 Q72 42 86 46\" fill=\"none\"/>","astronaut":"<circle cx=\"50\" cy=\"48\" r=\"42\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"50\" r=\"31\" fill=\"#AEDCFF\"/><path d=\"M16 98 Q20 80 50 80 Q80 80 84 98 Z\" fill=\"#FFFFFF\"/><circle cx=\"50\" cy=\"52\" r=\"23\" fill=\"#F6D3B3\"/><circle cx=\"42\" cy=\"50\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"43.2\" cy=\"48.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"58\" cy=\"50\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"59.2\" cy=\"48.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M43 60 Q50 67 57 60\" fill=\"none\"/><rect x=\"42\" y=\"85\" width=\"16\" height=\"9\" rx=\"3\" fill=\"#FFB3C7\"/><path d=\"M80 18 L90 6\" fill=\"none\"/><circle cx=\"91\" cy=\"5\" r=\"4\" fill=\"#FF8C94\"/>","star":"<path d=\"M50 6 L63 34 L94 38 L71 59 L77 90 L50 75 L23 90 L29 59 L6 38 L37 34 Z\" fill=\"#FFE58A\"/>","trophy":"<path d=\"M28 10 L72 10 L68 44 Q64 62 50 62 Q36 62 32 44 Z\" fill=\"#FFE58A\"/><path d=\"M28 16 Q8 16 12 30 Q16 44 34 42 M72 16 Q92 16 88 30 Q84 44 66 42\" fill=\"none\"/><rect x=\"43\" y=\"62\" width=\"14\" height=\"16\" rx=\"3\" fill=\"#FFE58A\"/><rect x=\"28\" y=\"78\" width=\"44\" height=\"14\" rx=\"3\" fill=\"#D9A77A\"/><circle cx=\"41\" cy=\"30\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"42.2\" cy=\"28.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"59\" cy=\"30\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"60.2\" cy=\"28.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M44 39 Q50 45 56 39\" fill=\"none\"/>","dice":"<rect x=\"14\" y=\"14\" width=\"72\" height=\"72\" rx=\"14\" fill=\"#FFFFFF\"/><circle cx=\"32\" cy=\"32\" r=\"6.5\" fill=\"#161616\"/><circle cx=\"68\" cy=\"32\" r=\"6.5\" fill=\"#161616\"/><circle cx=\"50\" cy=\"50\" r=\"6.5\" fill=\"#161616\"/><circle cx=\"32\" cy=\"68\" r=\"6.5\" fill=\"#161616\"/><circle cx=\"68\" cy=\"68\" r=\"6.5\" fill=\"#161616\"/>","flag":"<path d=\"M22 94 L22 8\" fill=\"none\"/><path d=\"M22 12 Q42 2 56 14 Q72 24 88 14 L88 52 Q72 62 56 52 Q42 40 22 50 Z\" fill=\"#FF8C94\"/><circle cx=\"22\" cy=\"8\" r=\"4\" fill=\"#FFE58A\"/>","bulb":"<path d=\"M50 8 C28 8 18 26 22 42 C26 54 36 58 38 70 L62 70 C64 58 74 54 78 42 C82 26 72 8 50 8 Z\" fill=\"#FFE58A\"/><rect x=\"39\" y=\"70\" width=\"22\" height=\"18\" rx=\"3\" fill=\"#CBD5E1\"/><path d=\"M39 76 L61 76 M39 82 L61 82\" fill=\"none\"/><circle cx=\"41\" cy=\"38\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"42.2\" cy=\"36.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"59\" cy=\"38\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"60.2\" cy=\"36.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M44 48 Q50 54 56 48\" fill=\"none\"/>","wand":"<path d=\"M12 88 L56 44 L64 52 L20 96 Z\" fill=\"#D6C2FF\"/><path d=\"M68 6 L75 24 L94 26 L79 38 L84 57 L68 47 L52 57 L57 38 L42 26 L61 24 Z\" fill=\"#FFE58A\"/><path d=\"M20 26 L24 36 M16 34 L28 28 M82 70 L88 78 M80 78 L90 70\" fill=\"none\"/>","target":"<circle cx=\"46\" cy=\"54\" r=\"40\" fill=\"#FFFFFF\"/><circle cx=\"46\" cy=\"54\" r=\"28\" fill=\"#FFB3C7\"/><circle cx=\"46\" cy=\"54\" r=\"16\" fill=\"#FFFFFF\"/><circle cx=\"46\" cy=\"54\" r=\"6\" fill=\"#FF8C94\"/><path d=\"M46 54 L86 14\" fill=\"none\"/><path d=\"M78 12 L80 22 L90 24 L96 10 L90 14 L88 4 Z\" fill=\"#FFE58A\"/>","magnifier":"<path d=\"M62 62 L90 90\" fill=\"#D9A77A\"/><path d=\"M60 66 L84 92 Q90 96 94 90 Q96 86 90 82 L66 60 Z\" fill=\"#D9A77A\"/><circle cx=\"40\" cy=\"40\" r=\"30\" fill=\"#AEDCFF\"/><circle cx=\"32\" cy=\"36\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"33.2\" cy=\"34.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"49\" cy=\"36\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"50.2\" cy=\"34.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M34 46 Q40 52 46 46\" fill=\"none\"/>","bubble":"<path d=\"M12 18 Q12 8 24 8 L78 8 Q90 8 90 20 L90 56 Q90 68 78 68 L46 68 L24 90 L30 68 L22 68 Q12 68 12 56 Z\" fill=\"#FFFFFF\"/><circle cx=\"34\" cy=\"38\" r=\"5\" fill=\"#FFB3C7\"/><circle cx=\"51\" cy=\"38\" r=\"5\" fill=\"#FFE58A\"/><circle cx=\"68\" cy=\"38\" r=\"5\" fill=\"#B8EBC6\"/>","pencil":"<path d=\"M14 70 L66 18 L83 35 L31 87 Z\" fill=\"#FFE58A\"/><path d=\"M14 70 L31 87 L8 93 Z\" fill=\"#F3D9B1\"/><path d=\"M8 93 L12 82 L19 89 Z\" fill=\"#161616\"/><path d=\"M66 18 L75 9 Q79 6 83 9 L92 18 Q94 22 91 26 L83 35 Z\" fill=\"#FFB3C7\"/><path d=\"M60 24 L77 41\" fill=\"none\"/><path d=\"M23 79 L74 28\" fill=\"none\"/>","happy":"<circle cx=\"50\" cy=\"52\" r=\"40\" fill=\"#FFE58A\"/><circle cx=\"36\" cy=\"45\" r=\"5\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"37.2\" cy=\"43.7\" r=\"1.6500000000000001\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"64\" cy=\"45\" r=\"5\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"65.2\" cy=\"43.7\" r=\"1.6500000000000001\" fill=\"#fff\" stroke=\"none\"/><path d=\"M30 62 Q50 84 70 62 Z\" fill=\"#FFFFFF\"/><circle cx=\"24\" cy=\"62\" r=\"6\" fill=\"#FFB3C7\"/><circle cx=\"76\" cy=\"62\" r=\"6\" fill=\"#FFB3C7\"/>","tired":"<circle cx=\"50\" cy=\"52\" r=\"40\" fill=\"#D6C2FF\"/><path d=\"M28 46 Q36 52 44 46 M56 46 Q64 52 72 46\" fill=\"none\"/><ellipse cx=\"50\" cy=\"70\" rx=\"9\" ry=\"7\" fill=\"#FFFFFF\"/><path d=\"M70 22 L84 22 L70 36 L84 36\" fill=\"none\"/>","sun":"<path d=\"M50 4 L50 18 M50 82 L50 96 M4 50 L18 50 M82 50 L96 50 M17 17 L27 27 M73 73 L83 83 M83 17 L73 27 M27 73 L17 83\" fill=\"none\"/><circle cx=\"50\" cy=\"50\" r=\"26\" fill=\"#FFE58A\"/><circle cx=\"41\" cy=\"46\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"42.2\" cy=\"44.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"59\" cy=\"46\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"60.2\" cy=\"44.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M43 55 Q50 62 57 55\" fill=\"none\"/>","cloud":"<path d=\"M24 62 C4 62 6 36 26 38 C26 14 62 10 66 34 C92 28 98 62 74 62 Z\" fill=\"#AEDCFF\"/><circle cx=\"38\" cy=\"46\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"39.2\" cy=\"44.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"58\" cy=\"46\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"59.2\" cy=\"44.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M43 51 Q48 56 53 51\" fill=\"none\"/><path d=\"M30 72 L26 84 M50 72 L46 88 M70 72 L66 84\" fill=\"none\"/>","flower":"<path d=\"M50 56 L50 94\" fill=\"none\"/><path d=\"M50 82 Q66 66 78 74 Q68 90 50 82 Z\" fill=\"#8FD694\"/><circle cx=\"50\" cy=\"17\" r=\"15\" fill=\"#FFB3C7\"/><circle cx=\"70\" cy=\"31\" r=\"15\" fill=\"#FFB3C7\"/><circle cx=\"63\" cy=\"54\" r=\"15\" fill=\"#FFB3C7\"/><circle cx=\"37\" cy=\"54\" r=\"15\" fill=\"#FFB3C7\"/><circle cx=\"30\" cy=\"31\" r=\"15\" fill=\"#FFB3C7\"/><circle cx=\"50\" cy=\"37\" r=\"14\" fill=\"#FFE58A\"/>","book":"<rect x=\"20\" y=\"14\" width=\"62\" height=\"74\" rx=\"5\" fill=\"#D6C2FF\"/><rect x=\"20\" y=\"74\" width=\"62\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\"/><path d=\"M30 14 L30 74\" fill=\"none\"/><rect x=\"40\" y=\"28\" width=\"32\" height=\"20\" rx=\"3\" fill=\"#FFE58A\"/><path d=\"M46 36 L66 36 M46 42 L60 42\" fill=\"none\"/><path d=\"M26 81 L76 81\" fill=\"none\"/>","child":"<circle cx=\"18\" cy=\"42\" r=\"11\" fill=\"#D9A77A\"/><circle cx=\"82\" cy=\"42\" r=\"11\" fill=\"#D9A77A\"/><path d=\"M18 98 Q20 76 50 76 Q80 76 82 98 Z\" fill=\"#AEDCFF\"/><circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"#F6D3B3\"/><circle cx=\"40\" cy=\"49\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"41.2\" cy=\"47.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"60\" cy=\"49\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"61.2\" cy=\"47.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M43 59 Q50 66 57 59\" fill=\"none\"/><circle cx=\"33\" cy=\"59\" r=\"3.5\" fill=\"#FFB3C7\"/><circle cx=\"67\" cy=\"59\" r=\"3.5\" fill=\"#FFB3C7\"/><path d=\"M24 42 Q26 19 50 21 Q74 19 76 42 Q64 34 50 36 Q36 34 24 42 Z\" fill=\"#D9A77A\"/><circle cx=\"22\" cy=\"38\" r=\"4\" fill=\"#FF8C94\"/><circle cx=\"78\" cy=\"38\" r=\"4\" fill=\"#FF8C94\"/>","ball":"<circle cx=\"50\" cy=\"52\" r=\"38\" fill=\"#FFFFFF\"/><path d=\"M50 14 C28 30 28 74 50 90 C14 90 4 40 28 22 Z\" fill=\"#FFB3C7\"/><path d=\"M50 14 C72 30 72 74 50 90 C86 90 96 40 72 22 Z\" fill=\"#AEDCFF\"/><path d=\"M50 14 C39 32 39 72 50 90 C61 72 61 32 50 14 Z\" fill=\"#FFE58A\"/>","boy":"<path d=\"M18 98 Q20 76 50 76 Q80 76 82 98 Z\" fill=\"#AEDCFF\"/><circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"#F6D3B3\"/><circle cx=\"40\" cy=\"49\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"41.2\" cy=\"47.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"60\" cy=\"49\" r=\"3.6\" fill=\"#161616\" stroke=\"none\"/><circle cx=\"61.2\" cy=\"47.7\" r=\"1.1880000000000002\" fill=\"#fff\" stroke=\"none\"/><path d=\"M43 59 Q50 66 57 59\" fill=\"none\"/><circle cx=\"33\" cy=\"59\" r=\"3.5\" fill=\"#FFB3C7\"/><circle cx=\"67\" cy=\"59\" r=\"3.5\" fill=\"#FFB3C7\"/><path d=\"M23 46 Q18 18 50 20 Q84 18 77 46 Q70 30 58 32 Q40 40 23 46 Z\" fill=\"#D9A77A\"/>","tree":"<rect x=\"42\" y=\"60\" width=\"16\" height=\"34\" rx=\"3\" fill=\"#D9A77A\"/><path d=\"M50 6 C70 4 78 18 74 24 C92 26 94 48 80 54 C84 68 62 72 50 64 C38 72 16 68 20 54 C6 48 8 26 26 24 C22 18 30 4 50 6 Z\" fill=\"#8FD694\"/>","watch":"<rect x=\"35\" y=\"5\" width=\"30\" height=\"26\" rx=\"5\" fill=\"#FFB3C7\"/><rect x=\"35\" y=\"69\" width=\"30\" height=\"26\" rx=\"5\" fill=\"#FFB3C7\"/><circle cx=\"50\" cy=\"50\" r=\"27\" fill=\"#FFE58A\"/><circle cx=\"50\" cy=\"50\" r=\"19\" fill=\"#FFFFFF\"/><path d=\"M50 38 L50 50 L59 55\" fill=\"none\"/><rect x=\"77\" y=\"45\" width=\"7\" height=\"10\" rx=\"3\" fill=\"#CBD5E1\"/>","bag":"<path d=\"M35 30 C35 6 65 6 65 30\" fill=\"none\"/><rect x=\"18\" y=\"28\" width=\"64\" height=\"64\" rx=\"14\" fill=\"#B8EBC6\"/><rect x=\"30\" y=\"56\" width=\"40\" height=\"26\" rx=\"7\" fill=\"#FFE58A\"/><path d=\"M30 68 L70 68\" fill=\"none\"/>","umbrella":"<path d=\"M8 50 C12 6 88 6 92 50 Q82 40 71 50 Q61 40 50 50 Q39 40 29 50 Q18 40 8 50 Z\" fill=\"#D6C2FF\"/><path d=\"M50 18 C36 24 30 38 29 50 M50 18 C64 24 70 38 71 50\" fill=\"none\"/><path d=\"M50 17 L50 9\" fill=\"none\"/><path d=\"M50 48 L50 79 Q50 91 40 90 Q32 88 33 80\" fill=\"none\"/>","key":"<circle cx=\"28\" cy=\"50\" r=\"22\" fill=\"#FFE58A\"/><circle cx=\"25\" cy=\"50\" r=\"8\" fill=\"#FFFFFF\"/><path d=\"M49 43 L92 43 L92 58 L84 58 L84 70 L74 70 L74 58 L68 58 L68 66 L59 66 L59 57 L49 57 Z\" fill=\"#FFE58A\"/>"};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const art = (name, cls) => '<svg class="pic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 100 100" aria-hidden="true" stroke="#161616" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" fill="none">' + PICS[name] + '</svg>';
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const memory = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? (k in memory ? memory[k] : d) : JSON.parse(v); } catch (e) { return k in memory ? memory[k] : d; } },
    set(k, v) { memory[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* mode privat: simpan di memori saja */ } }
  };
  const student = () => store.get('gf-student', null);
  const starKey = () => { const s = student(); return 'gf-stars:' + (s ? (s.name + '|' + s.cls).toLowerCase() : ''); };
  const progress = () => store.get(starKey(), {});
  const stars = n => '<span class="stars" aria-label="' + n + ' of 3 stars">' + '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i></span>';
  const loading = {};
  function load(name) {
    if (!loading[name]) loading[name] = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/' + name + '.js';
      s.onload = ok; s.onerror = () => { delete loading[name]; s.remove(); no(new Error(name)); };
      document.body.appendChild(s);
    });
    return loading[name];
  }

  // ---------- pengiriman nilai ----------
  let flushing = null;
  function flush() {
    if (!URL_ || flushing) return flushing || Promise.resolve();
    flushing = (async () => {
      let q = store.get('gf-queue', []);
      while (q.length) {
        const item = q[0];
        try {
          const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item) });
          const j = await r.json();
          if (!j.ok && !j.drop) break;
        } catch (e) { break; }
        q = store.get('gf-queue', []).filter(x => x.id !== item.id); store.set('gf-queue', q);
      }
    })().finally(() => { flushing = null; });
    return flushing;
  }
  async function send(item) {
    store.set('gf-queue', store.get('gf-queue', []).concat(item));
    if (!URL_) return 'off';
    await flush(); await flush();
    return store.get('gf-queue', []).some(x => x.id === item.id) ? 'wait' : 'sent';
  }
  window.addEventListener('online', flush);

  // ---------- suara ----------
  let audio = null;
  const soundOn = () => store.get('gf-sound', true);
  function beep(notes, type) {
    if (!soundOn()) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      notes.forEach((hz, k) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + k * .11;
        o.type = type || 'triangle'; o.frequency.value = hz;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .24);
      });
    } catch (e) { /* tanpa suara bila perangkat tidak mendukung */ }
  }
  const speak = t => { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/_{2,}/g, ' blank ')); u.lang = 'en-GB'; u.rate = .85; speechSynthesis.speak(u); };

  // ---------- data tampilan ----------
  const ICONS = {
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6-4.5-4.2 6.1-.8z"/>',
    book: '<path d="M4 5c3-1.5 6-1.2 8 .8 2-2 5-2.3 8-.8v13c-3-1.5-6-1.2-8 .8-2-2-5-2.3-8-.8z"/><path d="M12 6v13"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6 8-6s7 1.5 8 6"/>',
    find: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    puzzle: '<path d="M4 8h4.5a2.2 2.2 0 1 1 4.4 0H17v4.1a2.2 2.2 0 1 1 0 4.4V20H4z"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    help: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4.5M12 17.4v.1"/>'
  };
  const icon = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';
  const WORLDS = [['Alphabet Orchard', 'apple'], ['Sunny Village', 'house'], ['Story Harbour', 'boat'], ['Kite Hills', 'kite'], ['Butterfly Forest', 'butterfly'], ['Wise Library', 'openbook'], ['Starry Space', 'astronaut']];
  const AVATARS = ['owl', 'cat', 'dog', 'fish', 'butterfly', 'bird'];
  // Parts of Speech: delapan jenis kata (p1 sampai p8) punya materi panjang dan latihan.
  const POS_ART = { p0: 'openbook', p1: 'apple', p2: 'child', p3: 'ball', p4: 'flower', p5: 'bird', p6: 'house', p7: 'kite', p8: 'bubble', p9: 'magnifier' };
  const posRefs = () => GF.index.ref.filter(r => r[0][0] === 'p');
  const posKey = id => 'P.' + id.slice(1);
  // Tricky Corner: topik yang sering membingungkan, [id, kode, judul, level, gambar].
  const trickyKey = id => 'T.' + id.slice(1);
  const trickyCard = (t, i, got) => '<article class="course ' + COLS[i % 6] + '" style="--i:' + (i % 8) + '"><div class="art-spot">' + art(t[4]) + '</div><span class="tag black">' + t[1] + '</span><p class="world">Level ' + t[3] + ' · ' + esc(GF.index.levels[t[3] - 1].cefr) + '</p><h3><a href="#/tricky/' + t[0] + '">' + esc(t[2]) + '</a></h3><p>' + stars(got[trickyKey(t[0])] || 0) + '</p><div class="row between"><a class="btn" href="#/tricky/' + t[0] + '">Learn</a><a class="btn primary" href="#/trickypractice/' + t[0] + '">Practise</a></div></article>';
  const trickyChips = list => '<div class="chips">' + list.map((t, i) => '<a class="' + COLS[i % 6] + '" href="#/tricky/' + t[0] + '"><b>' + t[1] + '</b> ' + esc(t[2]) + '</a>').join('') + '</div>';
  const face = () => { const s = student(); return s && AVATARS.includes(s.pet) ? s.pet : 'owl'; };

  const doneIn = (got, l) => l.chapters.filter((t, i) => (l.n + '.' + (i + 1)) in got).length;
  const starsIn = (got, l) => l.chapters.reduce((a, t, i) => a + (got[l.n + '.' + (i + 1)] || 0), 0);
  const nextIn = (got, l) => { const i = l.chapters.findIndex((t, k) => !((l.n + '.' + (k + 1)) in got)); return i < 0 ? 0 : i + 1; };
  const meter = (a, b) => '<div class="pline"><span>Progress</span><span>' + a + '/' + b + ' lessons</span></div><div class="meter"><i style="width:' + (a / b * 100) + '%"></i></div>';
  const ring = (a, b) => { const p = Math.round(a / b * 100); return '<span class="ring" style="--p:' + p + '" role="img" aria-label="' + p + ' percent done"><b>' + p + '%</b></span>'; };
  const row = (l, n, got) => '<a href="#/lesson/' + l.n + '/' + n + '"><span class="dot ' + COLS[(l.n - 1) % 6] + '">' + art(WORLDS[l.n - 1][1]) + '</span><span><b>' + l.n + '.' + n + ' ' + esc(l.chapters[n - 1]) + '</b><span class="small">Level ' + l.n + ': ' + esc(l.name) + '</span></span><span class="tag lv">' + esc(l.cefr) + '</span>' + stars(got[l.n + '.' + n] || 0) + '</a>';
  const totals = got => ({ lessons: Object.keys(got).length, stars: Object.values(got).reduce((a, b) => a + b, 0), perfect: Object.values(got).filter(v => v === 3).length });
  function badges(got) {
    const t = totals(got), champion = GF.index.levels.some(l => doneIn(got, l) === l.chapters.length);
    return [
      ['First step', 'Finish 1 practice', 'flag', t.lessons >= 1], ['Busy bee', 'Finish 5 lessons', 'butterfly', t.lessons >= 5], ['Explorer', 'Finish 20 lessons', 'boat', t.lessons >= 20],
      ['Perfect!', 'Get 3 stars once', 'bulb', t.perfect >= 1], ['Star collector', 'Collect 30 stars', 'star', t.stars >= 30], ['Level champion', 'Finish one whole level', 'trophy', champion]];
  }
  const badgeCard = b => '<div class="badge' + (b[3] ? '' : ' locked') + '">' + art(b[2]) + '<b>' + b[0] + '</b><span class="small">' + (b[3] ? 'Earned!' : b[1]) + '</span></div>';

  // ---------- kerangka ----------
  const strip = document.createElement('nav');
  strip.className = 'strip'; strip.setAttribute('aria-label', 'Levels');
  document.querySelector('.topbar').after(strip);
  const readbar = document.createElement('div');
  readbar.className = 'readbar'; readbar.innerHTML = '<i></i>'; readbar.hidden = true;
  document.body.appendChild(readbar);
  addEventListener('scroll', () => { if (readbar.hidden) return; const h = document.documentElement.scrollHeight - innerHeight; readbar.firstChild.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 100) + '%'; }, { passive: true });
  const levelLinks = now => GF.index.levels.map((l, i) => '<a class="lv' + (l.n === now ? ' on" aria-current="page' : '') + '" href="#/level/' + l.n + '" title="Level ' + l.n + ': ' + esc(l.name) + '"><span class="code ' + COLS[i % 6] + '">' + esc(l.cefr) + '</span><span class="name">' + esc(l.name) + '</span></a>').join('');

  function header(page, num) {
    const s = student();
    who.innerHTML = '<button type="button" class="mute" aria-pressed="' + soundOn() + '" aria-label="Sounds" title="Sounds on or off">' + icon(soundOn() ? 'sound' : 'mute') + '</button>' +
      (s ? '<a class="me" href="#/progress" title="My stars"><span class="avatar">' + art(face()) + '</span><span class="who"><b>' + esc(s.name) + '</b><small>★ ' + totals(progress()).stars + ' · ' + esc(s.cls) + '</small></span></a>' : '');
    who.querySelector('.mute').onclick = e => { store.set('gf-sound', !soundOn()); const b = e.currentTarget; b.setAttribute('aria-pressed', soundOn()); b.innerHTML = icon(soundOn() ? 'sound' : 'mute'); beep([660, 880]); };
    const now = ['level', 'lesson', 'practice', 'review'].includes(page) ? +num : 0;
    const on = now ? -1 : page === 'parts' || page === 'pospractice' ? 1 : page === 'tricky' || page === 'trickypractice' ? 2 : page === 'progress' ? 3 : page === 'book' || page === 'ref' ? 4 : 0;
    side.innerHTML = [['#/', 'home', 'Home'], ['#/parts', 'puzzle', 'Parts of Speech'], ['#/tricky', 'help', 'Tricky Corner'], ['#/progress', 'star', 'My stars'], ['#/book', 'book', 'Library']].map((m, i) => '<a href="' + m[0] + '"' + (i === on ? ' class="on" aria-current="page"' : '') + '>' + icon(m[1]) + '<span>' + m[2] + '</span></a>').join('') +
      '<p class="heading">Levels</p>' + levelLinks(now) + (s ? '<button type="button" class="end">' + icon('user') + '<span>Change</span></button>' : '');
    strip.innerHTML = levelLinks(now);
    const cur = strip.querySelector('.on'); if (cur) strip.scrollLeft = cur.offsetLeft - strip.offsetLeft - 8;
    const b = side.querySelector('button');
    if (b) b.onclick = () => { store.set('gf-student', null); if (location.hash === '#/' || !location.hash) route(); else location.hash = '#/'; };
  }

  // ---------- halaman depan ----------
  const greet = () => { const h = new Date().getHours(); return h < 11 ? 'Good morning' : h < 15 ? 'Hello' : h < 19 ? 'Good afternoon' : 'Good evening'; };
  const scenery = () => '<div class="scenery" aria-hidden="true">' + ['sun', 'cloud', 'kite', 'star'].map(n => art(n, 'f-' + n)).join('') + '</div>';
  function home(msg) {
    const s = student(), got = progress(), all = GF.index.levels, t = totals(got);
    const last = store.get(starKey() + ':last', 1), upcoming = [];
    let first = null;
    for (let step = 0; step < 7 && upcoming.length < 5; step++) {
      const l = all[(last - 1 + step) % 7];
      for (let n = 1; n <= l.chapters.length && upcoming.length < 5; n++) if (!((l.n + '.' + n) in got)) { first = first || [l, n]; upcoming.push(row(l, n, got)); }
    }
    let hero;
    if (!s) {
      hero = '<form class="hero-home yel" id="f">' + scenery() + '<div class="hero-art">' + art('owl', 'mascot') + '</div><div class="hero-text"><p class="bubble">Hoot hoot! I am Ollie. What is your name?</p><h1>Who is learning today?</h1>' + (msg ? '<p class="warn">' + esc(msg) + '</p>' : '') +
        '<fieldset class="pets"><legend>Pick your buddy</legend>' + AVATARS.map((a, i) => '<label><input type="radio" name="pet" value="' + a + '"' + (i ? '' : ' checked') + '><span>' + art(a) + '<em class="sr">' + a + '</em></span></label>').join('') + '</fieldset>' +
        '<div class="row fields"><label>Nickname<input name="name" maxlength="30" required autocomplete="off"></label><label>Class<input name="cls" maxlength="30" required autocomplete="off" placeholder="e.g. Monday A"></label><button class="big primary" type="submit">Let’s go!</button></div>' +
        '<p class="tiny">Use a nickname only. Your teacher can see your practice scores.</p></div></form>';
    } else {
      hero = '<section class="hero-home lil">' + scenery() + '<div class="hero-art">' + art(face(), 'mascot') + '</div><div class="hero-text"><p class="bubble">' + (t.lessons ? pick(['Ready for the next adventure?', 'You are doing great!', 'One more lesson today?']) : 'Your adventure starts here!') + '</p><h1>' + greet() + ', ' + esc(s.name) + '!</h1>' +
        '<div class="stats"><span><b>★ ' + t.stars + '</b> stars</span><span><b>' + t.lessons + '</b> lessons</span><span><b>' + badges(got).filter(b => b[3]).length + '</b> badges</span></div>' +
        (first ? '<div class="row"><a class="btn primary big pulse" href="#/lesson/' + first[0].n + '/' + first[1] + '">▶ ' + (t.lessons ? 'Continue' : 'Start') + ': ' + first[0].n + '.' + first[1] + ' ' + esc(first[0].chapters[first[1] - 1]) + '</a></div>' : '<p><b>You practised every lesson. Amazing!</b></p>') + '</div></section>';
    }
    const cards = all.map((l, i) => {
      const k = l.n, d = doneIn(got, l), nx = nextIn(got, l);
      return '<article class="course ' + COLS[i % 6] + '" style="--i:' + i + '"><div class="art-spot">' + art(WORLDS[i][1]) + '</div><span class="tag black">' + esc(l.cefr) + '</span>' +
        '<p class="world">' + WORLDS[i][0] + '</p><h3><a href="#/level/' + k + '">Level ' + k + ': ' + esc(l.name) + '</a></h3>' +
        '<div class="row between nums">' + ring(d, l.chapters.length) + '<span><b>' + d + '/' + l.chapters.length + '</b> lessons<br><b>★ ' + starsIn(got, l) + '</b> stars</span></div>' +
        '<div class="row between"><a class="btn" href="#/level/' + k + '">Open map</a><a class="btn primary" href="' + (nx ? '#/lesson/' + k + '/' + nx : '#/level/' + k) + '">' + (!nx ? 'Review' : d ? 'Continue' : 'Start') + '</a></div></article>';
    }).join('');
    const confused = '<div class="callout peach">' + art('magnifier') + '<div><b>Confused by in, on or at?</b><p>Tricky Corner explains the ' + GF.index.tricky.length + ' points that puzzle learners most.</p></div><a class="btn primary big" href="#/tricky">Open Tricky Corner</a></div>';
    app.innerHTML = hero + confused + '<div class="row between title"><h2>Choose your adventure</h2><button type="button" id="surprise">' + art('dice', 'mini') + ' Surprise me!</button></div><div class="courses">' + cards + '</div>' +
      '<div class="split"><section class="panel"><div class="row between"><h2>My next lessons</h2><a class="small link" href="#/level/' + last + '">View the map</a></div><div class="lessons">' + (upcoming.join('') || '<p>You practised every lesson. Amazing!</p>') + '</div></section>' +
      '<aside class="panel dark"><div class="trio">' + art('magnifier') + art('openbook') + art('bulb') + '</div><span class="tag sun">The most important key</span><h2>Parts of Speech</h2><p>Nouns, verbs, adjectives and friends. Learn what job each word does, then play the practice.</p><a class="btn primary big" href="#/parts">Open the 8 word types</a></aside></div>';
    document.getElementById('surprise').onclick = () => {
      const open = []; all.forEach(l => l.chapters.forEach((c, i) => { if (l.n === last && !((l.n + '.' + (i + 1)) in got)) open.push('#/lesson/' + l.n + '/' + (i + 1)); }));
      beep([523, 659, 784]); location.hash = open.length ? pick(open) : '#/lesson/' + last + '/' + (1 + Math.floor(Math.random() * all[last - 1].chapters.length));
    };
    const f = document.getElementById('f');
    if (f) f.onsubmit = e => {
      e.preventDefault();
      const name = f.elements.name.value.trim(), cls = f.elements.cls.value.trim();
      if (!name || !cls) return;
      store.set('gf-student', { name, cls, pet: f.elements.pet.value }); beep([523, 659, 784, 1047]); header(''); home();
    };
  }

  // ---------- peta level ----------
  function level(l) {
    const got = progress(), d = doneIn(got, l), nx = nextIn(got, l), i = l.n - 1, view = store.get('gf-view', 'map');
    const head = '<p class="crumb"><a href="#/">Home</a> / Level ' + l.n + '</p><section class="hero ' + COLS[i % 6] + '"><div class="hero-pic">' + art(WORLDS[i][1]) + '</div><div class="row"><span class="tag black">' + esc(l.cefr) + '</span><span class="tag">' + WORLDS[i][0] + '</span></div><h1>Level ' + l.n + ': ' + esc(l.name) + '</h1><p>' + esc(l.can) + '</p>' + meter(d, l.chapters.length) +
      '<div class="row">' + (nx ? '<a class="btn primary big" href="#/lesson/' + l.n + '/' + nx + '">▶ ' + (d ? 'Continue' : 'Start') + '</a>' : '') + '<a class="btn big" href="#/review/' + l.n + '">Level review</a></div></section>' +
      '<div class="row between title"><h2>Your learning path</h2><div class="switch" role="group" aria-label="View">' + [['map', 'Path'], ['list', 'List']].map(v => '<button type="button" data-v="' + v[0] + '" aria-pressed="' + (view === v[0]) + '">' + v[1] + '</button>').join('') + '</div></div>';
    let body;
    if (view === 'list') body = '<section class="panel"><div class="lessons">' + l.chapters.map((t, k) => row(l, k + 1, got)).join('') + '</div></section>';
    else {
      const wave = [0, .62, 1, .62, 0, -.62, -1, -.62];
      let steps = '', at = 0;
      l.chapters.forEach((t, k) => {
        const n = k + 1, id = l.n + '.' + n, done = id in got, here = n === nx;
        steps += '<li class="step' + (done ? ' done' : '') + (here ? ' here' : '') + '" style="--x:' + wave[at++ % 8] + '"><a href="#/lesson/' + l.n + '/' + n + '"><span class="node ' + (done || here ? COLS[i % 6] : 'white') + '">' + (here ? '<span class="buddy">' + art(face()) + '</span>' : '') + '<b>' + id + '</b></span><span class="label"><b>' + esc(t) + '</b>' + stars(got[id] || 0) + '</span></a></li>';
        if (n % 5 === 0 || n === l.chapters.length) {
          const from = Math.floor((n - 1) / 5) * 5 + 1; let all = true;
          for (let m = from; m <= n; m++) if (!((l.n + '.' + m) in got)) all = false;
          steps += '<li class="step prize' + (all ? ' done' : '') + '" style="--x:' + wave[at++ % 8] + '"><div><span class="node ' + (all ? 'yel' : 'white') + '">' + art('trophy') + '</span><span class="label"><b>' + (all ? 'Reward won!' : 'Reward') + '</b><span class="small">Finish ' + l.n + '.' + from + ' to ' + l.n + '.' + n + '</span></span></div></li>';
        }
      });
      body = '<section class="trail ' + COLS[i % 6] + '-soft"><svg class="line" aria-hidden="true"><path/></svg><ol>' + steps + '</ol><p class="finish">' + art('flag') + '<b>Finish line</b></p></section>';
    }
    const extra = GF.index.tricky.filter(t => t[3] === l.n);
    app.innerHTML = head + (extra.length ? '<section class="panel"><div class="row between"><h2 class="withpic">' + art('magnifier', 'mini') + ' Tricky topics in this level</h2></div>' + trickyChips(extra) + '</section>' : '') + body;
    app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { store.set('gf-view', b.dataset.v); level(l); app.querySelector('[data-v="' + b.dataset.v + '"]').focus(); });
    drawTrail();
  }
  function drawTrail() {
    const box = app.querySelector('.trail'); if (!box) return;
    const o = box.getBoundingClientRect(), pts = [...box.querySelectorAll('.node, .finish .pic')].map(n => { const r = n.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
    let d = '';
    pts.forEach((p, k) => { if (!k) d = 'M' + p[0] + ' ' + p[1]; else { const q = pts[k - 1], m = (q[1] + p[1]) / 2; d += ' C' + q[0] + ' ' + m + ' ' + p[0] + ' ' + m + ' ' + p[0] + ' ' + p[1]; } });
    const svg = box.querySelector('.line'); svg.setAttribute('width', box.clientWidth); svg.setAttribute('height', box.clientHeight); svg.firstChild.setAttribute('d', d);
  }
  let resizing = null;
  addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(drawTrail, 120); });
  if (document.fonts) document.fonts.ready.then(drawTrail);

  // ---------- bintang saya ----------
  function myStars() {
    const got = progress(), t = totals(got), s = student();
    app.innerHTML = '<section class="hero-home blue">' + scenery() + '<div class="hero-art">' + art('trophy', 'mascot') + '</div><div class="hero-text"><h1>' + (s ? esc(s.name) + '’s treasure' : 'My stars') + '</h1><p>' + (s ? 'Finish a practice to colour the stars.' : 'Write your name on the Home page to keep your stars.') + '</p><div class="stats"><span><b>★ ' + t.stars + '</b> stars</span><span><b>' + t.lessons + '</b> lessons</span><span><b>' + t.perfect + '</b> perfect</span></div></div></section>' +
      '<h2>My badges</h2><div class="badges">' + badges(got).map(badgeCard).join('') + '</div><section class="panel"><div class="row between"><h2 class="withpic">' + art('bulb', 'mini') + ' Parts of Speech</h2></div><div class="map">' +
      posRefs().filter(r => +r[1].slice(1) >= 1 && +r[1].slice(1) <= 8).map((r, i) => '<a class="' + (posKey(r[0]) in got ? COLS[i % 6] : '') + '" href="#/parts/' + r[0] + '" title="' + esc(r[2]) + '">' + esc(r[2]) + stars(got[posKey(r[0])] || 0) + '</a>').join('') + '</div></section><section class="panel"><div class="row between"><h2 class="withpic">' + art('magnifier', 'mini') + ' Tricky Corner</h2></div><div class="map">' +
      GF.index.tricky.map((t, i) => '<a class="' + (trickyKey(t[0]) in got ? COLS[i % 6] : '') + '" href="#/tricky/' + t[0] + '" title="' + esc(t[2]) + '">' + t[1] + stars(got[trickyKey(t[0])] || 0) + '</a>').join('') + '</div></section>' + GF.index.levels.map((l, i) =>
        '<section class="panel"><div class="row between"><h2 class="withpic">' + art(WORLDS[i][1], 'mini') + ' Level ' + l.n + ': ' + esc(l.name) + '</h2><b>★ ' + starsIn(got, l) + ' / ' + l.chapters.length * 3 + '</b></div><div class="map">' +
        l.chapters.map((c, k) => { const id = l.n + '.' + (k + 1); return '<a class="' + (id in got ? COLS[i % 6] : '') + '" href="#/lesson/' + l.n + '/' + (k + 1) + '" title="' + esc(c) + '">' + id + stars(got[id] || 0) + '</a>'; }).join('') + '</div></section>').join('');
  }

  // ---------- materi ----------
  const HEADS = [[/objectives/i, 'target'], [/understanding/i, 'bulb'], [/rules|pattern|types|eight parts/i, 'openbook'], [/detail|look closely|spot/i, 'magnifier'], [/example/i, 'star'], [/watch out|mistake/i, 'flag'], [/further/i, 'wand'], [/read:/i, 'book'], [/question/i, 'bubble'], [/where it goes|same word|endings|sentence/i, 'pencil']];
  function decorate(l) {
    app.querySelectorAll('.lesson table').forEach(t => { const d = document.createElement('div'); d.className = 'scroll'; t.before(d); d.appendChild(t); if (t.rows[0] && t.rows[0].cells.length > 3) t.classList.add('wide'); });
    app.querySelectorAll('.lesson h3').forEach(h => { const m = HEADS.find(x => x[0].test(h.textContent)); if (m) h.insertAdjacentHTML('afterbegin', '<span class="hi">' + art(m[1]) + '</span>'); });
    app.querySelectorAll('.lesson .chh h2').forEach(h => h.closest('.chh').insertAdjacentHTML('beforeend', '<span class="chpic">' + art(l ? WORLDS[l.n - 1][1] : 'openbook') + '</span>'));
    app.querySelectorAll('.lesson .def').forEach(p => { p.innerHTML = '<span class="says">' + art('owl') + '</span><span>' + p.innerHTML + '</span>'; });
    app.querySelectorAll('.lesson .ex li, .lesson .story').forEach(item => {
      const text = item.textContent.replace(/➜/g, '. ').trim(), b = document.createElement('button');
      b.type = 'button'; b.className = 'say-it'; b.setAttribute('aria-label', 'Listen'); b.title = 'Listen'; b.innerHTML = icon('sound'); b.onclick = () => speak(text); item.appendChild(b);
    });
  }
  function reading(crumb, list, html, top, bottom, l) {
    app.innerHTML = '<p class="crumb">' + crumb + '</p><div class="study"><nav class="panel toc" aria-label="Lessons">' + list + '</nav><div class="reading">' + (top || '') + '<div class="lesson">' + html + '</div>' + (bottom || '') + '</div></div>';
    decorate(l);
    readbar.hidden = false; readbar.firstChild.style.width = '0';
    const t = app.querySelector('.toc'), on = t.querySelector('.on'); if (on) t.scrollTop = on.offsetTop - t.offsetTop - t.clientHeight / 2;
  }
  const levelList = (l, n) => { const got = progress(); return l.chapters.map((t, i) => '<a href="#/lesson/' + l.n + '/' + (i + 1) + '"' + (i + 1 === n ? ' class="on" aria-current="page"' : '') + '><b>' + l.n + '.' + (i + 1) + '</b><span>' + esc(t) + ((l.n + '.' + (i + 1)) in got ? ' <em class="tick">✓</em>' : '') + '</span></a>').join('') + '<a href="#/review/' + l.n + '"' + (n === 0 ? ' class="on"' : '') + '><b>★</b><span>Level review</span></a>'; };
  const refList = id => GF.index.ref.filter(r => r[0][0] === 'a').map(r => '<a href="#/ref/' + r[0] + '"' + (r[0] === id ? ' class="on" aria-current="page"' : '') + '><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></a>').join('');
  function library() {
    const card = (r, i) => '<a class="shelf ' + COLS[i % 6] + '" style="--i:' + (i % 10) + '" href="#/ref/' + r[0] + '">' + art('openbook') + '<span class="tag black">' + esc(r[1]) + '</span><b>' + esc(r[2]) + '</b></a>';
    app.innerHTML = '<section class="hero-home mint">' + scenery() + '<div class="hero-art">' + art('openbook', 'mascot') + '</div><div class="hero-text"><h1>Library</h1><p>Open a book. Find lists and charts for every level.</p><div class="row"><a class="btn big" href="#/parts">Parts of Speech ➜</a></div></div></section>' +
      '<h2>Appendices</h2><div class="shelves">' + GF.index.ref.filter(r => r[0][0] === 'a').map(card).join('') + '</div>';
  }

  // ---------- Parts of Speech ----------
  function parts() {
    const got = progress(), refs = posRefs();
    const done = refs.filter(r => posKey(r[0]) in got).length;
    const card = (r, i) => {
      const n = +r[1].slice(1), quiz = n >= 1 && n <= 8, id = r[0];
      return '<article class="course ' + COLS[i % 6] + '" style="--i:' + i + '"><div class="art-spot">' + art(POS_ART[id]) + '</div><span class="tag black">' + esc(r[1]) + '</span><p class="world">' + (quiz ? '4 pages · 20 questions' : n ? 'Review' : 'Start here') + '</p><h3><a href="#/parts/' + id + '">' + esc(r[2]) + '</a></h3>' +
        (quiz ? '<p>' + stars(got[posKey(id)] || 0) + '</p><div class="row between"><a class="btn" href="#/parts/' + id + '">Learn</a><a class="btn primary" href="#/pospractice/' + id + '">Practise</a></div>' : '<div class="row"><a class="btn primary" href="#/parts/' + id + '">Read</a></div>') + '</article>';
    };
    app.innerHTML = '<section class="hero-home yel">' + scenery() + '<div class="hero-art">' + art('bulb', 'mascot') + '</div><div class="hero-text"><p class="bubble">Every word has a job. Let’s find it!</p><h1>Parts of Speech</h1><p>The key to every sentence. Learn the eight word types, then test yourself.</p><div class="stats"><span><b>' + done + ' / 8</b> practised</span></div></div></section>' +
      '<div class="courses">' + refs.map(card).join('') + '</div>';
  }

  // ---------- Tricky Corner ----------
  function trickyHome() {
    const got = progress(), all = GF.index.tricky, done = all.filter(t => trickyKey(t[0]) in got).length;
    app.innerHTML = '<section class="hero-home peach">' + scenery() + '<div class="hero-art">' + art('magnifier', 'mascot') + '</div><div class="hero-text"><p class="bubble">In, on or at? Make or do? Let’s solve it!</p><h1>Tricky Corner</h1><p>The points that confuse learners most, explained step by step with Indonesian comparisons.</p><div class="stats"><span><b>' + done + ' / ' + all.length + '</b> practised</span></div></div></section>' +
      GF.index.levels.filter(l => all.some(t => t[3] === l.n)).map(l => '<h2>Level ' + l.n + ': ' + esc(l.name) + ' (' + esc(l.cefr) + ')</h2><div class="courses">' + all.map((t, i) => t[3] === l.n ? trickyCard(t, i, got) : '').join('') + '</div>').join('');
  }
  function trickyJob(id) {
    const at = GF.index.tricky.findIndex(t => t[0] === id), t = GF.index.tricky[at], nx = GF.index.tricky[at + 1];
    return { key: trickyKey(id), code: t[1], level: 'T', title: 'Tricky Corner: ' + t[2], q: GF.tq[id], bonus: null, last: 0, page: ['trickypractice', 0],
      crumb: '<a href="#/tricky">Tricky Corner</a> / <a href="#/tricky/' + id + '">' + esc(t[2]) + '</a>',
      next: nx ? ['#/tricky/' + nx[0], 'Next tricky topic ➜'] : ['#/tricky', 'Back to Tricky Corner'] };
  }

  // ---------- latihan ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Huruf besar dan tanda baca hanya diabaikan bila jawabannya tidak bergantung pada itu.
  function same(typed, answer, strict) {
    const base = s => s.replace(/[‘’`´]/g, "'").replace(/\s+/g, ' ').trim();
    let a = base(typed), b = base(answer);
    if (!strict) { a = a.toLowerCase(); b = b.toLowerCase(); }
    if (/[A-Za-z0-9]$/.test(b)) a = a.replace(/\s*[.!?,;:]+$/, '');
    return a === b;
  }
  GF.same = same;
  const gapText = (p, words) => { let i = 0; return p.replace(/___/g, () => words[i++]); };
  const CHEERS = ['Brilliant!', 'Super!', 'Nice one!', 'Well done!', 'Fantastic!', 'You got it!'];
  const TRY = ['Almost!', 'Good try!', 'Keep going!', 'Nearly there!'];
  function confetti(n) {
    if (calm()) return;
    for (let k = 0; k < n; k++) { const c = document.createElement('i'); c.className = 'confetti ' + COLS[k % 6]; c.style.left = Math.random() * 98 + 'vw'; c.style.animationDelay = Math.random() * .9 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 4200); }
  }
  let keys = null;
  document.addEventListener('keydown', e => { if (keys) keys(e); });

  function chapterJob(l, n, ch) {
    const id = l.n + '.' + n, title = l.chapters[n - 1];
    return { key: id, code: id, level: l.n, title, q: ch.q, bonus: ch.bonus, last: l.n, page: ['practice', l.n],
      crumb: '<a href="#/level/' + l.n + '">Level ' + l.n + '</a> / <a href="#/lesson/' + l.n + '/' + n + '">' + id + ' ' + esc(title) + '</a>',
      next: n < l.chapters.length ? ['#/lesson/' + l.n + '/' + (n + 1), 'Next lesson ➜'] : ['#/level/' + l.n, 'Back to the map'] };
  }
  function posJob(id) {
    const n = +id.slice(1), r = GF.index.ref.find(x => x[0] === id);
    return { key: posKey(id), code: 'P' + n, level: 'P', title: 'Parts of Speech: ' + r[2], q: GF.posq[id], bonus: null, last: 0, page: ['pospractice', 0],
      crumb: '<a href="#/parts">Parts of Speech</a> / <a href="#/parts/' + id + '">' + esc(r[2]) + '</a>',
      next: n < 8 ? ['#/parts/p' + (n + 1), 'Next word type ➜'] : ['#/parts', 'Back to Parts of Speech'] };
  }
  function practice(job, pics) {
    const title = job.title, qs = job.q, results = [];
    let i = 0, streak = 0;
    const top = () => '<p class="crumb">' + job.crumb + '</p>';
    const track = () => '<div class="track"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + i + '"><i style="width:' + (i / qs.length * 100) + '%"></i></div><span class="runner" style="--at:' + (i / qs.length) + '">' + art(face()) + '</span><span class="goal">' + art('flag') + '</span></div>';
    function show() {
      const q = qs[i];
      const picture = q.pic ? '<div class="pics">' + q.pic.map(x => pics[x]).join('') + '</div>' : '';
      let body;
      if (q.k === 'pick') body = (q.p ? '<p class="prompt">' + esc(q.p) + '</p>' : '') + '<div class="opts">' + shuffle(q.o).map((o, k) => '<button type="button" class="opt ' + ['blue', 'peach', 'lil'][k % 3] + '" data-o="' + esc(o) + '"><span class="key" aria-hidden="true">' + (k + 1) + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>';
      else {
        let g = 0;
        body = '<form autocomplete="off"><p class="prompt">' + esc(q.p).replace(/___/g, () => '<input aria-label="gap ' + (++g) + '" required autocapitalize="off" autocorrect="off" spellcheck="false">') + '</p><p style="margin-top:16px"><button class="big primary" type="submit">Check ✓</button></p></form>';
      }
      app.innerHTML = '<div class="narrow">' + top() + track() + '<div class="panel quiz"><div class="row between wide-row"><span class="tag">Question ' + (i + 1) + ' of ' + qs.length + '</span>' + (streak > 1 ? '<span class="tag sun pop">🔥 ' + streak + ' in a row!</span>' : '') + '<button type="button" id="hear">' + icon('sound') + ' Listen</button></div><p class="head">' + esc(q.h) + '</p>' + picture + body + '<div id="fb" aria-live="polite"></div></div></div>';
      document.getElementById('hear').onclick = () => speak(q.k === 'pick' ? (q.p || q.h) : q.p);
      if (q.k === 'pick') {
        const btns = [...app.querySelectorAll('.opts button')];
        btns.forEach(b => b.onclick = () => {
          keys = null;
          const good = b.dataset.o === q.a;
          btns.forEach(x => { x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); else x.classList.add('dim'); });
          if (!good) { b.classList.remove('dim'); b.classList.add('wrong'); }
          done(good, q.p || q.o.join(' / '), b.dataset.o, q.a);
        });
        keys = e => { const b = btns[+e.key - 1]; if (b && !e.metaKey && !e.ctrlKey && document.activeElement !== document.getElementById('q')) b.click(); };
      } else {
        keys = null;
        const f = app.querySelector('form'), inputs = [...f.querySelectorAll('input')];
        inputs[0].focus({ preventScroll: true });
        f.onsubmit = e => {
          e.preventDefault();
          if (f.dataset.done) return;
          if (inputs.some(x => !x.value.trim())) { inputs.find(x => !x.value.trim()).focus(); return; }
          f.dataset.done = '1';
          const strict = /punctuation|capital/i.test(title);
          const marks = inputs.map((x, k) => q.g[k].some(a => same(x.value, a, strict)));
          inputs.forEach((x, k) => { x.readOnly = true; x.classList.add(marks[k] ? 'right' : 'wrong'); });
          f.querySelector('button').remove();
          done(marks.every(Boolean), q.p, inputs.map(x => x.value.trim()).join(', '), gapText(q.p, q.g.map(a => a[0])));
        };
      }
    }
    function done(good, prompt, given, answer) {
      results.push({ good, prompt, given, answer });
      streak = good ? streak + 1 : 0;
      beep(good ? [659, 880] : [330, 262], good ? 'triangle' : 'sine');
      const fb = document.getElementById('fb');
      fb.innerHTML = '<div class="say ' + (good ? 'mint' : 'pink') + '">' + art(good ? 'happy' : 'tired') + '<div><b>' + pick(good ? CHEERS : TRY) + '</b><p>' + (good ? 'That is correct.' : 'Answer: ' + esc(answer)) + '</p></div><button type="button" class="big primary">' + (i + 1 < qs.length ? 'Next ➜' : 'See my score') + '</button></div>';
      const next = fb.querySelector('button'); next.focus({ preventScroll: true });
      if (next.getBoundingClientRect().bottom > innerHeight - 100) next.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' });
      next.onclick = () => { i++; if (i < qs.length) { show(); window.scrollTo(0, 0); } else finish(); };
    }
    function finish() {
      keys = null;
      const right = results.filter(r => r.good).length, pct = Math.round(right / qs.length * 100);
      const won = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
      const got = progress(), had = badges(got).map(b => b[3]);
      got[job.key] = Math.max(got[job.key] || 0, won); store.set(starKey(), got); if (job.last) store.set(starKey() + ':last', job.last);
      const fresh = badges(got).filter((b, k) => b[3] && !had[k]);
      const s = student(), wrong = results.filter(r => !r.good);
      const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 9), name: s.name, cls: s.cls, level: job.level, chapter: job.code, title, correct: right, total: qs.length, score: pct,
        wrong: wrong.map(r => r.prompt + ' [answered: ' + r.given + ']').join(' | ').slice(0, 1500) };
      const b = job.bonus;
      const bonus = b ? '<div class="panel quiz lil"><div class="row">' + art('wand', 'mini') + '<h2>Bonus time</h2></div><p>This part has no score. Read, think, then check.</p><div class="list"><div>' + esc(b.story) + '</div>' +
        b.qa.map(p => '<div><b>' + esc(p[0]) + '</b><details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') +
        (b.d.length ? '<h3>' + esc(b.di || 'Change the sentence') + '</h3>' + b.d.map(p => '<div>' + esc(p[0]) + '<details><summary>Show answer</summary>' + esc(p[1]) + '</details></div>').join('') : '') +
        '<h3>Talk or write</h3><div>' + esc(b.talk) + '</div></div></div>' : '';
      const nxt = '<a class="btn primary big" href="' + job.next[0] + '">' + job.next[1] + '</a>';
      app.innerHTML = '<div class="narrow">' + top() + '<div class="panel quiz result yel"><div class="winner">' + art(won === 3 ? 'trophy' : won ? face() : 'tired') + '</div><h1>' + (won === 3 ? 'Amazing!' : won === 2 ? 'Well done!' : won ? 'Good work!' : 'Keep going!') + '</h1><div class="bigstars" aria-label="' + won + ' of 3 stars">' + [0, 1, 2].map(k => '<span class="' + (k < won ? 'lit' : '') + '" style="--i:' + k + '">★</span>').join('') + '</div><p class="score">' + right + ' / ' + qs.length + '</p><p id="sent" aria-live="polite">Sending your score ...</p>' +
        (fresh.length ? '<div class="newbadge"><b>New badge!</b><div class="badges">' + fresh.map(badgeCard).join('') + '</div></div>' : '') +
        '<div class="row center"><button type="button" class="big" id="again">↻ Try again</button>' + nxt + '</div>' +
        (wrong.length ? '<div class="list"><h3>Look again</h3>' + wrong.map(r => '<div>' + esc(r.prompt) + '<br><span class="x">✗ ' + esc(r.given) + '</span><br><span class="v">✓ ' + esc(r.answer) + '</span></div>').join('') + '</div>' : '') + '</div>' + bonus + '</div>';
      window.scrollTo(0, 0); header(job.page[0], job.page[1]);
      document.getElementById('again').onclick = () => practice(job, pics);
      setTimeout(() => beep(won >= 2 ? [523, 659, 784, 1047] : [392, 440, 523]), 250);
      if (won >= 2) confetti(won === 3 ? 70 : 40);
      const label = document.getElementById('sent');
      send(item).then(state => { label.textContent = state === 'sent' ? 'Your score is sent to your teacher.' : state === 'wait' ? 'Score saved on this device. It will be sent when the connection works.' : 'Score saved on this device only. (Teacher: the score sheet is not set up yet.)'; });
    }
    show();
  }

  // ---------- rute ----------
  let turn = 0;
  async function route() {
    const mine = ++turn, p = location.hash.replace(/^#\/?/, '').split('/');
    keys = null; readbar.hidden = true; document.body.classList.toggle('playing', ['practice', 'pospractice', 'trickypractice'].includes(p[0]) && !!student()); header(p[0], p[1]); closeSearch(); window.scrollTo(0, 0);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const l = GF.index.levels[+p[1] - 1], n = +p[2];
    const start_ = '<a href="#/">Home</a> / ';
    try {
      if (p[0] === 'level' && l) return level(l);
      if (p[0] === 'progress') return myStars();
      if (p[0] === 'book') return library();
      if (p[0] === 'ref' && /^p\d$/.test(p[1] || '')) { location.replace('#/parts/' + p[1]); return; }
      if (p[0] === 'parts' || p[0] === 'pospractice') {
        const refs = posRefs(), at = refs.findIndex(r => r[0] === p[1]);
        if (at < 0) return parts();
        await load('ref'); if (mine !== turn) return;
        const id = p[1], quiz = GF.posq[id];
        if (p[0] === 'pospractice' && quiz) { if (!student()) return home('Write your name first, then open the practice again.'); return practice(posJob(id), {}); }
        const list = refs.map(r => '<a href="#/parts/' + r[0] + '"' + (r[0] === id ? ' class="on" aria-current="page"' : '') + '><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + (posKey(r[0]) in progress() ? ' <em class="tick">✓</em>' : '') + '</span></a>').join('');
        const start = quiz ? '<a class="btn primary big" href="#/pospractice/' + id + '">▶ Start practice (' + quiz.length + ' questions)</a>' : '';
        const nx = refs[at + 1], pv = refs[at - 1];
        return reading(start_ + '<a href="#/parts">Parts of Speech</a>', list, GF.ref[id], start ? '<div class="row">' + start + '</div>' : '',
          (quiz ? '<div class="callout ' + COLS[at % 6] + '">' + art(face()) + '<div><b>Your turn!</b><p>Answer 20 questions and collect up to 3 stars.</p></div>' + start + '</div>' : '') +
          '<div class="row between">' + (pv ? '<a class="btn" href="#/parts/' + pv[0] + '">⬅ ' + esc(pv[2]) + '</a>' : '<span></span>') + (nx ? '<a class="btn" href="#/parts/' + nx[0] + '">' + esc(nx[2]) + ' ➜</a>' : '<span></span>') + '</div>');
      }
      if (p[0] === 'tricky' || p[0] === 'trickypractice') {
        const all = GF.index.tricky, at = all.findIndex(t => t[0] === p[1]);
        if (at < 0) return trickyHome();
        await load('tricky'); if (mine !== turn) return;
        const id = p[1], count = GF.tq[id].length;
        if (p[0] === 'trickypractice') { if (!student()) return home('Write your name first, then open the practice again.'); return practice(trickyJob(id), {}); }
        const list = all.map(t => '<a href="#/tricky/' + t[0] + '"' + (t[0] === id ? ' class="on" aria-current="page"' : '') + '><b>' + t[1] + '</b><span>' + esc(t[2]) + (trickyKey(t[0]) in progress() ? ' <em class="tick">✓</em>' : '') + '</span></a>').join('');
        const start = '<a class="btn primary big" href="#/trickypractice/' + id + '">▶ Start practice (' + count + ' questions)</a>';
        const nx = all[at + 1], pv = all[at - 1];
        return reading(start_ + '<a href="#/tricky">Tricky Corner</a>', list, GF.tricky[id], '<div class="row">' + start + '</div>',
          '<div class="callout ' + COLS[at % 6] + '">' + art(face()) + '<div><b>Your turn!</b><p>Answer ' + count + ' questions and collect up to 3 stars.</p></div>' + start + '</div>' +
          '<div class="row between">' + (pv ? '<a class="btn" href="#/tricky/' + pv[0] + '">⬅ ' + esc(pv[2]) + '</a>' : '<span></span>') + (nx ? '<a class="btn" href="#/tricky/' + nx[0] + '">' + esc(nx[2]) + ' ➜</a>' : '<span></span>') + '</div>');
      }
      if (p[0] === 'ref') {
        await load('ref'); if (mine !== turn) return;
        const at = GF.index.ref.findIndex(r => r[0] === p[1]); if (at < 0) return library();
        const nx = GF.index.ref[at + 1];
        return reading(start_ + '<a href="#/book">Library</a>', refList(p[1]), GF.ref[p[1]], '', nx ? '<div class="row"><a class="btn primary big" href="#/ref/' + nx[0] + '">Next: ' + esc(nx[2]) + '</a></div>' : '');
      }
      if ((p[0] === 'lesson' || p[0] === 'practice' || p[0] === 'review') && l) {
        await load('l' + l.n); if (mine !== turn) return;
        const data = GF.levels[l.n], back = start_ + '<a href="#/level/' + l.n + '">Level ' + l.n + '</a>';
        if (p[0] === 'review') return reading(back, levelList(l, 0), data.review, '', '', l);
        const ch = data.chapters[n]; if (!ch) return level(l);
        if (p[0] === 'practice') { if (!student()) return home('Write your name first, then open the practice again.'); return practice(chapterJob(l, n, ch), data.art || {}); }
        const start = '<a class="btn primary big" href="#/practice/' + l.n + '/' + n + '">▶ Start practice (' + ch.q.length + ' questions)</a>';
        return reading(back, levelList(l, n), ch.html, '<div class="row">' + start + '</div>',
          '<div class="callout ' + COLS[(l.n - 1) % 6] + '">' + art(face()) + '<div><b>Your turn!</b><p>Play the practice and collect up to 3 stars.</p></div>' + start + '</div><div class="row between">' + (n > 1 ? '<a class="btn" href="#/lesson/' + l.n + '/' + (n - 1) + '">⬅ Previous lesson</a>' : '<span></span>') + (n < l.chapters.length ? '<a class="btn" href="#/lesson/' + l.n + '/' + (n + 1) + '">Next lesson ➜</a>' : '<span></span>') + '</div>', l);
      }
      home();
    } catch (e) {
      app.innerHTML = '<div class="panel pink"><h2>This page did not load.</h2><p>Check the internet connection, then try again.</p><p style="margin-top:12px"><button type="button">Try again</button></p></div>';
      app.querySelector('button').onclick = route;
    }
  }

  // ---------- pencarian ----------
  const form = document.getElementById('search'), box = document.getElementById('q'), found = document.getElementById('found');
  function matches(text) {
    const t = text.trim().toLowerCase(); if (!t) return [];
    const out = [];
    GF.index.levels.forEach(l => l.chapters.forEach((c, i) => { const label = l.n + '.' + (i + 1) + ' ' + c; if (label.toLowerCase().includes(t)) out.push(['#/lesson/' + l.n + '/' + (i + 1), label]); }));
    GF.index.tricky.forEach(x => { const label = x[1] + ' ' + x[2]; if (label.toLowerCase().includes(t)) out.unshift(['#/tricky/' + x[0], label]); });
    GF.index.ref.forEach(r => { const label = r[1] + ' ' + r[2]; if (label.toLowerCase().includes(t)) out.push([(r[0][0] === 'p' ? '#/parts/' : '#/ref/') + r[0], label]); });
    return out;
  }
  function closeSearch() { found.hidden = true; box.value = ''; }
  box.oninput = () => {
    const m = matches(box.value);
    found.hidden = !box.value.trim();
    found.innerHTML = m.length ? m.slice(0, 8).map(x => '<a href="' + x[0] + '">' + esc(x[1]) + '</a>').join('') + (m.length > 8 ? '<p>' + (m.length - 8) + ' more. Type more letters.</p>' : '') : '<p>No lesson found.</p>';
  };
  form.onsubmit = e => { e.preventDefault(); const m = matches(box.value); if (m.length) { if (location.hash === m[0][0]) closeSearch(); else location.hash = m[0][0]; } };
  found.onclick = e => { if (e.target.closest('a')) setTimeout(closeSearch, 0); };
  document.addEventListener('click', e => { if (!form.contains(e.target)) found.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') found.hidden = true; });
  form.querySelector('button').innerHTML = icon('find');
  document.querySelector('.brand').insertAdjacentHTML('afterbegin', art('owl', 'brandpic'));
  window.addEventListener('hashchange', route);
  route(); flush();
})();
