function build() {
  const T = THREE,
    R = new T.WebGLRenderer({ canvas, antialias: true, alpha: false }),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1, 0.04, 370),
    ref = camera.clone(),
    target = new T.WebGLRenderTarget(800, 450);
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.2;
  R.shadowMap.enabled = true;
  R.shadowMap.autoUpdate = false;
  R.shadowMap.type = T.PCFSoftShadowMap;
  target.texture.colorSpace = T.SRGBColorSpace;
  const { sin, cos, PI, random } = Math,
    V = (...a) => new T.Vector3(...a),
    color = (x) => new T.Color(x),
    rgb = (x) => color(x).convertLinearToSRGB(),
    clamp = (x) => Math.min(1, Math.max(-1, x));
  const U = {};
  for (let [k, v] of Object.entries({
    t: 0,
    travel: 0,
    rain: 0,
    snow: 1,
    day: 0,
    turn: 0,
    pulse: 0,
    scaleX: 1,
    boatPos: new T.Vector2(),
    paddlePos: new T.Vector2(),
    mirror: target.texture,
    stillWater: reduced,
    resolution: new T.Vector2(),
    horizon: rgb(0x7195b1),
    zenith: rgb(0x040f24),
    lightColor: rgb(0xfff3ce),
  }))
    U[k] = { value: v };
  const shader = (vertexShader, fragmentShader, opts = {}) =>
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: U,
      ...opts,
    });
  function add(parent, obj, x = 0, y = 0, z = 0) {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  }
  const group = (...a) => add(a[0], new T.Group(), ...a.slice(1));
  function mesh(parent, g, m, ...p) {
    let obj = add(parent, new T.Mesh(g, m), ...p);
    obj.receiveShadow = obj.castShadow = m.isMeshStandardMaterial || false;
    return obj;
  }
  const mat = (color, opts) =>
    new T.MeshStandardMaterial({ color, roughness: 0.85, ...opts });
  const box = (a, m, w, h, d, ...p) =>
    mesh(a, new T.BoxGeometry(w, h, d), m, ...p);
  const cyl = (a, m, top, base, h, ...p) =>
    mesh(a, new T.CylinderGeometry(top, base, h, 40), m, ...p);
  function line(obj, a, b) {
    obj.position.lerpVectors(a, b, 0.5);
    obj.scale.y = a.distanceTo(b);
    obj.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    return obj;
  }
  function texture(wood) {
    let c = document.createElement("canvas");
    c.width = c.height = 512;
    let g = c.getContext("2d");
    for (let i = 0; i < 512; i++)
      for (let j = 0; j < 512; j++) {
        let n =
          130 +
          random() * 105 +
          (wood ? 22 * sin(j * 0.8 + sin(i * 0.03) + sin(j * 0.09) * 4) : 0);
        if (
          wood
            ? j % 64 < 3
            : j % 64 < 3 || (i + Math.floor(j / 64) * 64) % 128 < 3
        )
          n *= 0.34;
        g.fillStyle = "rgb(" + n + "," + n + "," + n + ")";
        g.fillRect(i, j, 1, 1);
      }
    let map = new T.CanvasTexture(c);
    map.wrapS = map.wrapT = T.RepeatWrapping;
    return map;
  }
  let timber = texture(true),
    stone = texture(false);
  stone.repeat.set(4, 2);
  const wood = mat(0x80401e, {
      map: timber,
      bumpMap: timber,
      bumpScale: 0.016,
      side: T.DoubleSide,
    }),
    rail = mat(0x452316),
    brick = mat(0x707277, { map: stone, bumpMap: stone, bumpScale: 0.05 }),
    black = mat(0x10121b, { side: T.DoubleSide }),
    rock = mat(0x58565a),
    ground = mat(0x87969c);
  const sky = mesh(
    scene,
    new T.SphereGeometry(260, 48, 32),
    shader(basicVertex, skyFrag, { side: T.BackSide, depthWrite: false }),
  );
  sky.renderOrder = -10;
  scene.fog = new T.FogExp2(0x7090af, 0.019);
  const sun = add(scene, new T.DirectionalLight(0xc3ddff, 1.45), 6, 10, -7),
    ambient = add(scene, new T.HemisphereLight(0xa0caff, 0x514960, 1.18));
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -12,
    right: 12,
    top: 12,
    bottom: -12,
    far: 45,
  });
  sun.shadow.bias = -0.0004;
  const water = mesh(
    scene,
    new T.PlaneGeometry(145, 172),
    shader(basicVertex, waterFrag),
    0,
    0,
    -65,
  );
  water.rotation.x = -PI / 2;
  let glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  let gc = glowCanvas.getContext("2d"),
    halo = gc.createRadialGradient(64, 64, 0, 64, 64, 64);
  ["#fff", "#ffa34199", "#ff60002a", "#ff600000"].forEach((c, i) =>
    halo.addColorStop([0, 0.12, 0.44, 1][i], c),
  );
  gc.fillStyle = halo;
  gc.fillRect(0, 0, 128, 128);
  let sprite = new T.SpriteMaterial({
    map: new T.CanvasTexture(glowCanvas),
    blending: T.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    toneMapped: false,
  });
  function lantern(a, x, y, z, size) {
    let l = group(a, x, y, z);
    l.scale.setScalar(size);
    cyl(
      l,
      new T.MeshBasicMaterial({ color: 0xffd479, toneMapped: false }),
      0.092,
      0.092,
      0.26,
    );
    for (let s of [-1, 1]) {
      cyl(l, rail, 0.12, 0.12, 0.037, 0, s * 0.145, 0);
      box(l, rail, 0.012, 0.3, 0.012, s * 0.067, 0, 0.066);
    }
    add(l, new T.Sprite(sprite)).scale.setScalar(1.7);
    return l;
  }
  const path = (z) => 5 * sin(z * 0.051) + 2 * sin(z * 0.102),
    period = (2 * PI) / 0.051;
  const valley = group(scene),
    span = group(valley, path(41), 0, -41);
  let shape = new T.Shape();
  shape.moveTo(-11, -1);
  shape.lineTo(-6, -1);
  for (let i = 0; i <= 80; i++) {
    let u = (PI * i) / 80;
    shape.lineTo(-6 * cos(u), 3.9 * sin(u));
  }
  shape.lineTo(6, -1);
  shape.lineTo(11, -1);
  const deck = (x) => 4.58 - 0.026 * x * x;
  for (let x = 11; x >= -11; x -= 0.25) shape.lineTo(x, deck(x));
  let masonry = new T.ExtrudeGeometry(shape, {
    depth: 2,
    bevelSize: 0.04,
    bevelThickness: 0.04,
    bevelSegments: 2,
  });
  let uv = masonry.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) * 0.16, uv.getY(i) * 0.26);
  mesh(span, masonry, brick, 0, 0, -1);
  for (let s of [-1, 1]) {
    for (let i = -10; i <= 10; i++) {
      box(span, rail, 0.125, 1.1, 0.125, i, deck(i) + 0.49, s);
      if (i < 10)
        for (let h of [0.54, 1])
          line(
            box(span, wood, 0.115, 1, 0.12),
            V(i, deck(i) + h, s),
            V(i + 1, deck(i + 1) + h, s),
          );
      if (i % 4 === 0 && s === 1) {
        lantern(span, i, deck(i) + 1.39, s, 2.15);
        add(span, new T.PointLight(0xff7923, 5, 4), i, deck(i) + 1, s + 0.4);
      }
    }
    for (let i = 0; i < 35; i++) {
      let u = (PI * (i + 0.5)) / 35;
      box(
        span,
        brick,
        0.52,
        0.4,
        0.16,
        -6.2 * cos(u),
        4.08 * sin(u),
        s,
      ).rotation.z = Math.atan2(4.08 * cos(u), 6.2 * sin(u));
    }
  }
  let roots = [],
    stones = new T.InstancedMesh(new T.DodecahedronGeometry(1, 1), rock, 1050),
    dummy = new T.Object3D();
  valley.add(stones);
  stones.receiveShadow = true;
  for (let s of [-1, 1]) {
    let geo = new T.PlaneGeometry(1, 1, 50, 420),
      pos = geo.attributes.position;
    function land(d, z) {
      return (
        -0.18 +
        Math.sqrt(d) * 0.53 +
        0.11 * sin(z * 1.6 + d) +
        0.26 * sin(0.38 * z + d * 0.4) * Math.min(d, 1) +
        1.6 * Math.exp(-((z - 41) ** 2) / 16) * Math.min(1, d * 0.55)
      );
    }
    for (let i = 0; i < pos.count; i++) {
      let z = (pos.getY(i) + 0.5) * period * 1.65 - 24,
        d = (pos.getX(i) + 0.5) ** 2 * 75;
      pos.setXYZ(i, path(z) + s * (5.6 + d), land(d, z), -z);
    }
    geo.computeVertexNormals();
    ground.side = T.DoubleSide;
    mesh(valley, geo, ground);
    for (let i = 0; i < 525; i++) {
      let z = random() * period * 1.65 - 24,
        d = random() ** 2 * 2.6,
        r = 0.07 + random() ** 4 * 0.72;
      dummy.position.set(path(z) + s * (5.4 + d), land(d, z), -z);
      dummy.rotation.set(random(), random(), random());
      dummy.scale.set(r, r * 0.64, r * 0.84);
      dummy.updateMatrix();
      stones.setMatrixAt(i + (s === 1 ? 525 : 0), dummy.matrix);
    }
    for (let i = 0; i < 64000; i++) {
      let z = random() * period * 1.65 - 22,
        d = 0.38 + random() ** 1.6 * 8;
      roots.push(path(z) + s * (5.6 + d), land(d, z) - 0.035, -z);
    }
  }
  const attr = (values, n) => new T.Float32BufferAttribute(values, n);
  let blades = new T.InstancedBufferGeometry();
  blades.setAttribute(
    "position",
    attr(
      [-0.025, 0, 0, 0.025, 0, 0, -0.015, 0.52, 0, 0.015, 0.52, 0, 0, 1, 0],
      3,
    ),
  );
  blades.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  blades.setAttribute(
    "root",
    new T.InstancedBufferAttribute(new Float32Array(roots), 3),
  );
  mesh(
    scene,
    blades,
    shader(grassVertex, grassFrag, { side: T.DoubleSide }),
  ).frustumCulled = false;
  let weatherGeo = new T.BufferGeometry(),
    dots = [],
    seeds = [];
  for (let i = 0; i < 6500; i++) {
    dots.push(random() * 38 - 19, random() * 13, 9 - random() * 37);
    seeds.push(random());
  }
  weatherGeo.setAttribute("position", attr(dots, 3));
  weatherGeo.setAttribute("seed", attr(seeds, 1));
  let weather = add(
    scene,
    new T.Points(
      weatherGeo,
      shader(flakesVertex, flakesFrag, {
        transparent: true,
        depthWrite: false,
      }),
    ),
  );
  weather.frustumCulled = false;

  const next = span.clone();
  next.position.z -= period;
  valley.add(next);
  const boat = group(scene);
  for (let s of [-1, 1]) {
    let g = new T.PlaneGeometry(1, 1, 64, 8),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let u = p.getX(i) * 2,
        h = p.getY(i) + 0.5;
      p.setXYZ(
        i,
        s * (0.36 + 0.18 * h) * (1 - u * u),
        -0.17 + 0.48 * h + 0.24 * u ** 4,
        2.22 * u,
      );
    }
    g.computeVertexNormals();
    mesh(boat, g, wood);
    let points = [];
    for (let u = -1; u <= 1.001; u += 0.05)
      points.push(V(s * 0.54 * (1 - u * u), 0.31 + 0.24 * u ** 4, 2.22 * u));
    mesh(
      boat,
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 50, 0.041, 8, false),
      rail,
    );
  }
  for (let i = -9; i <= 9; i++)
    box(
      boat,
      wood,
      0.923 * (1 - (i / 10) ** 2),
      0.06,
      0.194,
      0,
      0.078 + 0.12 * (i / 10) ** 4,
      i * 0.196,
    );
  for (let z of [-1.2, 1.2]) box(boat, wood, 0.74, 0.072, 0.24, 0, 0.28, z);
  lantern(boat, -0.23, 0.48, 1.2, 1.18);
  let flame = add(boat, new T.PointLight(0xff771e, 2.5, 3), -0.22, 0.59, 1.16);
  let person = group(boat, 0, 0.12, -0.27);
  const robeGeo = new T.CylinderGeometry(1, 1, 1, 100, 40, true),
    rp = robeGeo.attributes.position,
    base = rp.array.slice();
  function dress(t) {
    for (let i = 0; i < rp.count; i++) {
      let x = base[i * 3],
        z = base[i * 3 + 2],
        h = base[i * 3 + 1] + 0.5,
        a = Math.atan2(z, x);
      let r =
        0.174 +
        0.158 * (1 - h) ** 3 +
        0.063 * Math.exp(-((h - 0.91) ** 2) * 160) +
        0.018 * sin(17 * a + 2 * h + sin(t + a) * (1 - h)) +
        0.016 * sin(9 * a - h);
      rp.setXYZ(
        i,
        r * x + 0.045 * (1 - h) ** 2 * sin(t * 1.8 + h),
        1.46 * h + 0.027 * sin(a * 7) * (1 - h),
        r * z * 0.81,
      );
    }
    rp.needsUpdate = true;
    robeGeo.computeVertexNormals();
  }
  mesh(person, robeGeo, black);
  cyl(person, rail, 0.19, 0.19, 0.095, 0, 0.88, 0);
  mesh(person, new T.SphereGeometry(0.16, 30, 24), black, 0, 1.53, 0);
  let hat = group(person, 0, 1.64, 0);
  hat.rotation.x = -0.09;
  cyl(
    hat,
    mat(0xbf965d, {
      map: timber,
      bumpMap: timber,
      bumpScale: 0.04,
      side: T.DoubleSide,
    }),
    0.023,
    0.425,
    0.245,
    0,
    0.116,
    0,
  );
  cyl(hat, mat(0xb60f15), 0.347, 0.39, 0.026, 0, 0.032, 0);
  cyl(hat, rail, 0.425, 0.425, 0.012);
  let shaft = cyl(boat, wood, 0.022, 0.024, 1),
    blade = box(boat, wood, 0.156, 1, 0.033);
  let arms = [-1, 1].map((s) => [
    s,
    cyl(boat, black, 0.105, 0.128, 1),
    cyl(boat, black, 0.064, 0.112, 1),
    mesh(boat, new T.SphereGeometry(0.059), rail),
  ]);
  let drops = Array.from({ length: 14 }, () =>
    mesh(
      boat,
      new T.SphereGeometry(0.012, 5, 4),
      new T.MeshBasicMaterial({ color: 0xbcd9ed }),
    ),
  );
  function row(t) {
    let a = 2.04 * t,
      b = sin(a),
      c = cos(a),
      tip = V(0.92 + 0.15 * c, 0.01 - 0.35 * b, 0.17 - 1.03 * c),
      grip = V(-0.12 + 0.13 * b, 1.61 - 0.14 * b, -0.5 + 0.24 * c);
    line(shaft, tip, grip);
    line(blade, tip, tip.clone().lerp(grip, 0.23));
    person.rotation.y = 0.27 * c;
    person.rotation.x = -0.075 - 0.055 * c;
    hat.rotation.z = 0.04 * b;
    dress(t);
    for (let [s, upper, lower, hand] of arms) {
      let shoulder = V(0.182 * s, 1.44, -0.055).applyMatrix4(person.matrix),
        h = grip.clone().lerp(tip, s > 0 ? 0.37 : 0.085);
      let elbow = shoulder
        .clone()
        .lerp(h, 0.5)
        .add(V(0.136 * s, -0.19, 0.1));
      line(upper, shoulder, elbow);
      line(lower, elbow, h);
      hand.position.copy(h);
    }
    U.pulse.value = Math.max(0, b);
    drops.forEach((d, i) => {
      d.visible = b > 0;
      d.position.set(
        tip.x + 0.16 * sin(i * 7) * b,
        0.02 + 0.12 * b * (1 + sin(i * 18 + a * 4)),
        tip.z + 0.18 * cos(i) * b,
      );
    });
    boat.updateMatrixWorld();
    let hit = boat.localToWorld(tip);
    U.paddlePos.value.set(hit.x, hit.z);
  }
  const palettes = {
    Night: [0x7297b7, 0x030c21, 0xfff3d7, 0xa8cafa, 0xadcfff, 0],
    Sunset: [0xf6a369, 0x321d43, 0xffb85e, 0xff9660, 0xffcfad, 0.77],
    Dawn: [0xf2c5a2, 0x315a80, 0xffedb2, 0xffdeb2, 0xdceeff, 1],
  };
  let quality = innerWidth < 700 ? 0.82 : 1,
    last = 0,
    frames = 0,
    since = 0,
    elapsed = 0,
    rendered = 0,
    lighting,
    dirty = true,
    t = 0,
    travel = 0,
    offset = -0.74,
    speed = 0.28,
    velocity = 0,
    follow = 0,
    turn = 0;
  function resize() {
    dirty = true;
    let w = innerWidth,
      h = innerHeight,
      d = Math.min(devicePixelRatio, 1.5, 1950 / w) * quality;
    R.setSize(Math.round(w * d), Math.round(h * d), false);
    U.resolution.value.set(canvas.width, canvas.height);
    target.setSize(
      Math.round(canvas.width * 0.42),
      Math.round(canvas.height * 0.42),
    );
    camera.aspect = w / h;
    camera.fov = w < h ? 55 : 45;
    camera.updateProjectionMatrix();
    U.scaleX.value = Math.min(1.65, w / h);
  }
  resize();
  addEventListener("resize", resize);
  function frame(ms) {
    requestAnimationFrame(frame);
    const free = body.classList.contains("free");
    const changed = lighting !== state.time + state.weather;
    if (rendered && (dialog.open || (reduced && !free && !changed && !dirty))) {
      last = since = ms;
      frames = 0;
      return;
    }
    if (!rendered) last = since = ms;
    let dt = Math.min(0.065, (ms - last) * 0.001),
      ease = reduced ? 1 : 1 - Math.exp(-dt * 1.7);
    last = ms;
    if (++frames >= 32) {
      let fps = (frames * 1000) / (ms - since);
      frames = 0;
      since = ms;
      let nextQuality = Math.max(
        0.63,
        Math.min(1, quality + (fps < 40 ? -0.1 : fps > 57 ? 0.05 : 0)),
      );
      if (nextQuality !== quality) {
        quality = nextQuality;
        resize();
      }
    }
    let f = reduced ? 1 : Math.min(1, (elapsed += dt) / 4),
      flight = 1 - f * f * (3 - 2 * f);
    let key = (a, b) => Number(!!(state.keys[a] || state.keys[b]));
    let x = clamp(key("d", "arrowright") - key("a", "arrowleft") + state.x),
      y = clamp(key("w", "arrowup") - key("s", "arrowdown") + state.y);
    let active = !reduced || free;
    if (!free) { speed = 0.28; velocity = 0; }
    t += active ? dt : 0;
    U.t.value = t;
    speed += (0.28 + (y > 0 ? 3.8 : 1.7) * y - speed) * ease;
    velocity += (x * 1.52 - velocity) * ease;
    offset = clamp((offset + velocity * dt) / 3.55) * 3.55;
    turn += (-0.29 * velocity - 0.11 * cos(travel * 0.051) - turn) * ease;
    if (active) travel = ((travel + speed * dt + period + 16) % period) - 16;
    next.visible = travel > 48;
    valley.position.z = U.travel.value = travel;
    let center = path(travel),
      bx = center + offset;
    boat.position.set(bx, 0.016 * sin(t * 1.7), 0);
    boat.rotation.set(0.012 * cos(t), turn, 0.026 * sin(t * 1.9));
    U.boatPos.value.set(bx, 0);
    U.turn.value = turn;
    row(t);
    flame.intensity = 2.15 + 0.13 * sin(t * 13);
    const [h, z, l, s, a, d] = palettes[state.time];
    for (let [key, v] of [
      ["day", d],
      ["snow", +(state.weather === "Snow")],
      ["rain", +(state.weather === "Rain")],
    ])
      U[key].value += (v - U[key].value) * ease;
    let rain = U.rain.value,
      snow = U.snow.value;
    U.horizon.value.lerp(rgb(h).multiplyScalar(1 - rain * 0.32), ease);
    U.zenith.value.lerp(rgb(z), ease);
    U.lightColor.value.lerp(rgb(l).multiplyScalar(1 - rain * 0.14), ease);
    sun.color.lerp(color(s), ease);
    ambient.color.lerp(color(a), ease);
    sun.intensity = 1.25 + U.day.value * 1.85 - rain * 0.6;
    ground.color.copy(color(0x626334)).lerp(color(0xb5c5d4), snow);
    rock.color.copy(color(0x454144)).lerp(color(0x96acc4), snow);
    rock.roughness = 0.92 - rain * 0.61;
    scene.fog.color.copy(U.horizon.value).convertSRGBToLinear();
    scene.fog.density = 0.012 + snow * 0.005 + rain * 0.012;
    weather.visible = snow + rain > 0.005;
    mix(t, rain, U.pulse.value ** 5);
    follow += (bx - follow) * (1 - Math.exp(-dt * 2.7));
    let side = Math.min(1, camera.aspect * 0.72);
    camera.position.set(
      follow + 1.55 * side + flight * 2,
      1.56 + flight * 5.4 + 0.016 * sin(t),
      7.1 + flight * 9,
    );
    camera.lookAt(follow + 0.76 * side, 1.94 + flight * 1.3, 0);
    sky.position.copy(camera.position);
    weather.position.set(follow, 0, flight * 9);
    R.shadowMap.needsUpdate = rendered < 30 || changed;
    lighting = state.time + state.weather;
    if (!reduced && !dialog.open && (dirty || rendered % 2 === 0)) {
      ref.copy(camera);
      ref.position.y *= -1;
      ref.up.set(0, -1, 0);
      ref.lookAt(follow + 0.76 * side, -1.94 - flight * 1.3, 0);
      water.visible = weather.visible = false;
      R.setRenderTarget(target);
      R.render(scene, ref);
      R.setRenderTarget(null);
      water.visible = true;
      weather.visible = snow + rain > 0.005;
    }
    dirty = dialog.open;
    R.render(scene, camera);
    if (++rendered === 1) {
      progress();
      reveal();
    }
  }
  requestAnimationFrame(frame);
}
