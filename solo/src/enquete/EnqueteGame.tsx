import { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { reloadFresh } from '../reload';
import { loadJson, saveJson } from '../storage';
import { PUZZLES } from './catalog';
import { cellName, clueText, makeBoard, murderer, windowCells, KINDS, type Cell, type Puzzle } from './engine';
import { nextHint, type Hint } from './hints';

const KEY = 'enquete-save';
interface Mark { x: boolean; pencil: number[] }
interface State { placed: (Cell | null)[]; marks: Mark[][] }
interface Save { states: Record<string, State>; solved: Record<string, boolean>; auto: boolean }
type Mode = 'place' | 'cross' | 'pencil';

const ROOM_COLORS = ['#fef3c7', '#dbeafe', '#dcfce7', '#fce7f3', '#ede9fe', '#ffedd5', '#cffafe', '#f1f5f9', '#fef9c3'];
const initial = (p: Puzzle): State => ({ placed: p.people.map(() => null), marks: Array.from({ length: p.n }, () => Array.from({ length: p.n }, () => ({ x: false, pencil: [] }))) });
const NIVEAUX = ['Tutoriel', 'Facile (4x4)', 'Moyen (5x5)', 'Moyen+ (6x6)', 'Difficile (7x7)', 'Expert (8x8)', 'Maître (9x9)'];

export function EnqueteGame({ onHome }: { onHome: () => void }) {
  const [save, setSave] = useState<Save>(() => loadJson<Save>(KEY, { states: {}, solved: {}, auto: true }));
  const [pid, setPid] = useState<string | null>(null);
  const persist = (s: Save) => { setSave(s); saveJson(KEY, s); };
  const puzzle = PUZZLES.find((p) => p.id === pid) ?? null;

  const head = (
    <View style={s.top}>
      <Pressable onPress={puzzle ? () => setPid(null) : onHome} style={s.topBtn}><Text style={s.topTxt}>{puzzle ? '← Enquêtes' : '← Jeux'}</Text></Pressable>
      <Text style={s.topTitle}>{puzzle ? puzzle.titre : ''}</Text>
      <Pressable onPress={reloadFresh} style={[s.topBtn, { alignItems: 'flex-end' }]} accessibilityLabel="Recharger la dernière version du jeu"><Text style={s.topTxt}>↻</Text></Pressable>
    </View>
  );

  if (!puzzle) {
    return (
      <SafeAreaView style={s.root}>
        <StatusBar style="light" />
        {head}
        <ScrollView contentContainerStyle={s.body}>
          <Text style={s.title}>🔎 Enquête en grille</Text>
          <Text style={s.sub}>Place les suspects et la victime sur le plan grâce aux indices, puis désigne le meurtrier.</Text>
          <View style={s.rules}>
            <Text style={s.rule}>• Chaque ligne et chaque colonne contient exactement une personne (victime comprise).</Text>
            <Text style={s.rule}>• Les traits épais sont des murs : ils séparent les pièces.</Text>
            <Text style={s.rule}>• La victime est dans une pièce avec exactement 2 personnes : elle et le meurtrier.</Text>
            <Text style={s.rule}>• Fauteuil, tapis et lit peuvent être occupés ; table, télé, plante, étagère, carton et caisse non.</Text>
            <Text style={s.rule}>• « À côté » : case voisine (jamais en diagonale), dans la même pièce.</Text>
          </View>
          {NIVEAUX.map((label, lv) => {
            const list = PUZZLES.filter((p) => p.niveau === lv);
            if (!list.length) return null;
            return (
              <View key={lv} style={{ alignSelf: 'stretch', maxWidth: 520, gap: 8 }}>
                <Text style={s.group}>{label}</Text>
                {list.map((p) => (
                  <Pressable key={p.id} onPress={() => setPid(p.id)} style={s.level} accessibilityRole="button">
                    <Text style={s.levelTitle}>{save.solved[p.id] ? '✅ ' : ''}{p.titre}</Text>
                    <Text style={s.levelSub}>{p.n}x{p.n} · {save.solved[p.id] ? 'résolue' : save.states[p.id] ? 'en cours' : 'à faire'}</Text>
                  </Pressable>
                ))}
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.root}>
      <StatusBar style="light" />
      {head}
      <Play key={puzzle.id} puzzle={puzzle} save={save} persist={persist} />
    </SafeAreaView>
  );
}

function Play({ puzzle: p, save, persist }: { puzzle: Puzzle; save: Save; persist: (s: Save) => void }) {
  const b = useMemo(() => makeBoard(p), [p]);
  const { width } = useWindowDimensions();
  const [st, setSt] = useState<State>(() => save.states[p.id] ?? initial(p));
  const [past, setPast] = useState<State[]>([]);
  const [future, setFuture] = useState<State[]>([]);
  const [mode, setMode] = useState<Mode>('place');
  const [sel, setSel] = useState<number>(0);
  const [hint, setHint] = useState<Hint | null>(null);
  const [hintLv, setHintLv] = useState(0);
  const [why, setWhy] = useState(false);
  const [msg, setMsg] = useState('');
  const [accuse, setAccuse] = useState<number | null>(null);
  const [verdict, setVerdict] = useState<'ok' | 'ko' | null>(save.solved[p.id] ? 'ok' : null);

  useEffect(() => { persist({ ...save, states: { ...save.states, [p.id]: st } }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [st]);

  const commit = (next: State) => { setPast((h) => [...h, st]); setFuture([]); setSt(next); setHint(null); setMsg(''); };
  const undo = () => { if (!past.length) return; setFuture((f) => [st, ...f]); setSt(past[past.length - 1]); setPast(past.slice(0, -1)); setHint(null); };
  const redo = () => { if (!future.length) return; setPast((h) => [...h, st]); setSt(future[0]); setFuture(future.slice(1)); setHint(null); };

  const personAt = (r: number, c: number) => st.placed.findIndex((q) => q && q[0] === r && q[1] === c);
  const cloneMarks = () => st.marks.map((row) => row.map((m) => ({ x: m.x, pencil: [...m.pencil] })));
  const allPlaced = st.placed.every(Boolean);

  const place = (i: number, cell: Cell, base: State = st): State => {
    const placed = base.placed.map((q, k) => (k === i ? cell : q && q[0] === cell[0] && q[1] === cell[1] ? null : q));
    const marks = base.marks.map((row) => row.map((m) => ({ x: m.x, pencil: [...m.pencil] })));
    marks[cell[0]][cell[1]] = { x: false, pencil: [] };
    return { placed, marks };
  };

  const tap = (r: number, c: number) => {
    const here = personAt(r, c);
    if (mode === 'place') {
      if (here === sel) { const placed = st.placed.map((q, k) => (k === sel ? null : q)); commit({ ...st, placed }); return; }
      if (!b.occ[r][c]) { setMsg('On ne peut pas se tenir sur cet objet.'); return; }
      commit(place(sel, [r, c]));
      const nextOpen = p.people.findIndex((_, k) => k !== sel && !st.placed[k]);
      if (nextOpen >= 0) setSel(nextOpen);
    } else if (mode === 'cross') {
      if (here >= 0 || !b.occ[r][c]) return;
      const marks = cloneMarks(); marks[r][c].x = !marks[r][c].x; commit({ ...st, marks });
    } else {
      if (here >= 0 || !b.occ[r][c]) return;
      const marks = cloneMarks(); const m = marks[r][c];
      m.pencil = m.pencil.includes(sel) ? m.pencil.filter((x) => x !== sel) : [...m.pencil, sel]; commit({ ...st, marks });
    }
  };

  const check = () => {
    const bad: string[] = [];
    st.placed.forEach((q, i) => { if (q && (q[0] !== p.solution[i][0] || q[1] !== p.solution[i][1])) bad.push(p.people[i].name); });
    let badX = 0; st.marks.forEach((row, r) => row.forEach((m, c) => { if (m.x && p.solution.some((q) => q[0] === r && q[1] === c)) badX++; }));
    setMsg(bad.length || badX ? `Il y a des erreurs : ${bad.length ? `mal placé(s) : ${bad.join(', ')}` : ''}${bad.length && badX ? ' ; ' : ''}${badX ? `${badX} croix sur une case occupée` : ''}.` : allPlaced ? 'Tout est correct : désigne le meurtrier !' : 'Rien de faux pour l\'instant. Continue !');
  };

  const askHint = () => {
    const crosses = st.marks.map((row) => row.map((m) => m.x));
    setHint(nextHint(p, { placed: st.placed, crosses })); setHintLv(0); setWhy(false);
  };
  const applyHint = () => {
    if (!hint) return;
    if (hint.place) { commit(place(hint.place.person, hint.place.cell)); return; }
    if (hint.cross) { const marks = cloneMarks(); hint.cross.forEach(([r, c]) => { marks[r][c].x = true; }); commit({ ...st, marks }); return; }
    if (hint.kind === 'error') {
      const q = hint.highlight[0]; const who = personAt(q[0], q[1]);
      if (who >= 0) { commit({ ...st, placed: st.placed.map((x, k) => (k === who ? null : x)) }); return; }
      const marks = cloneMarks(); marks[q[0]][q[1]].x = false; commit({ ...st, marks });
    }
  };

  const accuseNow = () => {
    if (accuse === null) return;
    const ok = accuse === murderer(p);
    setVerdict(ok ? 'ok' : 'ko');
    if (ok) persist({ ...save, states: { ...save.states, [p.id]: st }, solved: { ...save.solved, [p.id]: true } });
  };

  const reset = () => { commit(initial(p)); setVerdict(save.solved[p.id] ? 'ok' : null); setAccuse(null); };

  const size = Math.floor((Math.min(width, 520) - 24) / p.n);
  const hl = new Set((hint?.highlight ?? []).map(([r, c]) => `${r},${c}`));
  const rowHas = (r: number) => st.placed.some((q) => q && q[0] === r);
  const colHas = (c: number) => st.placed.some((q) => q && q[1] === c);
  const fs = Math.max(10, Math.min(24, size * 0.46));
  const wall = (r: number, c: number, dr: number, dc: number) => {
    const rr = r + dr, cc = c + dc;
    return rr < 0 || cc < 0 || rr >= p.n || cc >= p.n || p.rooms[rr][cc] !== p.rooms[r][c] ? 3 : 0.5;
  };
  const wins = p.windows.flatMap((w, wi) => windowCells(w, p.n).map(([r, c]) => ({ r, c, side: w.side, k: `${wi}-${r}-${c}` })));

  return (
    <ScrollView contentContainerStyle={s.body}>
      {p.id === 'tuto' && (
        <View style={s.tuto}>
          <Text style={s.tutoTxt}>Tutoriel : touche un suspect en bas, puis une case pour le placer. Lis les indices, puis demande de l'aide (💡) : elle t'explique chaque déduction pas à pas.</Text>
        </View>
      )}
      <View style={{ alignSelf: 'center' }}>
        <View style={{ flexDirection: 'row', marginLeft: 0 }}>
          {Array.from({ length: p.n }, (_, c) => <Text key={c} style={[s.coord, { width: size }, colHas(c) && s.coordDone]}>C{c + 1}</Text>)}
        </View>
        {Array.from({ length: p.n }, (_, r) => (
          <View key={r} style={{ flexDirection: 'row' }}>
            {Array.from({ length: p.n }, (_, c) => {
              const who = personAt(r, c);
              const m = st.marks[r][c];
              const auto = save.auto && who < 0 && (rowHas(r) || colHas(c));
              const kind = b.objAt[r][c];
              const vic = who === p.victim;
              return (
                <Pressable key={c} onPress={() => tap(r, c)} accessibilityLabel={`${cellName(r, c)}${who >= 0 ? ' ' + p.people[who].name : ''}`}
                  style={{ width: size, height: size, backgroundColor: ROOM_COLORS[p.rooms[r][c] % ROOM_COLORS.length], alignItems: 'center', justifyContent: 'center',
                    borderTopWidth: wall(r, c, -1, 0), borderBottomWidth: wall(r, c, 1, 0), borderLeftWidth: wall(r, c, 0, -1), borderRightWidth: wall(r, c, 0, 1), borderColor: '#1e293b',
                    ...(hl.has(`${r},${c}`) ? { backgroundColor: '#fde047' } : null) }}>
                  {kind && <Text style={{ fontSize: fs, opacity: KINDS[kind].occupiable ? 0.55 : 1 }}>{KINDS[kind].emoji}</Text>}
                  {who >= 0 && (
                    <View style={[s.token, { width: size * 0.7, height: size * 0.7, borderRadius: size * 0.35, backgroundColor: vic ? '#0f172a' : p.people[who].g === 'F' ? '#db2777' : '#2563eb' }]}>
                      <Text style={{ color: '#fff', fontWeight: '900', fontSize: fs * 0.9 }}>{vic ? '☠' : p.people[who].name[0]}</Text>
                    </View>
                  )}
                  {who < 0 && (m.x || auto) && <Text style={[s.cross, { fontSize: fs * 1.2, opacity: m.x ? 0.9 : 0.25 }]}>✕</Text>}
                  {who < 0 && m.pencil.length > 0 && <Text style={[s.pencil, { fontSize: Math.max(8, size * 0.22) }]}>{m.pencil.map((i) => p.people[i].name[0]).join('')}</Text>}
                </Pressable>
              );
            })}
            <Text style={[s.coord, { width: 28, textAlign: 'left', paddingLeft: 4, lineHeight: size }, rowHas(r) && s.coordDone]}>L{r + 1}</Text>
          </View>
        ))}
        {/* Fenêtres : petites barres bleues sur le bord extérieur */}
        {wins.map((w) => {
          const top = 18 + w.r * size, left = w.c * size, t = 5;
          const st2 = w.side === 'N' ? { top: top - 1, left: left + 4, width: size - 8, height: t } : w.side === 'S' ? { top: top + size - t + 1, left: left + 4, width: size - 8, height: t }
            : w.side === 'W' ? { top: top + 4, left: left - 1, width: t, height: size - 8 } : { top: top + 4, left: left + size - t + 1, width: t, height: size - 8 };
          return <View key={w.k} pointerEvents="none" style={[{ position: 'absolute', backgroundColor: '#38bdf8', borderRadius: 2 }, st2]} />;
        })}
      </View>
      <Text style={s.legend}>{p.roomNames.join(' · ')} — barre bleue = fenêtre</Text>

      <View style={s.bar}>
        {(['place', 'cross', 'pencil'] as Mode[]).map((m) => (
          <Pressable key={m} onPress={() => setMode(m)} style={[s.tool, mode === m && s.toolOn]} accessibilityRole="button">
            <Text style={[s.toolTxt, mode === m && s.toolTxtOn]}>{m === 'place' ? '📍 Placer' : m === 'cross' ? '✕ Croix' : '✎ Crayon'}</Text>
          </Pressable>
        ))}
      </View>
      <View style={s.chips}>
        {p.people.map((q, i) => (
          <Pressable key={i} onPress={() => setSel(i)} style={[s.chip, sel === i && s.chipOn, { borderColor: i === p.victim ? '#94a3b8' : q.g === 'F' ? '#db2777' : '#2563eb' }]} accessibilityRole="button">
            <Text style={s.chipTxt}>{i === p.victim ? '☠ ' : ''}{q.name}{st.placed[i] ? ' ✓' : ''}</Text>
          </Pressable>
        ))}
      </View>
      <View style={s.bar}>
        <Pressable onPress={undo} style={[s.tool, !past.length && s.dim]}><Text style={s.toolTxt}>↶ Annuler</Text></Pressable>
        <Pressable onPress={redo} style={[s.tool, !future.length && s.dim]}><Text style={s.toolTxt}>↷ Rétablir</Text></Pressable>
        <Pressable onPress={() => persist({ ...save, auto: !save.auto })} style={s.tool}><Text style={s.toolTxt}>Croix auto : {save.auto ? 'oui' : 'non'}</Text></Pressable>
      </View>
      <View style={s.bar}>
        <Pressable onPress={check} style={s.tool}><Text style={s.toolTxt}>✔ Vérifier</Text></Pressable>
        <Pressable onPress={askHint} style={[s.tool, s.toolOn]}><Text style={s.toolTxtOn}>💡 Aide</Text></Pressable>
        <Pressable onPress={reset} style={s.tool}><Text style={s.toolTxt}>↺ Recommencer</Text></Pressable>
      </View>
      {!!msg && <Text style={s.msg}>{msg}</Text>}

      {hint && (
        <View style={s.hint}>
          <Text style={s.hintHead}>💡 Aide expliquée</Text>
          <Text style={s.hintTxt}>① {hint.where}</Text>
          {hintLv >= 1 && <Text style={s.hintTxt}>② {hint.deduction}</Text>}
          {hintLv >= 2 && <Text style={s.hintTxt}>③ {hint.action}</Text>}
          {why && hint.why.map((w, i) => <Text key={i} style={s.hintWhy}>• {w}</Text>)}
          <View style={s.bar}>
            {hintLv < 2 && <Pressable onPress={() => setHintLv(hintLv + 1)} style={[s.tool, s.toolOn]}><Text style={s.toolTxtOn}>Continuer</Text></Pressable>}
            {hintLv >= 1 && hint.why.length > 0 && <Pressable onPress={() => setWhy(!why)} style={s.tool}><Text style={s.toolTxt}>Pourquoi ?</Text></Pressable>}
            {hintLv >= 2 && (hint.place || hint.cross || hint.kind === 'error') && <Pressable onPress={applyHint} style={s.tool}><Text style={s.toolTxt}>Appliquer</Text></Pressable>}
          </View>
        </View>
      )}

      <Text style={s.group}>Indices</Text>
      <View style={s.clues}>
        <Text style={s.clue}>☠ {p.people[p.victim].name} est la victime : sa pièce contient exactement 2 personnes, elle et le meurtrier.</Text>
        {p.clues.map((c, i) => <Text key={i} style={s.clue}>• {clueText(p, c)}</Text>)}
        {p.noEmptyRoom && <Text style={s.clue}>• Aucune pièce n'était vide.</Text>}
      </View>

      {allPlaced && verdict !== 'ok' && (
        <View style={s.hint}>
          <Text style={s.hintHead}>Qui est le meurtrier ?</Text>
          <View style={s.chips}>
            {p.people.map((q, i) => i !== p.victim && (
              <Pressable key={i} onPress={() => { setAccuse(i); setVerdict(null); }} style={[s.chip, accuse === i && s.chipOn]}><Text style={s.chipTxt}>{q.name}</Text></Pressable>
            ))}
          </View>
          <Pressable onPress={accuseNow} style={[s.tool, s.toolOn, accuse === null && s.dim]}><Text style={s.toolTxtOn}>Accuser</Text></Pressable>
          {verdict === 'ko' && <Text style={s.msg}>Ce n'est pas le bon : vérifie la pièce de la victime.</Text>}
        </View>
      )}
      {verdict === 'ok' && (
        <View style={s.win}>
          <Text style={s.title}>🎉 Affaire résolue !</Text>
          <Text style={s.sub}>{p.people[murderer(p)].name} était le meurtrier{p.people[murderer(p)].g === 'F' ? 'e' : ''}.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f172a' },
  body: { padding: 12, gap: 12, alignItems: 'center', paddingBottom: 40 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 8 },
  topBtn: { padding: 8, minWidth: 90 },
  topTxt: { color: '#f59e0b', fontWeight: '800', fontSize: 15 },
  topTitle: { color: '#f8fafc', fontWeight: '800', fontSize: 15, flexShrink: 1, textAlign: 'center' },
  title: { color: '#f59e0b', fontSize: 26, fontWeight: '900', textAlign: 'center' },
  sub: { color: '#94a3b8', fontSize: 15, textAlign: 'center' },
  rules: { alignSelf: 'stretch', maxWidth: 520, backgroundColor: '#1e293b', borderRadius: 12, padding: 12, gap: 4 },
  rule: { color: '#cbd5e1', fontSize: 13 },
  group: { color: '#f59e0b', fontWeight: '900', fontSize: 16, alignSelf: 'flex-start' },
  level: { backgroundColor: '#1e293b', borderRadius: 14, padding: 14, gap: 2 },
  levelTitle: { color: '#f8fafc', fontSize: 17, fontWeight: '800' },
  levelSub: { color: '#94a3b8', fontSize: 13 },
  coord: { color: '#64748b', fontSize: 11, fontWeight: '800', textAlign: 'center', height: 18, lineHeight: 18 },
  coordDone: { color: '#22c55e' },
  token: { alignItems: 'center', justifyContent: 'center' },
  cross: { position: 'absolute', color: '#475569', fontWeight: '900' },
  pencil: { position: 'absolute', bottom: 1, left: 2, right: 2, color: '#7c3aed', fontWeight: '800', textAlign: 'center' },
  legend: { color: '#94a3b8', fontSize: 12, textAlign: 'center' },
  bar: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  tool: { borderWidth: 1, borderColor: '#475569', borderRadius: 10, paddingVertical: 9, paddingHorizontal: 12, backgroundColor: '#1e293b' },
  toolOn: { backgroundColor: '#f59e0b', borderColor: '#f59e0b' },
  toolTxt: { color: '#e2e8f0', fontWeight: '700', fontSize: 14 },
  toolTxtOn: { color: '#111827', fontWeight: '800', fontSize: 14 },
  dim: { opacity: 0.4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  chip: { borderWidth: 2, borderRadius: 20, paddingVertical: 7, paddingHorizontal: 12, backgroundColor: '#1e293b' },
  chipOn: { backgroundColor: '#334155', borderColor: '#f59e0b' },
  chipTxt: { color: '#f8fafc', fontWeight: '800', fontSize: 14 },
  msg: { color: '#fbbf24', textAlign: 'center', fontSize: 14 },
  hint: { alignSelf: 'stretch', maxWidth: 520, backgroundColor: '#1e293b', borderRadius: 12, padding: 12, gap: 8, borderWidth: 1, borderColor: '#f59e0b' },
  hintHead: { color: '#f59e0b', fontWeight: '900', fontSize: 16 },
  hintTxt: { color: '#f8fafc', fontSize: 15 },
  hintWhy: { color: '#94a3b8', fontSize: 13 },
  clues: { alignSelf: 'stretch', maxWidth: 520, gap: 6 },
  clue: { color: '#e2e8f0', fontSize: 15 },
  tuto: { alignSelf: 'stretch', maxWidth: 520, backgroundColor: '#1e3a8a', borderRadius: 12, padding: 12 },
  tutoTxt: { color: '#dbeafe', fontSize: 14 },
  win: { alignItems: 'center', gap: 6 },
});
