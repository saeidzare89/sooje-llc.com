// Shared by build-g.js and build-h.js.
// Suji on a sleigh, for the philosophy run. The sleigh is built from real 3D panels (two sides, floor,
// front, back and two curled runners) so it swings through space at each turn instead of flipping.
// Suji is a shaded round body that always faces the viewer; the face slides across it toward the
// way the sleigh is heading, the lamp trails a little behind, and the panels catch the light as they turn.
const SKIER = `<div class="sk-in"><div class="sk-shadow"></div><div class="rig">
          <i class="rn r2"></i><i class="sd s2"></i><i class="fl"></i><i class="bk"></i>
          <div class="bb"><svg viewBox="0 0 48 44"><defs>
            <radialGradient id="sj-glow"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".7"/><stop offset=".45" stop-color="#f6c56b" stop-opacity=".39"/><stop offset="1" stop-color="#f6c56b" stop-opacity="0"/></radialGradient>
            <radialGradient id="sj-body" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#ffffff"/><stop offset=".32" stop-color="#e6edf0"/><stop offset=".78" stop-color="#b4c3ca"/><stop offset="1" stop-color="#8b9ea7"/></radialGradient>
            <radialGradient id="sj-lamp" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="#f6c56b"/><stop offset="1" stop-color="#d99a2b"/></radialGradient>
          </defs>
            <g class="sj-breath">
              <g class="sj-lampg"><circle class="sj-halo" cx="24" cy="11" r="10.5" fill="url(#sj-glow)"/><path d="M24 14.2V17.5" stroke="#8b9ea7" stroke-width="1.5" stroke-linecap="round"/><circle cx="24" cy="11" r="3.3" fill="url(#sj-lamp)"/></g>
              <path d="M10 33C10 23 16 16 24 16C32 16 38 23 38 33C38 39 32 42 24 42C16 42 10 39 10 33Z" fill="url(#sj-body)"/>
              <ellipse cx="18.5" cy="22.5" rx="3.6" ry="2.3" fill="#fff" opacity=".75" transform="rotate(-28 18.5 22.5)"/>
              <g class="sj-face"><g fill="#2a3a44"><ellipse class="sj-eye" cx="19.5" cy="30.5" rx="1.4" ry="1.75"/><ellipse class="sj-eye" cx="28.5" cy="30.5" rx="1.4" ry="1.75"/></g>
                <circle cx="19.9" cy="29.8" r=".45" fill="#fff"/><circle cx="28.9" cy="29.8" r=".45" fill="#fff"/>
                <ellipse cx="16.6" cy="34" rx="2" ry="1.1" fill="#f3a3a3" opacity=".45"/><ellipse cx="31.4" cy="34" rx="2" ry="1.1" fill="#f3a3a3" opacity=".45"/>
                <path d="M21.5 35Q24 36.8 26.5 35" fill="none" stroke="#2a3a44" stroke-width="1.2" stroke-linecap="round"/></g>
            </g></svg></div>
          <i class="fr"></i><i class="sd s1"></i><i class="rn r1"></i>
          <div class="sp"><b></b><b></b><b></b></div>
        </div></div>`;

// The slope: one line weaves through the design standards as gates, with Suji's sleigh riding it.
function slope(standards, two) {
  return `<div class="slope">
        <svg class="sl-line" aria-hidden="true"><path class="trail"/><path class="done"/></svg>
        <div class="skier" aria-hidden="true">${SKIER}</div>
        <p class="lbl run-sub" id="std-h">Design standards</p>
        <ol class="gates" aria-labelledby="std-h">
${standards.map((s, i) => `          <li class="gate"><span class="flag" aria-hidden="true">${two(i + 1)}</span><div class="gt"><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('\n')}
        </ol>
      </div>`;
}
// Big Suji beside the philosophy heading. As the run comes up, Suji jumps from here into the sleigh
// (site.js flies a copy along an arc, scroll by scroll, so it also jumps back out when scrolling up).
const SUJI_BIG = `<figure class="suji-big">
        <div class="sjb-art"><svg viewBox="0 0 48 44" role="img" aria-label="Suji, a small rounded pebble with a warm light on top and a calm face"><defs>
          <radialGradient id="sjb-glow"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".7"/><stop offset=".45" stop-color="#f6c56b" stop-opacity=".39"/><stop offset="1" stop-color="#f6c56b" stop-opacity="0"/></radialGradient>
          <radialGradient id="sjb-body" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#ffffff"/><stop offset=".32" stop-color="#e6edf0"/><stop offset=".78" stop-color="#b4c3ca"/><stop offset="1" stop-color="#8b9ea7"/></radialGradient>
          <radialGradient id="sjb-lamp" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="#f6c56b"/><stop offset="1" stop-color="#d99a2b"/></radialGradient>
        </defs>
          <ellipse class="sjb-shadow" cx="24" cy="43.4" rx="12.5" ry="1.9" fill="#000" opacity=".2"/>
          <g class="sj-breath">
            <circle class="sj-halo" cx="24" cy="11" r="10.5" fill="url(#sjb-glow)"/><path d="M24 14.2V17.5" stroke="#8b9ea7" stroke-width="1.5" stroke-linecap="round"/><circle cx="24" cy="11" r="3.3" fill="url(#sjb-lamp)"/>
            <path d="M10 33C10 23 16 16 24 16C32 16 38 23 38 33C38 39 32 42 24 42C16 42 10 39 10 33Z" fill="url(#sjb-body)"/>
            <ellipse cx="18.5" cy="22.5" rx="3.6" ry="2.3" fill="#fff" opacity=".75" transform="rotate(-28 18.5 22.5)"/>
            <g fill="#2a3a44"><ellipse class="sj-eye" cx="19.5" cy="30.5" rx="1.4" ry="1.75"/><ellipse class="sj-eye" cx="28.5" cy="30.5" rx="1.4" ry="1.75"/></g>
            <circle cx="19.9" cy="29.8" r=".45" fill="#fff"/><circle cx="28.9" cy="29.8" r=".45" fill="#fff"/>
            <ellipse cx="16.6" cy="34" rx="2" ry="1.1" fill="#f3a3a3" opacity=".45"/><ellipse cx="31.4" cy="34" rx="2" ry="1.1" fill="#f3a3a3" opacity=".45"/>
            <path d="M21.5 35Q24 36.8 26.5 35" fill="none" stroke="#2a3a44" stroke-width="1.2" stroke-linecap="round"/>
          </g></svg></div>
        <figcaption>Suji, from Yutari. Small, calm and there when it helps.</figcaption>
      </figure>`;
module.exports = { SKIER, SUJI_BIG, slope };
