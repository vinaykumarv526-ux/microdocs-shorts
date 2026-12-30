"""Multi-style video project generator for autonomous YouTube Shorts production.
Supports rotating across all 6 flagship styles:
- deep-dive (3D Zack D. Films style)
- inside-out (2D flat cutaway explainer)
- night-file (3D dark mystery dossier)
- stick-story (2D survival step cards)
- paper-atlas (2D historical cut-paper map)
- tall-tale (3D diorama town with 2D cartoon people)
"""
import os, sys, json, shutil, subprocess
from pathlib import Path

tools_dir = Path(__file__).parent.resolve()
if str(tools_dir) not in sys.path:
    sys.path.insert(0, str(tools_dir))

# --- 1. DEEP DIVE 3D SHOTS GENERATOR ---
def generate_shots_deep_dive(topic):
    pill_text = topic.get("pill", "MEDICAL ALERT")
    pill_color = topic.get("pill_color", "#FF3B30")
    theme_color = topic.get("theme_color", "#4FD1E8")
    shirt_color = topic.get("shirt_color", "#2563EB")
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    code = f"""// AUTO-GENERATED 3D DEEP DIVE SHOTS: {topic['title']}
import * as THREE from 'three';
import {{ ctx, W, H, clamp, lerp, seg, eo, eio, eob }} from './core/lib.js';
import {{ L, Wd, T }} from './core/timing.js';
import {{ camera }} from './core/engine.js';
import {{ Human }} from './core/human.js';
import * as SETS from './core/sets.js';
import {{ label, pill, warning, blackout }} from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) {{ const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }}

export function buildShots(E) {{
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(30);

  const KLOOK = {{ aperture: 0.0012, maxblur: 0.004, bloom: 0.14 }};
  const XLOOK = {{ aperture: 0.0015, bloom: 0.55, bloomThreshold: 0.35, vignette: 0.45 }};
  const VLOOK = {{ aperture: 0.002, maxblur: 0.008, bloom: 0.45, bloomThreshold: 0.3, vignette: 0.5 }};

  const K = SETS.kitchen(E);
  const hero = new Human({{ skin: '#E5AA88', shirt: '{shirt_color}', pants: '#1C1917', hair: '#1C1917' }});
  hero.group.position.set(0.1, 0, -0.6);
  K.scene.add(hero.group);

  const X = SETS.xrayStage(E);
  const xh = new Human({{ skin: '#E5AA88' }});
  const xmat = SETS.xrayMaterial('{theme_color}');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  const V = SETS.vessel(E);

  const CYAN = new THREE.Color('{theme_color}');
  const RED = new THREE.Color('#FF2836');
  const AMBER = new THREE.Color('#FFB020');

  const reset = () => {{
    hero.pose({{}});
    xh.pose({{}});
    I.heart.scale.setScalar(1);
    xmat.uniforms.uCol.value.copy(CYAN);
  }};
  const CHEST = V3(0.1, 1.38, -0.6);
  const XCENTER = V3(0.05, 1.32, 0.0);
"""
    for i, line in enumerate(lines):
        is_first = (i == 0)
        is_last = (i == num_lines - 1)
        stage_idx = i % 3

        if is_first:
            shot = f"""
  // {i+1} · HOOK (CINEMATIC X-RAY REVEAL — NO BLOWN-OUT FACE CLOSE-UP)
  {{
    const st = cut({i});
    add({{
      id: 'S01', at: st, note: 'cinematic xray hook',
      draw(lt, d, t, blit) {{
        reset();
        const k = eio(lt / d);
        const pulse = 1 + 0.14 * Math.abs(Math.sin(t * 6.5));
        I.heart.scale.setScalar(pulse);
        xmat.uniforms.uCol.value.copy(CYAN).lerp(AMBER, k * 0.6);
        xh.pose({{ head: [3, -6 + k * 10, 0], shL: [18, 0, 12], shR: [18, 0, -12] }});
        cam.position.copy(lerpV(V3(-0.45, 1.48, 1.75), V3(0.28, 1.38, 1.18), k));
        cam.lookAt(XCENTER);
        E.render(X.scene, cam, {{ ...XLOOK, focus: cam.position.distanceTo(XCENTER) }});
        blit();
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.35, 'slam', {{ gain: 0.7 }});
  }}
"""
        elif is_last:
            shot = f"""
  // {i+1} · RESOLUTION & OUTRO (MEDIUM-WIDE BALANCED HERO SHOT)
  {{
    const st = cut({i});
    add({{
      id: 'S{i+1:02d}', at: st, note: 'wide outro resolution',
      draw(lt, d, t, blit) {{
        reset();
        const k = eio(lt / d);
        hero.pose({{ head: [-2 + Math.sin(lt * 2.2) * 3, 6 - k * 10, 0], shL: [16, 0, 12], shR: [16, 0, -12], lid: 0.05 }});
        cam.position.copy(lerpV(V3(0.45, 1.46, 1.42), V3(-0.18, 1.42, 1.12), k));
        cam.lookAt(CHEST);
        E.render(K.scene, cam, {{ ...KLOOK, focus: cam.position.distanceTo(CHEST) }});
        blit();
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.4, 'pop', {{ gain: 0.6 }});
  }}
"""
        elif stage_idx == 1:
            shot = f"""
  // {i+1} · MACRO BLOODSTREAM VESSEL DIVE
  {{
    const st = cut({i});
    add({{
      id: 'S{i+1:02d}', at: st, note: 'macro vessel tunnel dive',
      draw(lt, d, t, blit) {{
        const k = eio(lt / d);
        const cz = -k * 6.5;
        V.update(t, cz, clamp(k * 0.75, 0, 1), clamp(k * 0.55, 0, 1));
        cam.position.set(Math.sin(t * 1.4) * 0.22, Math.cos(t * 1.1) * 0.16, cz);
        cam.lookAt(0, 0, cz - 4.0);
        E.render(V.scene, cam, {{ ...VLOOK, focus: 3.5 }});
        blit();
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', {{ gain: 0.65 }});
  }}
"""
        elif stage_idx == 2:
            shot = f"""
  // {i+1} · CRITICAL X-RAY ESCALATION
  {{
    const st = cut({i});
    add({{
      id: 'S{i+1:02d}', at: st, note: 'critical xray escalation',
      draw(lt, d, t, blit) {{
        reset();
        const k = eio(lt / d);
        const pulse = 1 + 0.22 * Math.abs(Math.sin(t * 9.0));
        I.heart.scale.setScalar(pulse);
        xmat.uniforms.uCol.value.copy(AMBER).lerp(RED, k);
        xh.pose({{ head: [-4, 8 - k * 14, 2], shL: [26, 0, 16], shR: [26, 0, -16] }});
        cam.position.copy(lerpV(V3(0.55, 1.44, 1.45), V3(-0.22, 1.36, 0.96), k));
        cam.lookAt(XCENTER);
        E.render(X.scene, cam, {{ ...XLOOK, focus: cam.position.distanceTo(XCENTER) }});
        blit();
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.35, 'slam', {{ gain: 0.7 }});
  }}
"""
        else:
            shot = f"""
  // {i+1} · MEDIUM EXTERNAL REACTION (NO FACE BLOWOUT)
  {{
    const st = cut({i});
    add({{
      id: 'S{i+1:02d}', at: st, note: 'medium external reaction',
      draw(lt, d, t, blit) {{
        reset();
        const k = eio(lt / d);
        hero.pose({{ head: [-4, 8 * Math.sin(k * Math.PI), 0], shL: [28, 0, 16], shR: [22, 0, -12], lid: -0.08 }});
        cam.position.copy(lerpV(V3(-0.42, 1.50, 1.52), V3(0.32, 1.46, 1.18), k));
        cam.lookAt(CHEST);
        E.render(K.scene, cam, {{ ...KLOOK, focus: cam.position.distanceTo(CHEST) }});
        blit();
      }}
    }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', {{ gain: 0.55 }});
  }}
"""
        code += shot

    code += """
  return { shots: S, cues: CUES };
}
"""
    return code


# Registry of topics that have custom topic-specific vector kits
CUSTOM_KIT_MAP = {
    "traffic-lights-colors": ("trafficKit.js", "TLK"),
    "why-popcorn-pops": ("popcornKit.js", "PK"),
    "manhole-round": ("manholeKit.js", "MK"),
    "american-wood-frame-homes": ("woodHouseKit.js", "WHK"),
    "why-deja-vu": ("dejavuKit.js", "DJK"),
    "airplane-window-hole": ("windowKit.js", "WK"),
    "how-trains-run": ("trainKit.js", "TK"),
    "cats-eyes-shine": ("catEyeKit.js", "CEK"),
    "voice-in-recording": ("voiceKit.js", "VK"),
    "rumble-strips": ("rumbleKit.js", "RK"),
    "why-brain-freeze": ("freezeKit.js", "FK"),
    "body-stored-energy": ("fatBurnKit.js", "FBK"),
    "phone-stop-updates": ("phoneUpdateKit.js", "PUK"),
    "black-hole-fall": ("blackHoleKit.js", "BHK"),
    "us-power-grid-failure": ("powerGridKit.js", "PGK"),
    "bridge-closes-rush-hour": ("bridgeTrafficKit.js", "BTK"),
    "rocket-launch-first-60s": ("rocketLaunchKit.js", "RLK"),
    "plastic-bottle-recycling": ("recyclingKit.js", "RCK"),
    "hurricane-hits-coast": ("hurricaneKit.js", "HK"),
    "bee-sting-inside-body": ("beeStingKit.js", "BSK"),
    "total-solar-eclipse-minutes": ("eclipseKit.js", "ECK"),
    "us-homes-small-doors": ("historicDoorsKit.js", "HDK"),
    "school-bus-flashing-lights": ("schoolBusKit.js", "SBK"),
    "us-electoral-vote-system": ("electoralKit.js", "ELK"),
    "highway-exit-numbers-milemarkers": ("highwayExitKit.js", "HEK"),
    "airport-luggage-sorting": ("luggageSortKit.js", "LSK"),
    "fire-hydrants-sidewalks": ("hydrantKit.js", "HYK"),
    "911-find-location": ("e911Kit.js", "E9K"),
    "penny-cost": ("pennyMintKit.js", "PMK"),
    "drivethrough-loop-detector": ("inductiveLoopKit.js", "ILK"),
    "daylight-saving-time-us": ("daylightTimeKit.js", "DTK"),
    "algorithm-video-recommendation": ("algoRecKit.js", "ARK"),
    "delete-photo-phone": ("flashDeleteKit.js", "FDK"),
    "website-hear-microphone": ("micPrivacyKit.js", "MPK"),
    "facial-recognition-phone": ("faceIdDepthKit.js", "FIK"),
    "wifi-drops-signal": ("wifiSignalKit.js", "WSK"),
    "how-ai-image-diffusion-works": ("diffusionModelKit.js", "DMK"),
    "why-ads-follow-you": ("adTrackerKit.js", "ATK"),
    "datacenter-power-loss": ("datacenterKit.js", "DCK"),
    "qr-code-how-it-works": ("qrMatrixKit.js", "QMK"),
    "two-people-same-ip": ("natRouterKit.js", "NRK"),
    "stand-on-venus": ("venusHellKit.js", "VHK"),
    "deepest-ocean": ("marianaKit.js", "MRK"),
    "why-space-silent": ("spaceAcousticsKit.js", "SAK"),
    "volcano-climate-change": ("volcanoClimateKit.js", "VCK"),
    "trees-mycorrhizal-network": ("woodWideWebKit.js", "WWK"),
    "northern-lights-aurora": ("auroraKit.js", "AUK"),
    "why-sunset-red": ("rayleighKit.js", "RYK"),
    "what-lives-deepest-ocean": ("hadalKit.js", "HLK"),
    "bird-migration-navigation": ("avianCompassKit.js", "ACK"),
    "thinner-atmosphere-earth": ("pressureDropKit.js", "PDK"),
    "how-dollar-bill-made": ("currencyMintKit.js", "CMK"),
    "bank-transfer-wire-ach": ("clearingRailKit.js", "CRK"),
}


# --- 2. INSIDE OUT 2D SHOTS GENERATOR ---
def generate_shots_inside_out(topic):
    title = topic['title'].upper().replace('?', '')
    pill_text = topic.get("pill", "HOW IT WORKS")
    topic_id = topic.get("id", "explainer")
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    custom_kit_map = CUSTOM_KIT_MAP

    code = f"""// AUTO-GENERATED 2D FLAT ARCHITECTURAL MODEL: {topic['title']}
import {{ ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll }} from './core/lib.js';
import {{ L, Le, Wd, T }} from './core/timing.js';
import * as K from './core/kit.js';
"""
    if topic_id in custom_kit_map:
        kit_file, kit_alias = custom_kit_map[topic_id]
        code += f"import * as {kit_alias} from './core/{kit_file}';\n"

    code += f"""
export function buildShots() {{
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

"""
    for i in range(num_lines):
        is_first = (i == 0)
        is_last = (i == num_lines - 1)
        line_item = lines[i]
        line_txt = line_item.get("text", "").replace("'", "\\'")

        if is_first:
            shot = f"""  // {i+1} · HOOK: Technical Aperture & Hero Entity
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], zoom: 0.12, note: 'hook opening aperture',
      draw(lt) {{
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        // Outer technical inspection aperture
        rr(100, 360, 880, 760, 32);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Pulsing circular core
        const pulse = Math.sin(lt * 6) * 0.15 + 0.85;
        circle(540, 740, 180 * pulse, '#1E293B');
        ctx.lineWidth = 8; ctx.strokeStyle = '#F59E0B'; ctx.stroke();
        circle(540, 740, 70, '#38BDF8');
        // Inspection reticle ticks
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'; ctx.lineWidth = 4;
        for (let a = 0; a < 8; a++) {{
          const an = (a / 8) * Math.PI * 2 + lt * 0.5;
          line([[540 + Math.cos(an) * 190, 740 + Math.sin(an) * 190], [540 + Math.cos(an) * 220, 740 + Math.sin(an) * 220]], '#38BDF8', 4);
        }}
        K.pill('{pill_text}', 540, 240, 52, C.ink, '#FFD43B', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }}
"""
        elif is_last:
            shot = f"""  // {i+1} · LOOP OUTRO: Core Architectural Resolution
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], zoom: 0.12, note: 'loop outro resolution',
      draw(lt) {{
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 360, 880, 760, 32);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#10B981'; ctx.stroke();
        circle(540, 740, 190, '#10B981');
        circle(540, 740, 160, '#0F172A');
        ctx.beginPath();
        ctx.moveTo(490, 740); ctx.lineTo(525, 775); ctx.lineTo(595, 705);
        ctx.strokeStyle = '#10B981'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
        K.pill('THE ARCHITECTURAL PRINCIPLE', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }}
"""
        elif i == 1:
            shot = f"""  // {i+1} · THE FLAWED MYTH: Flat Intuitive Assumption
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'flawed myth assumption',
      draw(lt) {{
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#1E293B'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#94A3B8'; ctx.stroke();
        // Wireframe assumption grid
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)'; ctx.lineWidth = 2;
        for (let gx = 160; gx <= 920; gx += 60) line([[gx, 420], [gx, 1060]], 'rgba(148, 163, 184, 0.2)', 2);
        for (let gy = 420; gy <= 1060; gy += 60) line([[160, gy], [920, gy]], 'rgba(148, 163, 184, 0.2)', 2);
        circle(540, 740, 110, '#334155');
        ctx.font = '900 84px Inter'; ctx.fillStyle = '#CBD5E1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('?', 540, 740);
        K.pill('THE COMMON ASSUMPTION', 540, 250, 48, C.ink, '#FFFFFF', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }}
"""
        elif i == 2:
            shot = f"""  // {i+1} · THE FAILURE POINT: Catastrophic Breakdown & Red X
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'failure point breakdown',
      draw(lt) {{
        ctx.fillStyle = '#1A1829'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#EF4444'; ctx.stroke();
        // Jagged failure fracture lines
        ctx.beginPath();
        ctx.moveTo(320, 520); ctx.lineTo(480, 680); ctx.lineTo(440, 800); ctx.lineTo(620, 940);
        ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 10; ctx.stroke();
        K.warning(540, 240, 1.1);
        K.redX(540, 740, 1.25, 0.95);
        K.pill('SYSTEM COLLAPSE POINT', 540, 1020, 42, '#EF4444', '#FFFFFF');
      }} }});
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }}
"""
        elif i == 3:
            shot = f"""  // {i+1} · THE ARCHITECTURAL SECRET: Blueprint Layer Cutaway
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'architectural secret cutaway',
      draw(lt) {{
        ctx.fillStyle = '#0F172A'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#0B132B'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Nested mechanical layers
        rr(180, 460, 720, 560, 20); ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        rr(260, 540, 560, 400, 14); ctx.fillStyle = '#334155'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#F59E0B'; ctx.stroke();
        K.tag('PRIMARY LAYER', 320, 510, 220, 470, 28);
        K.tag('INTERNAL MECHANISM', 760, 510, 840, 470, 28);
        K.pill('THE INTERNAL MECHANISM', 540, 250, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }}
"""
        elif i == 4:
            shot = f"""  // {i+1} · DYNAMICS / FLOW: High Velocity Motion Vectors
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'dynamics flow paths',
      draw(lt) {{
        ctx.fillStyle = '#0B132B'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28); ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Flow stream lines
        for (let l = 0; l < 5; l++) {{
          const ly = 520 + l * 100;
          ctx.beginPath();
          for (let lx = 140; lx <= 940; lx += 10) {{
            const wave = Math.sin((lx * 0.02) - (lt * 8) + l) * 25;
            if (lx === 140) ctx.moveTo(lx, ly + wave);
            else ctx.lineTo(lx, ly + wave);
          }}
          ctx.strokeStyle = l % 2 === 0 ? '#38BDF8' : '#F59E0B'; ctx.lineWidth = 6; ctx.stroke();
        }}
        K.pill('DYNAMICS & FORCE DISTRIBUTION', 540, 250, 44, C.ink, '#FBBF24', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'slide', {{ dur: 2.0 }});
  }}
"""
        elif i == 5:
            shot = f"""  // {i+1} · SELF-BALANCING LOOP: Equilibrium Feedback Correction
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'self balancing loop',
      draw(lt) {{
        ctx.fillStyle = '#0F172A'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28); ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#10B981'; ctx.stroke();
        // Dial equilibrium meter
        circle(540, 740, 200, '#0F172A');
        ctx.lineWidth = 10; ctx.strokeStyle = '#10B981'; ctx.stroke();
        // Oscillating needle self-centering
        const needleAngle = Math.sin(lt * 8) * Math.exp(-lt * 0.8) * 0.6;
        ctx.save(); ctx.translate(540, 740); ctx.rotate(needleAngle);
        line([[0, 20], [0, -150]], '#10B981', 8);
        ctx.restore();
        circle(540, 740, 22, '#FFFFFF');
        K.pill('AUTOMATIC SELF-STABILIZATION', 540, 250, 46, '#10B981', '#FFFFFF', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }}
"""
        else:
            shot = f"""  // {i+1} · EFFICIENCY METRIC: Leverage Point Metric
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 780], note: 'efficiency leverage metric',
      draw(lt) {{
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28); ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#FFD43B'; ctx.stroke();
        circle(540, 740, 180, '#1E293B');
        ctx.lineWidth = 12; ctx.strokeStyle = '#FFD43B'; ctx.stroke();
        ctx.font = '900 68px Inter'; ctx.fillStyle = '#FFD43B'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('99.9%', 540, 740);
        K.pill('CORE LEVERAGE POINT', 540, 250, 48, C.ink, '#FFD43B', eob(seg(lt, 0, 0.35)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }}
"""
        code += shot

    code += """  return { shots: S, cues: CUES };
}
"""
    return code


# --- 3. NIGHT FILE 3D SHOTS GENERATOR ---
def generate_shots_night_file(topic):
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    code = f"""// AUTO-GENERATED NIGHT FILE 3D: {topic['title']}
import * as THREE from 'three';
import {{ ctx, setCtx, W, H, clamp, lerp, seg, eo, eio, eob, rr }} from './core/lib.js';
import {{ L, Wd, T }} from './core/timing.js';
import {{ camera }} from './core/engine.js';
import {{ Human }} from './core/human.js';
import * as SETS from './core/sets3d.js';
import * as K from './core/kit.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), lerpV = (a, b, k) => a.clone().lerp(b, k);
const NIGHT = {{ exposure: 1.25, bloom: 0.85, bloomThreshold: 0.55, vignette: 0.6, grain: 0.05, warm: 0 }};

export function buildShots(E) {{
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(34);
  const C = SETS.planeCabin();
  const person = (kind) => {{ const h = new Human({{ face: false }}); h.setAllMaterial(kind === 'subject' ? SETS.subjectMat() : SETS.witnessMat()); return h; }};
  const cooper = person('subject');
  C.scene.add(cooper.group);
  const render = (scene, focusP, extra = {{}}) => {{
    if (cam.fov !== (extra.fov || 34)) {{ cam.fov = extra.fov || 34; cam.updateProjectionMatrix(); }}
    E.render(scene, cam, {{ ...NIGHT, focus: cam.position.distanceTo(focusP), aperture: 0.0012, ...extra }});
  }};
"""
    for i in range(num_lines):
        is_first = (i == 0)
        is_last = (i == num_lines - 1)

        if is_first:
            shot = f"""
  // {i+1} · CASE OPENING
  {{
    const st = cut({i});
    add({{ id: 'S01', at: st, note: 'evidence opening', draw(lt, d, t, blit) {{
      cam.position.copy(lerpV(V3(0.3, 1.55, 1.8), V3(0.15, 1.5, 0.6), eio(lt / d)));
      cam.lookAt(0, 1.1, -10);
      render(C.scene, V3(0, 1, -5));
      blit();
      K.dateStamp('CLASSIFIED DOSSIER', 'FILE #84-PETROLEUM', clamp(lt / 1.5), 80, 300);
    }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'thud');
  }}
"""
        elif is_last:
            shot = f"""
  // {i+1} · VERDICT
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, note: 'case stamp', draw(lt, d, t, blit) {{
      cam.position.set(0, 1.4, -2.5);
      cam.lookAt(0, 1.1, -6);
      render(C.scene, V3(0, 1, -4));
      blit();
      K.caseFile(540, 880, 1, 'VERDICT DOSSIER', clamp(lt / 0.5));
    }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'thud');
  }}
"""
        else:
            shot = f"""
  // {i+1} · EVIDENCE & REDACTION
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, note: 'redacted file', draw(lt, d, t, blit) {{
      cam.position.set(0.15, 1.4, -1.0 - {i * 0.4});
      cam.lookAt(0, 1.1, -8);
      render(C.scene, V3(0, 1, -4));
      blit();
      K.redacted(200, 400, [680, 520, 600], clamp(lt / 0.4));
    }} }});
    cue(st, 'whoosh');
  }}
"""
        code += shot

    code += """
  return { shots: S, cues: CUES };
}
"""
    return code


def generate_shots_stick_story(topic):
    title = topic['title'].upper().replace('?', '')
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    code = f"""// AUTO-GENERATED STICK STORY 2D: {topic['title']}
import {{ ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, line, fillAll }} from './core/lib.js';
import {{ L, Le, Wd, T }} from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {{
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
"""
    for i in range(num_lines):
        step_num = i + 1
        code += f"""
  // {step_num} · STEP CARD
  {{
    const st = cut({i});
    add({{ id: 'S{step_num:02d}', at: st, cam: [540, 960], note: 'step {step_num}',
      draw(lt) {{
        fillAll('#18181B');
        K.room({{ night: {1 if i % 2 == 1 else 0} }});
        K.stick({{ x: 540, y: 1300, pose: '{'run' if i % 2 == 1 else 'stand'}', eyes: '{'shock' if i > 0 else 'wide'}' }});
        K.stepCard(540, 420, {step_num}, 'STEP {step_num}', eob(seg(lt, 0, 0.4)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'ding');
  }}
"""
    code += """
  return { shots: S, cues: CUES };
}
"""
    return code


# --- 5. TALL TALE 3D SHOTS GENERATOR ---
def generate_shots_tall_tale(topic):
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    code = f"""// AUTO-GENERATED TALL TALE 3D: {topic['title']}
import * as THREE from 'three';
import {{ ctx, clamp, lerp, seg, eo, eio, eob }} from './core/lib.js';
import {{ L, Wd, T }} from './core/timing.js';
import {{ camera }} from './core/engine.js';
import * as WD from './core/world.js';
import {{ Toon }} from './core/toon.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const talk = (t, on = 1) => (on ? 0.25 + 0.75 * Math.abs(Math.sin(t * 13)) : 0);

export function buildShots(E) {{
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const cam = camera(36);
  const LOOKS = {{ street: {{ bloom: 0.2, aperture: 0.001, maxblur: 0.008 }} }};

  const ST = WD.mainStreet(E, {{}});
  const hero = new Toon({{ body: '#06B6D4', hat: 'cap', hatCol: '#0891B2', hairCol: '#1E293B' }});
  const friend = new Toon({{ body: '#F59E0B', hat: 'bowler', hatCol: '#D97706', extra: ['glasses'] }});
  ST.scene.add(hero.group, friend.group);

  const shoot = (scene, people, from, to, at, k, look) => {{
    cam.position.copy(mix(from, to, k)); cam.lookAt(at);
    people.forEach((p) => p.face(cam));
    E.render(scene, cam, {{ ...look, focus: cam.position.distanceTo(at) }});
  }};
"""
    for i in range(num_lines):
        is_first = (i == 0)
        code += f"""
  // {i+1} · SHOT
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, note: 'shot {i+1}', draw(lt, d, t, blit) {{
      hero.at(0, 0, -2); hero.set({{ mood: '{'happy' if i%2==0 else 'shock'}', talk: talk(t) }});
      friend.at(1.4, 0, -2.4); friend.set({{ mood: '{'smug' if i%2==0 else 'worried'}' }});
      shoot(ST.scene, [hero, friend], V3(0.2, 1.5, 1.2), V3(0.2, 1.3, 0.4), V3(0.5, 1.1, -2.2), eio(lt / d), LOOKS.street);
      blit();
    }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }}
"""
    code += """
  return { shots: S, cues: CUES };
}
"""
    return code


# --- 6. PAPER ATLAS 2D SHOTS GENERATOR ---
def generate_shots_paper_atlas(topic):
    lines = topic["script"]["lines"]
    num_lines = len(lines)

    code = f"""// AUTO-GENERATED PAPER ATLAS 2D: {topic['title']}
import {{ ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, fillAll, rr, circle }} from './core/lib.js';
import {{ L, Wd, T }} from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {{
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {{}}) => CUES.push({{ t: +t.toFixed(3), type, ...o }});
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
"""
    for i in range(num_lines):
        code += f"""
  // {i+1} · HISTORICAL MAP STAGE
  {{
    const st = cut({i});
    add({{ id: 'S{i+1:02d}', at: st, cam: [540, 960], note: 'stage {i+1}',
      draw(lt) {{
        fillAll('#E5D9C5');
        K.map({{ highlight: {i % 3}, route: eio(seg(lt, 0, 0.8)) }});
        K.ribbon(540, 380, 'RECORD #{i+1:02d}', eob(seg(lt, 0, 0.4)));
      }} }});
    cue(st, 'whoosh'); cue(st + 0.3, 'slide');
  }}
"""
    code += """
  return { shots: S, cues: CUES };
}
"""
    return code


# Master dispatcher dictionary
STYLE_GENERATORS = {
    "deep-dive": generate_shots_deep_dive,
    "inside-out": generate_shots_inside_out,
    "night-file": generate_shots_night_file,
    "stick-story": generate_shots_stick_story,
    "paper-atlas": generate_shots_paper_atlas,
    "tall-tale": generate_shots_tall_tale
}

VOICE_MAP = {
    "deep-dive": "en-US-ChristopherNeural",
    "inside-out": "en-US-GuyNeural",
    "night-file": "en-US-RogerNeural",
    "stick-story": "en-US-EricNeural",
    "paper-atlas": "en-GB-RyanNeural",
    "tall-tale": "en-US-BrianNeural"
}

def create_project_for_topic(topic, style="inside-out", force=False):
    topic_id = topic["id"]
    project_dir = Path(f"videos/{topic_id}")
    if (project_dir / "src/shots.js").exists() and not force:
        print(f"Preserving existing bespoke project at {project_dir}")
        return project_dir
    
    # Pick template directory based on style
    template_name = f"template_{style.replace('-', '_')}"
    template_dir = Path(template_name)
    if not template_dir.exists():
        print(f"Warning: {template_name} not found, falling back to template_deep_dive")
        template_dir = Path("template_deep_dive")

    print(f"Creating project at {project_dir} using style '{style}' (template: {template_dir})...")
    project_dir.mkdir(parents=True, exist_ok=True)
    for item in ["index.html", "sheet.html", "src", "vendor", "fonts", "tools"]:
        src = template_dir / item
        dst = project_dir / item
        if src.is_dir():
            shutil.copytree(src, dst, dirs_exist_ok=True)
        elif src.is_file():
            shutil.copy2(src, dst)

    # Write script.json
    script_path = project_dir / "script.json"
    with open(script_path, "w", encoding="utf-8") as f:
        json.dump(topic["script"], f, indent=2)

    # Generate shots.js using the appropriate style generator
    shots_generator = STYLE_GENERATORS.get(style, generate_shots_deep_dive)
    shots_content = shots_generator(topic)
    shots_js_path = project_dir / "src/shots.js"
    with open(shots_js_path, "w", encoding="utf-8") as f:
        f.write(shots_content)

    # Pick voice for style
    voice_name = topic.get("voice", VOICE_MAP.get(style, "en-US-ChristopherNeural"))

    # Write generate_audio.py
    gen_audio_py = f"""import asyncio, json, re
from pathlib import Path
import edge_tts
import numpy as np
import soundfile as sf
import soxr

VOICE = "{voice_name}"
RATE = "+12%"
PITCH = "+3Hz"

PROJECT_DIR = Path(".")
SCRIPT_FILE = PROJECT_DIR / "script.json"
DATA_DIR = PROJECT_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

with open(SCRIPT_FILE, "r", encoding="utf-8") as f:
    script = json.load(f)

lines_def = script["lines"]
lead = script.get("lead", 0.35)
gap = script.get("gap", 0.28)
outro = script.get("outro", 1.0)

async def generate():
    temp_wavs = []
    lines_out = []
    words_out = []
    cur_t = lead

    print(f"Generating speech lines with edge-tts ({{VOICE}}) for {topic_id}...")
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
            a = max(0, active[0] - int(0.02 * sr))
            b = min(len(data), active[-1] + int(0.04 * sr))
            data = data[a:b]

        data_24k = soxr.resample(data, sr, 24000)
        dur = len(data_24k) / 24000.0

        sf.write(str(wav_path), data_24k, 24000, subtype="PCM_16")
        temp_wavs.append((data_24k, cur_t, cur_t + dur))

        lines_out.append({{
            "i": idx,
            "text": text,
            "start": round(cur_t, 3),
            "end": round(cur_t + dur, 3)
        }})

        words = re.findall(r"\\b[\\w']+\\b", text)
        w_dur = dur / max(1, len(words))
        for w_idx, w in enumerate(words):
            words_out.append({{
                "w": w,
                "line": idx,
                "s": round(cur_t + w_idx * w_dur, 3),
                "e": round(cur_t + (w_idx + 1) * w_dur - 0.02, 3)
            }})

        cur_t += dur + item.get("gap", gap)

    total_dur = cur_t + outro
    full_audio = np.zeros(int(total_dur * 24000), dtype=np.float32)
    for data, start_t, end_t in temp_wavs:
        s_idx = int(start_t * 24000)
        e_idx = s_idx + len(data)
        if e_idx <= len(full_audio):
            full_audio[s_idx:e_idx] += data

    narration_wav = DATA_DIR / "narration.wav"
    sf.write(str(narration_wav), full_audio, 24000, subtype="PCM_16")

    with open(DATA_DIR / "lines.json", "w", encoding="utf-8") as f:
        json.dump({{
            "duration": round(total_dur, 3),
            "voice": VOICE,
            "speed": 1.0,
            "lines": lines_out
        }}, f, indent=1)

    with open(DATA_DIR / "words.json", "w", encoding="utf-8") as f:
        json.dump(words_out, f, indent=1)

    print(f"Generated voiceover audio ({{round(total_dur, 2)}}s) successfully.")

if __name__ == "__main__":
    asyncio.run(generate())
"""
    with open(project_dir / "generate_audio.py", "w", encoding="utf-8") as f:
        f.write(gen_audio_py)

    print(f"Project for {topic_id} ({style}) created successfully!")
    return project_dir

def render_project(project_dir, topic_id, force=False):
    project_dir = Path(project_dir).resolve()
    video_out = project_dir / f"renders/{topic_id}.mp4"
    if video_out.exists() and not force:
        mp4_mtime = video_out.stat().st_mtime
        watched_files = list((project_dir / "src").rglob("*")) + [project_dir / "script.json"]
        newest_src = max((f.stat().st_mtime for f in watched_files if f.is_file()), default=0)
        if newest_src <= mp4_mtime:
            print(f"Video already up-to-date at {video_out}")
            return video_out
        print(f"Source files updated after {video_out.name}; removing stale render and rebuilding...")
        video_out.unlink()

    print(f"--- 1. Generating audio for {topic_id} ---")
    subprocess.run([sys.executable, "generate_audio.py"], cwd=str(project_dir), check=True)

    print(f"--- 2. Generating sound cues ---")
    subprocess.run(["node", "tools/capture.mjs", "cues"], cwd=str(project_dir), check=True)

    print(f"--- 3. Mixing procedural audio bed & SFX ---")
    subprocess.run([sys.executable, "tools/mix.py"], cwd=str(project_dir), check=True)

    print(f"--- 4. Rendering MP4 video with headless Chrome & FFmpeg ---")
    video_out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["node", "tools/capture.mjs", "video", f"renders/{topic_id}.mp4"], cwd=str(project_dir), check=True)

    print(f"--- 5. Generating high-impact thumbnail for {topic_id} ---")
    try:
        from generate_thumbnail import create_thumbnail_for_project
        create_thumbnail_for_project(project_dir, topic_id, video_out)
    except Exception as e:
        print(f"Warning: Failed to generate thumbnail: {e}")

    print(f"Render complete: {video_out}")
    return video_out
