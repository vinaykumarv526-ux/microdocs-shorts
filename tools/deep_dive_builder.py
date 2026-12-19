# -*- coding: utf-8 -*-
"""Parametric 3D scene & shots builder for Deep Dive 3D Shorts (9:16) and Long-Form (16:9)."""
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

VALID_CUES = {
    "inhale", "heartbeat", "whoosh", "slide", "pop", "plop", "gulp", "boing",
    "bubbles", "sizzle", "sparkle", "thud", "slam", "tock", "zip", "alarm",
}

ENV_CONFIGS = {
    "mars":      {"bg": "#2B110B", "fog": "#5B1E12", "key": "#FF9A66", "rim": "#FF4D2E", "floor": "#7C2D12", "part": "#FCA5A5", "shape": "dust"},
    "jupiter":   {"bg": "#281408", "fog": "#692F14", "key": "#FDBA74", "rim": "#F97316", "floor": "#9A3412", "part": "#FDE68A", "shape": "storm"},
    "sun":       {"bg": "#2A0B02", "fog": "#7C1D04", "key": "#FDE047", "rim": "#FF5500", "floor": "#B91C1C", "part": "#FEF08A", "shape": "sparks"},
    "freezer":   {"bg": "#081C30", "fog": "#0F3456", "key": "#BAE6FD", "rim": "#38BDF8", "floor": "#1E3A5F", "part": "#E0F2FE", "shape": "snow"},
    "ocean":     {"bg": "#031526", "fog": "#062C49", "key": "#38BDF8", "rim": "#0EA5E9", "floor": "#082F49", "part": "#7DD3FC", "shape": "bubbles"},
    "sub":       {"bg": "#020E1B", "fog": "#042138", "key": "#22D3EE", "rim": "#0284C7", "floor": "#0F172A", "part": "#67E8F9", "shape": "bubbles"},
    "lightning": {"bg": "#0F172A", "fog": "#1E293B", "key": "#FEF08A", "rim": "#38BDF8", "floor": "#1E293B", "part": "#FACC15", "shape": "sparks"},
    "tornado":   {"bg": "#151922", "fog": "#2D3648", "key": "#CBD5E1", "rim": "#64748B", "floor": "#334155", "part": "#94A3B8", "shape": "vortex"},
    "nuclear":   {"bg": "#1C1108", "fog": "#4A220D", "key": "#FEF08A", "rim": "#EF4444", "floor": "#292524", "part": "#FDBA74", "shape": "sparks"},
    "fire":      {"bg": "#250904", "fog": "#5E1508", "key": "#FB923C", "rim": "#EF4444", "floor": "#450A0A", "part": "#FDBA74", "shape": "sparks"},
    "acid":      {"bg": "#161B07", "fog": "#2E3B0F", "key": "#D9F99D", "rim": "#84CC16", "floor": "#365314", "part": "#BEF264", "shape": "bubbles"},
    "neutron":   {"bg": "#07091D", "fog": "#141848", "key": "#C4B5FD", "rim": "#6366F1", "floor": "#1E1B4B", "part": "#A5B4FC", "shape": "vortex"},
    "space":     {"bg": "#030712", "fog": "#0B1120", "key": "#E2E8F0", "rim": "#60A5FA", "floor": "#0F172A", "part": "#FFFFFF", "shape": "stars"},
    "lab":       {"bg": "#0D1626", "fog": "#16243D", "key": "#E2E8F0", "rim": "#38BDF8", "floor": "#1E293B", "part": "#7DD3FC", "shape": "dust"},
}

GEN_AUDIO_TEMPLATE = '''import asyncio, json, re
from pathlib import Path
import edge_tts
import numpy as np
import soundfile as sf
import soxr

VOICE = "en-US-ChristopherNeural"
RATE = "{rate}"
PITCH = "+1Hz"

BASE_DIR = Path(__file__).resolve().parent
SCRIPT_FILE = BASE_DIR / "script.json"
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

with open(SCRIPT_FILE, "r", encoding="utf-8") as f:
    script = json.load(f)

lines_def = script["lines"]
lead = script.get("lead", 0.25)
gap = script.get("gap", 0.16)
outro = script.get("outro", 0.70)


async def generate():
    temp_wavs = []
    lines_out = []
    words_out = []
    cur_t = lead

    print("Generating speech lines with edge-tts...")
    for idx, item in enumerate(lines_def):
        text = item["text"]
        mp3_path = DATA_DIR / f"line_{{idx}}.mp3"
        wav_path = DATA_DIR / f"line_{{idx}}.wav"

        comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
        await comm.save(str(mp3_path))

        data, sr = sf.read(str(mp3_path))
        if len(data.shape) > 1:
            data = data.mean(axis=1)

        thr = 0.008
        active = np.where(np.abs(data) > thr)[0]
        if len(active):
            a = max(0, active[0] - int(0.015 * sr))
            b = min(len(data), active[-1] + int(0.03 * sr))
            data = data[a:b]

        data_24k = soxr.resample(data, sr, 24000)
        dur = len(data_24k) / 24000.0

        sf.write(str(wav_path), data_24k, 24000, subtype="PCM_16")
        temp_wavs.append((data_24k, cur_t, cur_t + dur))

        lines_out.append({{
            "i": idx,
            "text": text,
            "start": round(cur_t, 3),
            "end": round(cur_t + dur, 3),
        }})

        words = re.findall(r"\\b[\\w']+\\b", text)
        w_dur = dur / max(1, len(words))
        for w_idx, w in enumerate(words):
            words_out.append({{
                "w": w,
                "line": idx,
                "s": round(cur_t + w_idx * w_dur, 3),
                "e": round(cur_t + (w_idx + 1) * w_dur - 0.02, 3),
            }})

        line_gap = item.get("gap", gap)
        cur_t += dur + line_gap

    last_gap = lines_def[-1].get("gap", gap) if lines_def else gap
    total_dur = cur_t - last_gap + outro
    total_samples = int(total_dur * 24000) + 1
    full_audio = np.zeros(total_samples, dtype=np.float32)

    for data, st, _en in temp_wavs:
        s_idx = int(st * 24000)
        e_idx = min(total_samples, s_idx + len(data))
        if e_idx > s_idx:
            full_audio[s_idx:e_idx] = data[: e_idx - s_idx]

    sf.write(str(DATA_DIR / "narration.wav"), full_audio, 24000, subtype="PCM_16")

    with open(DATA_DIR / "lines.json", "w", encoding="utf-8") as f:
        json.dump({{
            "duration": round(total_dur, 3),
            "voice": VOICE,
            "speed": 1.0,
            "lines": lines_out,
        }}, f, indent=1)

    with open(DATA_DIR / "words.json", "w", encoding="utf-8") as f:
        json.dump(words_out, f, indent=1)

    print(f"Generated {{len(lines_out)}} lines, duration: {{total_dur:.2f}}s")


asyncio.run(generate())
'''


def _short_label(caps_str: str) -> str:
    txt = caps_str.replace("*", "").replace("|", " · ").strip()
    return txt[:34].upper()


def generate_parametric_shots_js(topic: dict) -> str:
    is_long = topic.get("format") == "long" or topic.get("style") == "deep-dive-long"
    preset = ENV_CONFIGS.get(topic.get("env_preset", "lab"), ENV_CONFIGS["lab"])
    theme_col = topic.get("theme_color", "#4FD1E8")
    pill_col = topic.get("pill_color", "#FFD43B")
    shirt_col = topic.get("shirt_color", "#2563EB")
    organ = topic.get("organ_focus", "heart")
    fx = topic.get("fx_cue", "thud")
    if fx not in VALID_CUES:
        fx = "thud"
    hud = topic.get("hud_labels", [topic.get("pill", "EXTREME STRESS"), "ORGAN STRESS", "BLOODFLOW DROP", "CRITICAL LIMIT"])
    while len(hud) < 4:
        hud.append(topic.get("pill", "CRITICAL"))

    lines = topic["script"]["lines"]
    n_lines = len(lines)

    top_y = 115 if is_long else 280
    mid_y = 755 if is_long else 1170
    warn_y = 470 if is_long else 690
    pill_sz_big = 46 if is_long else 62
    pill_sz_sub = 38 if is_long else 52
    fov = 34 if is_long else 30

    header = f"""// PARAMETRIC DEEP DIVE 3D SHOTS ({'16:9 WIDESCREEN' if is_long else '9:16 SHORTS'}): {topic['id']}
import * as THREE from 'three';
import {{ ctx, W, H, clamp, lerp, seg, eo, eio, eob }} from './core/lib.js';
import {{ L, Le, T }} from './core/timing.js';
import {{ camera, lightRig }} from './core/engine.js';
import {{ Human }} from './core/human.js';
import * as SETS from './core/sets.js';
import {{ label, pill, warning, blackout }} from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) {{ const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }}

function buildCustomWorld(E) {{
  const scene = new THREE.Scene();
  scene.environment = E.envMap;
  scene.background = new THREE.Color('{preset["bg"]}');
  scene.fog = new THREE.FogExp2('{preset["fog"]}', 0.085);
  lightRig(scene, {{
    key: '{preset["key"]}', keyI: 3.4, keyPos: [2.6, 4.2, 3.2],
    rimCol: '{preset["rim"]}', rimI: 2.5,
    sky: '{preset["key"]}', ground: '{preset["bg"]}', hemiI: 0.85, shadowBox: 4
  }});

  const floorMat = new THREE.MeshStandardMaterial({{ color: '{preset["floor"]}', roughness: 0.88, metalness: 0.1 }});
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 36), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Landmark backdrop sphere + atmospheric ring
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 28, 20),
    new THREE.MeshStandardMaterial({{ color: '{preset["rim"]}', emissive: '{preset["rim"]}', emissiveIntensity: 0.42, roughness: 0.5 }})
  );
  orb.position.set(1.9, 3.1, -6.2);
  scene.add(orb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.8, 0.14, 14, 48),
    new THREE.MeshStandardMaterial({{ color: '{preset["part"]}', emissive: '{preset["rim"]}', emissiveIntensity: 0.3, roughness: 0.35 }})
  );
  ring.position.set(1.9, 3.1, -6.2);
  ring.rotation.set(1.15, 0.35, 0);
  scene.add(ring);

  // Animated particle swarm
  const parts = [];
  const pMat = new THREE.MeshBasicMaterial({{ color: '{preset["part"]}' }});
  const pGeo = new THREE.SphereGeometry(0.032, 8, 8);
  for (let i = 0; i < 48; i++) {{
    const m = new THREE.Mesh(pGeo, pMat);
    const ang = i * 2.39996;
    const rad = 0.7 + (i % 7) * 0.42;
    m.userData = {{ ang, rad, y0: 0.25 + (i % 9) * 0.32, spd: 0.6 + (i % 5) * 0.25 }};
    m.position.set(Math.cos(ang) * rad, m.userData.y0, Math.sin(ang) * rad - 0.6);
    scene.add(m);
    parts.push(m);
  }}

  const update = (t, intensity = 1) => {{
    ring.rotation.z = t * 0.22;
    orb.position.y = 3.1 + Math.sin(t * 0.9) * 0.12;
    parts.forEach((m, idx) => {{
      const u = m.userData;
      const a = u.ang + t * u.spd * (0.4 + intensity * 0.8);
      m.position.x = Math.cos(a) * u.rad;
      m.position.z = Math.sin(a) * u.rad - 0.6;
      const shape = '{preset["shape"]}';
      if (shape === 'snow') {{
        m.position.y = 3.2 - ((t * u.spd + idx * 0.21) % 3.1);
      }} else if (shape === 'bubbles' || shape === 'sparks') {{
        m.position.y = 0.15 + ((t * u.spd * 1.1 + idx * 0.19) % 2.9);
      }} else {{
        m.position.y = u.y0 + Math.sin(t * 2.2 + idx) * 0.18;
      }}
    }});
  }};
  return {{ scene, update, orb, ring }};
}}

export function buildShots(E) {{
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera({fov});

  const WLOOK = {{ aperture: 0.0022, maxblur: 0.009, bloom: 0.22 }};
  const XLOOK = {{ aperture: 0.0014, bloom: 0.72, bloomThreshold: 0.3, vignette: 0.55 }};
  const VLOOK = {{ aperture: 0.002, bloom: 0.55, bloomThreshold: 0.35, vignette: 0.45 }};

  const ENV = buildCustomWorld(E);
  const hero = new Human({{ skin: '#E5AA88', shirt: '{shirt_col}', pants: '#171C28', hair: '#1B140E' }});
  hero.group.position.set(0, 0, -0.5);
  ENV.scene.add(hero.group);

  const X = SETS.xrayStage(E);
  const xh = new Human({{ skin: '#E5AA88' }});
  const xmat = SETS.xrayMaterial('{theme_col}', 1.05);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  // Translucent pulsing brain orb inside skull for neural shots
  const brainMat = new THREE.MeshBasicMaterial({{ color: '#FF5D8F', transparent: true, opacity: 0.78 }});
  const brainOrb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 16), brainMat);
  brainOrb.position.set(0, 0.145, -0.005);
  xh.head.add(brainOrb);
  X.scene.add(xh.group);

  const V = SETS.vessel(E);

  const CYAN = new THREE.Color('{theme_col}');
  const AMBER = new THREE.Color('#FFB020');
  const RED = new THREE.Color('#FF2836');

  const reset = () => {{
    hero.group.position.set(0, 0, -0.5);
    hero.group.rotation.set(0, 0, 0);
    hero.pose({{}});
    xh.group.position.set(0, 0, 0);
    xh.pose({{}});
    I.heart.scale.setScalar(1);
    I.lungs.forEach((l) => l.scale.setScalar(1));
    I.stomach.scale.setScalar(1);
    brainOrb.scale.setScalar(1);
    xmat.uniforms.uCol.value.copy(CYAN);
  }};
  const FACE = V3(0, 1.66, -0.5);
  const CHEST = V3(0, 1.32, -0.5);
  const XFACE = V3(0, 1.64, 0);
  const XCHEST = V3(0, 1.32, 0);
"""

    shots_blocks = []

    if not is_long:
        # 11 fast dynamic cuts (~2.0-2.8s each) across 8 spoken lines
        cut_specs = [
            ("S01", "cut(0)", "hook opening 3D environment", "env_hook"),
            ("S02", "mid(0)", "mid-action shock zoom", "env_shock"),
            ("S03", "cut(1)", "x-ray organ activation", "xray_organ"),
            ("S04", "cut(2)", "macro blood vessel interior", "vessel"),
            ("S05", "mid(2)", "deep tissue distress", "xray_brain"),
            ("S06", "cut(3)", "extreme physics impact", "env_impact"),
            ("S07", "cut(4)", "organ collapse x-ray red", "xray_red"),
            ("S08", "cut(5)", "critical physiological strain", "env_strain"),
            ("S09", "mid(5)", "red alert alarm vessel", "vessel_crit"),
            ("S10", "cut(6)", "system limit blackout warning", "xray_alarm"),
            ("S11", "cut(7)", "climax wide pullout & verdict", "env_outro"),
        ]
    else:
        # Long-form 16:9: 1 cut per spoken line (18-22 dynamic cuts)
        modes = ["env_hook", "env_shock", "xray_organ", "vessel", "env_impact", "xray_red", "xray_brain", "env_strain", "vessel_crit", "xray_alarm"]
        cut_specs = []
        for idx in range(n_lines):
            sid = f"S{idx + 1:02d}"
            at_expr = f"cut({idx})"
            if idx == n_lines - 1:
                m = "env_outro"
            elif idx == 0:
                m = "env_hook"
            else:
                m = modes[idx % len(modes)]
            cut_specs.append((sid, at_expr, f"line {idx + 1} 3D visual", m))

    for k, (sid, at_expr, note, mode) in enumerate(cut_specs):
        # Match nearest line caption snippet for subtle HUD badge
        line_idx = min(n_lines - 1, (k * n_lines) // max(1, len(cut_specs)))
        badge = _short_label(lines[line_idx]["caps"]).replace("'", "")
        h0 = hud[0].replace("'", "")
        h1 = hud[1].replace("'", "")
        h2 = hud[2].replace("'", "")
        h3 = hud[3].replace("'", "")

        if mode == "env_hook":
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        ENV.update(t, 1.3);
        const k = eio(lt / d);
        hero.pose({{ head: [-5, Math.sin(lt * 2.5) * 6, 0], shL: [28, 0, 14], shR: [28, 0, -14], elL: 45, elR: 45, lid: -0.25 }});
        cam.position.copy(lerpV(V3(0.45, 1.76, 0.9), V3(0.16, 1.68, 0.25), k));
        cam.lookAt(FACE);
        E.render(ENV.scene, cam, {{ ...WLOOK, focus: cam.position.distanceTo(FACE), t }});
        blit();
        pill('{h0}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.05, 0.35)), '{pill_col}', 'rgba(10,12,18,0.88)', {pill_sz_big});
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.2, '{fx}', {{ gain: 0.7 }});
  }}"""
        elif mode == "env_shock":
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        ENV.update(t, 1.7);
        const jolt = Math.sin(lt * 26) * 0.012;
        hero.group.position.x = jolt;
        hero.pose({{ head: [8, -8, -4], spine: [10, 0, 0], shL: [52, 12, 10], shR: [52, -12, 10], elL: 85, elR: 85, lid: 0.15 }});
        cam.position.copy(lerpV(V3(-0.35, 1.65, 0.45), V3(0.28, 1.52, 0.85), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, {{ ...WLOOK, focus: cam.position.distanceTo(CHEST), t }});
        blit();
        pill('{badge}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.0, 0.3)), '#FFFFFF', 'rgba(180,25,25,0.88)', {pill_sz_sub});
      }}
    }});
    cue(st, 'slam'); cue(st + 0.15, 'pop', {{ gain: 0.65 }});
  }}"""
        elif mode == "xray_organ":
            organ_expr = {
                "heart": "I.heart.scale.setScalar(1 + 0.34 * Math.pow(Math.sin(lt * 11), 2))",
                "lungs": "I.lungs.forEach((l) => l.scale.set(1 + 0.22 * Math.sin(lt * 7), 1 - 0.15 * Math.sin(lt * 7), 1 + 0.22 * Math.sin(lt * 7)))",
                "stomach": "I.stomach.scale.setScalar(1 + 0.28 * Math.sin(lt * 6))",
                "brain": "brainOrb.scale.setScalar(1 + 0.28 * Math.sin(lt * 10))",
                "vessel": "I.heart.scale.setScalar(1 + 0.3 * Math.sin(lt * 12))",
            }.get(organ, "I.heart.scale.setScalar(1 + 0.25 * Math.sin(lt * 10))")
            target_pt = "XFACE" if organ == "brain" else "XCHEST"
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        xmat.uniforms.uCol.value.lerpColors(CYAN, AMBER, eio(lt / d));
        {organ_expr};
        xh.pose({{ head: [5, -6, 0], spine: [6, 0, 0], shL: [18, 0, 8], shR: [18, 0, -8] }});
        cam.position.copy(lerpV(V3(0.45, 1.55, 1.35), V3(0.18, 1.44, 0.78), eio(lt / d)));
        cam.lookAt({target_pt});
        E.render(X.scene, cam, {{ ...XLOOK, focus: cam.position.distanceTo({target_pt}), t }});
        blit();
        const [sx, sy] = screen({target_pt}, cam);
        label('{h1}', {1280 if is_long else 720}, {340 if is_long else 540}, sx, sy, eob(seg(lt, 0.12, 0.45)));
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.25, '{fx}', {{ gain: 0.75 }});
  }}"""
        elif mode == "xray_brain":
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        xmat.uniforms.uCol.value.lerpColors(AMBER, RED, eio(lt / d));
        brainOrb.scale.setScalar(1 + 0.35 * Math.abs(Math.sin(lt * 9)));
        xh.pose({{ head: [10 + Math.sin(lt * 8) * 3, 5, -4], lid: 0.45 }});
        cam.position.copy(lerpV(V3(-0.36, 1.72, 0.75), V3(0.12, 1.66, 0.48), eio(lt / d)));
        cam.lookAt(XFACE);
        E.render(X.scene, cam, {{ ...XLOOK, focus: cam.position.distanceTo(XFACE), t }});
        blit();
        const [bx, by] = screen(V3(0, 1.74, 0.04), cam);
        label('{h1}', {620 if is_long else 350}, {260 if is_long else 460}, bx, by, eob(seg(lt, 0.1, 0.4)));
        pill('{badge}', {960 if is_long else 540}, {mid_y}, eob(seg(lt, 0.25, 0.55)), '#FFD43B', 'rgba(18,12,18,0.88)', {pill_sz_sub});
      }}
    }});
    cue(st, 'pop', {{ gain: 0.7 }}); cue(st + 0.2, 'heartbeat', {{ gain: 0.85 }});
  }}"""
        elif mode in ("vessel", "vessel_crit"):
            co2_val = "0.85" if mode == "vessel_crit" else "0.45"
            dark_val = "0.4" if mode == "vessel_crit" else "0.1"
            pill_txt = h3 if mode == "vessel_crit" else h2
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        V.update(t, lt * 1.9, {co2_val}, {dark_val});
        cam.position.copy(lerpV(V3(0.08, 0.04, 1.6), V3(-0.06, -0.02, -0.2), eio(lt / d)));
        cam.lookAt(0, 0, -2.5);
        E.render(V.scene, cam, {{ ...VLOOK, focus: 1.8, t }});
        blit();
        pill('{pill_txt}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.05, 0.35)), '#FF6B6B', 'rgba(28,8,10,0.9)', {pill_sz_big});
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.18, 'bubbles', {{ dur: 1.2, gain: 0.65 }});
  }}"""
        elif mode in ("env_impact", "env_strain"):
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        ENV.update(t, 2.2);
        const k = eo(lt / d);
        hero.group.position.set(Math.sin(lt * 32) * 0.015, -lerp(0, 0.14, k), -0.5);
        hero.pose({{ spine: [lerp(6, 26, k), 0, 0], head: [lerp(4, 18, k), -6, 0], shL: [65, 18, 22], shR: [65, -18, 22], hipL: [25, 0, 4], hipR: [25, 0, 4], knL: 42, knR: 42, lid: 0.5 }});
        cam.position.copy(lerpV(V3(0.85, 1.75, 1.65), V3(0.32, 1.28, 0.92), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, {{ ...WLOOK, focus: cam.position.distanceTo(CHEST), t }});
        blit();
        pill('{badge}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.05, 0.35)), '{pill_col}', 'rgba(10,12,18,0.88)', {pill_sz_sub});
      }}
    }});
    cue(st, 'thud', {{ gain: 0.9 }}); cue(st + 0.25, '{fx}', {{ gain: 0.7 }});
  }}"""
        elif mode in ("xray_red", "xray_alarm"):
            is_alarm = (mode == "xray_alarm")
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        const pulse = 0.65 + 0.35 * Math.sin(lt * 11);
        xmat.uniforms.uCol.value.copy(RED).multiplyScalar(pulse);
        I.heart.scale.setScalar(1 + 0.38 * Math.pow(Math.sin(lt * 14), 2));
        xh.pose({{ head: [16, 0, 0], spine: [18, 0, 0], shL: [24, 0, 14], shR: [24, 0, -14], lid: 0.82 }});
        cam.position.copy(lerpV(V3(0.62, 1.38, 1.9), V3(0.24, 1.28, 1.05), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, {{ ...XLOOK, focus: cam.position.distanceTo(XCHEST), vignette: 0.72, t }});
        blit();
        {'blackout(0.25 + 0.2 * Math.sin(lt * 7));' if is_alarm else ''}
        {'warning(' + str(960 if is_long else 540) + ', ' + str(warn_y) + ', eob(seg(lt, 0.15, 0.45)));' if is_alarm else ''}
        pill('{h3}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(185,20,25,0.94)', {pill_sz_big});
      }}
    }});
    cue(st, '{'alarm' if is_alarm else 'slam'}', {{ gain: 0.85 }});
  }}"""
        else:  # env_outro
            block = f"""
  {{
    const st = {at_expr};
    add({{
      id: '{sid}', at: st, note: '{note}',
      draw(lt, d, t, blit) {{
        reset();
        ENV.update(t, 1.1);
        const k = eo(seg(lt, 0, 0.85));
        hero.pose({{ head: [lerp(12, -2, k), 0, 0], spine: [lerp(10, 0, k), 0, 0], lid: lerp(0.7, -0.1, k), look: [0, 0] }});
        cam.position.copy(lerpV(V3(0.25, 1.55, 0.95), V3(0.0, 1.62, 2.35), eio(lt / d)));
        cam.lookAt(0, 1.25, -0.5);
        E.render(ENV.scene, cam, {{ ...WLOOK, focus: cam.position.distanceTo(V3(0, 1.25, -0.5)), t }});
        blit();
        pill('{h0}', {960 if is_long else 540}, {top_y}, eob(seg(lt, 0.1, 0.45)), '{pill_col}', 'rgba(10,12,18,0.88)', {pill_sz_big});
        pill('{badge}', {960 if is_long else 540}, {mid_y}, eob(seg(lt, 0.35, 0.7)), '#FFFFFF', 'rgba(15,23,42,0.85)', {pill_sz_sub});
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.25, 'sparkle', {{ gain: 0.55 }});
  }}"""

        shots_blocks.append(block)

    footer = """
  return { shots: S, cues: CUES };
}
"""
    return header + "\n".join(shots_blocks) + footer


def scaffold_deep_dive_project(topic: dict, force: bool = False) -> Path:
    """Create a complete Deep Dive 3D (9:16 or 16:9) project folder under videos/<id>."""
    tid = topic["id"]
    is_long = topic.get("format") == "long" or topic.get("style") == "deep-dive-long"
    tpl = ROOT / ("template_deep_dive_long" if is_long else "template_deep_dive")
    vdir = ROOT / "videos" / tid

    if (vdir / "src/shots.js").exists() and not force:
        return vdir

    if vdir.exists() and force:
        shutil.rmtree(vdir)
    vdir.mkdir(parents=True, exist_ok=True)

    for item in ["index.html", "sheet.html", "src", "vendor", "fonts", "tools"]:
        src = tpl / item
        dst = vdir / item
        if src.is_dir():
            shutil.copytree(src, dst, dirs_exist_ok=True)
        elif src.is_file():
            shutil.copy2(src, dst)

    with open(vdir / "script.json", "w", encoding="utf-8") as f:
        json.dump(topic["script"], f, indent=2)

    with open(vdir / "src/shots.js", "w", encoding="utf-8") as f:
        f.write(generate_parametric_shots_js(topic))

    rate = "+10%" if is_long else "+15%"
    with open(vdir / "generate_audio.py", "w", encoding="utf-8") as f:
        f.write(GEN_AUDIO_TEMPLATE.format(rate=rate))

    return vdir
