/* Interactive 3D model viewer (vanilla WebGL, no libraries).
   Used on projects/drone-frame.html only.

   Markup: <figure class="model-viewer" data-model="../models/x.mesh"> with a fallback
   <img> inside. Without JavaScript or WebGL the image stays; with them, a canvas
   replaces it once the mesh has loaded.

   Mesh file (converted from the STL I export from Fusion): "MSH2", vertex count,
   triangle count (uint32), position minimum and scale (3 x float32 each),
   quantised uint16 positions, padding to 4 bytes, int8 normals (x, y, z, pad),
   then uint32 triangle indices. Normals are precomputed with a 35° crease angle,
   so flat faces stay flat and sharp edges stay sharp.

   Controls: drag to rotate. To zoom, scroll or pinch once the viewer is active
   (click or tap it first), or use the buttons. Arrow keys rotate, + and − zoom,
   0 resets. The page is never scroll-jacked: until the viewer is active, the
   mouse wheel and vertical swipes scroll the page as normal. */
(function () {
  "use strict";

  var figures = document.querySelectorAll(".model-viewer[data-model]");
  if (!figures.length) return;

  var VERT = [
    "attribute vec3 aPos;",
    "attribute vec3 aNormal;",
    "uniform mat4 uMVP;",
    "uniform mat3 uNormal;",
    "varying vec3 vNormal;",
    "void main() {",
    "  vNormal = uNormal * aNormal;",
    "  gl_Position = uMVP * vec4(aPos, 1.0);",
    "}"
  ].join("\n");

  // Headlight from the camera plus a soft light from above, on a warm cream colour
  var FRAG = [
    "precision mediump float;",
    "varying vec3 vNormal;",
    "uniform vec3 uColor;",
    "void main() {",
    "  vec3 n = normalize(vNormal);",
    // Light every surface from the side facing the camera. The simplified mesh has a few
    // flipped vertex normals; without this they show up as dark speckles.
    "  if (n.z < 0.0) n = -n;",
    "  float head = max(dot(n, normalize(vec3(0.25, 0.35, 1.0))), 0.0);",
    "  float top = max(dot(n, vec3(0.0, 1.0, 0.0)), 0.0);",
    "  float rim = pow(1.0 - max(n.z, 0.0), 3.0);",
    "  vec3 c = uColor * (0.30 + 0.62 * head + 0.18 * top) + vec3(0.06) * rim;",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  function shader(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  function parse(buf) {
    var dv = new DataView(buf);
    var magic = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (magic !== "MSH2") throw new Error("Not a mesh file");
    var nv = dv.getUint32(4, true), nt = dv.getUint32(8, true);
    var min = [dv.getFloat32(12, true), dv.getFloat32(16, true), dv.getFloat32(20, true)];
    var sc = [dv.getFloat32(24, true), dv.getFloat32(28, true), dv.getFloat32(32, true)];
    var q = new Uint16Array(buf, 36, nv * 3);
    var off = 36 + nv * 6;
    off += (4 - (off % 4)) % 4;
    var nrm = new Int8Array(buf, off, nv * 4);
    var idx = new Uint32Array(buf, off + nv * 4, nt * 3);

    // Dequantise and centre the model on its bounding box
    var pos = new Float32Array(nv * 3);
    var lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    var i, k;
    for (i = 0; i < nv; i++) {
      for (k = 0; k < 3; k++) {
        var v = min[k] + q[i * 3 + k] * sc[k];
        pos[i * 3 + k] = v;
        if (v < lo[k]) lo[k] = v;
        if (v > hi[k]) hi[k] = v;
      }
    }
    var mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    var radius = 0;
    for (i = 0; i < nv; i++) {
      var dx = pos[i * 3] -= mid[0];
      var dy = pos[i * 3 + 1] -= mid[1];
      var dz = pos[i * 3 + 2] -= mid[2];
      var r = dx * dx + dy * dy + dz * dz;
      if (r > radius) radius = r;
    }
    return { pos: pos, nrm: nrm, idx: idx, count: nt * 3, radius: Math.sqrt(radius) };
  }

  // Minimal 4x4 matrix helpers (column-major, as WebGL expects)
  function perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function multiply(a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) {
      for (var r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }
  // View matrix for a camera orbiting the origin: rotate by yaw (around Y), then pitch (around X)
  function orbit(yaw, pitch, dist) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    return [
      cy, sp * sy, -cp * sy, 0,
      0, cp, sp, 0,
      sy, -sp * cy, cp * cy, 0,
      0, 0, -dist, 1
    ];
  }

  function init(fig) {
    var img = fig.querySelector("img");
    var canvas = document.createElement("canvas");
    canvas.className = "model-canvas";
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", fig.getAttribute("data-label") || "Interactive 3D model");

    var gl = canvas.getContext("webgl", { antialias: true, alpha: true, preserveDrawingBuffer: true });
    if (!gl || !gl.getExtension("OES_element_index_uint")) return; // keep the fallback image

    fig.classList.add("is-loading");
    fetch(fig.getAttribute("data-model"))
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.arrayBuffer();
      })
      .then(function (buf) { start(parse(buf)); })
      .catch(function () { fig.classList.remove("is-loading"); });

    function start(mesh) {
      var prog = gl.createProgram();
      gl.attachShader(prog, shader(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, shader(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      function buffer(target, data) {
        var b = gl.createBuffer();
        gl.bindBuffer(target, b);
        gl.bufferData(target, data, gl.STATIC_DRAW);
        return b;
      }
      buffer(gl.ARRAY_BUFFER, mesh.pos);
      var aPos = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      buffer(gl.ARRAY_BUFFER, mesh.nrm);
      var aNormal = gl.getAttribLocation(prog, "aNormal");
      gl.enableVertexAttribArray(aNormal);
      gl.vertexAttribPointer(aNormal, 3, gl.BYTE, true, 4, 0);
      buffer(gl.ELEMENT_ARRAY_BUFFER, mesh.idx);

      var uMVP = gl.getUniformLocation(prog, "uMVP");
      var uNormal = gl.getUniformLocation(prog, "uNormal");
      gl.uniform3f(gl.getUniformLocation(prog, "uColor"), 0.86, 0.80, 0.71);
      gl.enable(gl.DEPTH_TEST);
      gl.clearColor(0, 0, 0, 0);

      var FOV = 0.6;
      var HOME = { yaw: -0.62, pitch: 0.55, zoom: 1.1 };
      var view = { yaw: HOME.yaw, pitch: HOME.pitch, zoom: HOME.zoom };
      var queued = false;

      function draw() {
        queued = false;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
        if (!w || !h) return;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        gl.viewport(0, 0, w, h);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        var aspect = w / h;
        // Distance that fits the model's bounding sphere in the narrower direction
        var fit = mesh.radius / Math.sin(Math.min(FOV, FOV * aspect) / 2) * 0.82;
        var dist = fit / view.zoom;
        var v = orbit(view.yaw, view.pitch, dist);
        gl.uniformMatrix4fv(uMVP, false, multiply(perspective(FOV, aspect, dist / 50, dist + mesh.radius * 4), v));
        gl.uniformMatrix3fv(uNormal, false, [v[0], v[1], v[2], v[4], v[5], v[6], v[8], v[9], v[10]]);
        gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
      }
      function redraw() {
        if (!queued) { queued = true; requestAnimationFrame(draw); }
      }
      function rotate(dx, dy) {
        view.yaw += dx;
        view.pitch = Math.max(-1.5, Math.min(1.5, view.pitch + dy));
        redraw();
      }
      function zoom(f) {
        view.zoom = Math.max(0.6, Math.min(6, view.zoom * f));
        redraw();
      }
      function reset() {
        view.yaw = HOME.yaw; view.pitch = HOME.pitch; view.zoom = HOME.zoom;
        redraw();
      }

      // Active state: only then does the wheel zoom and touch stop scrolling the page
      // data-lenis-prevent stops the site's smooth scroll (Lenis) from also scrolling the page
      function setActive(on) {
        fig.classList.toggle("is-active", on);
        if (on) canvas.setAttribute("data-lenis-prevent", "");
        else canvas.removeAttribute("data-lenis-prevent");
      }
      document.addEventListener("pointerdown", function (e) {
        if (!fig.contains(e.target)) setActive(false);
      });
      canvas.addEventListener("keydown", function (e) {
        var step = 0.12;
        if (e.key === "ArrowLeft") rotate(-step, 0);
        else if (e.key === "ArrowRight") rotate(step, 0);
        else if (e.key === "ArrowUp") rotate(0, -step);
        else if (e.key === "ArrowDown") rotate(0, step);
        else if (e.key === "+" || e.key === "=") zoom(1.2);
        else if (e.key === "-" || e.key === "_") zoom(1 / 1.2);
        else if (e.key === "0") reset();
        else if (e.key === "Escape") { setActive(false); return; }
        else return;
        e.preventDefault();
      });

      var pointers = new Map(), pinch = 0;
      canvas.addEventListener("pointerdown", function (e) {
        setActive(true);
        canvas.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) pinch = spread();
      });
      function spread() {
        var p = Array.from(pointers.values());
        return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      }
      canvas.addEventListener("pointermove", function (e) {
        var last = pointers.get(e.pointerId);
        if (!last) return;
        var dx = e.clientX - last.x, dy = e.clientY - last.y;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 1) {
          rotate(dx * 0.008, dy * 0.008);
        } else if (pointers.size === 2) {
          var s = spread();
          if (pinch) zoom(s / pinch);
          pinch = s;
        }
      });
      function release(e) {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) pinch = 0;
      }
      canvas.addEventListener("pointerup", release);
      canvas.addEventListener("pointercancel", release);
      canvas.addEventListener("wheel", function (e) {
        if (!fig.classList.contains("is-active")) return; // let the page scroll
        e.preventDefault();
        zoom(Math.exp(-e.deltaY * 0.0015));
      }, { passive: false });

      var bar = fig.querySelector(".model-controls");
      if (bar) {
        bar.hidden = false;
        bar.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          var act = b.getAttribute("data-action");
          if (act === "in") zoom(1.25);
          else if (act === "out") zoom(1 / 1.25);
          else if (act === "reset") reset();
        });
      }

      if (window.ResizeObserver) new ResizeObserver(redraw).observe(canvas);
      else window.addEventListener("resize", redraw);

      img.parentNode.insertBefore(canvas, img);

      // Rotate hint: curved arrows and a label over the model, so visitors see at once
      // that it turns. It fades out the first time they rotate it (drag or arrow keys).
      var hint = document.createElement("div");
      hint.className = "model-hint";
      hint.setAttribute("aria-hidden", "true");
      hint.innerHTML =
        '<svg viewBox="0 0 240 70" width="240" height="70">' +
        '<path d="M44 26 C 70 54, 170 54, 196 26" />' +
        '<path d="M34 38 L 44 26 L 58 30" />' +
        '<path d="M182 30 L 196 26 L 206 38" />' +
        "</svg>" +
        '<span class="model-hint-label">Drag to rotate</span>';
      canvas.parentNode.appendChild(hint);
      var rotateBase = rotate;
      rotate = function (dx, dy) {
        if (hint) {
          fig.classList.add("has-rotated");
          hint = null;
        }
        rotateBase(dx, dy);
      };

      fig.classList.remove("is-loading");
      fig.classList.add("is-ready");
      redraw();
    }
  }

  figures.forEach(init);
})();
