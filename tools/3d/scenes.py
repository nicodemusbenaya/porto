"""3D assets for the portfolio, modelled in code and rendered with Cycles.

  python scenes.py <scene|all> [--size 1000] [--samples 96] [--out DIR] [--yaw DEG]
"""
import argparse, math, os, sys
import bpy
from mathutils import Vector

P = argparse.ArgumentParser()
P.add_argument('scene'); P.add_argument('--size', type=int, default=1000)
P.add_argument('--samples', type=int, default=96); P.add_argument('--out', default='out')
P.add_argument('--yaw', type=float, nargs='*', default=None)
A = P.parse_args()

HEX = dict(yellow='#ffc21a', amber='#f59a0b', coral='#ff5b45', red='#e23b2e', blue='#2456d6', sky='#6aa8ff',
           navy='#17276b', mint='#4cc79a', green='#1f9d63', leaf='#2fae6a', white='#fbfaf5', cream='#fff0cf',
           ink='#1e1d1a', grey='#8d929c', road='#4a4e59', lilac='#9d84f0', plum='#5b3fc4', pink='#ff9fb0',
           bronze='#c9763a', silver='#c3cad3', gold='#f5b921', wood='#a8653a', glass='#bfe3ff')

def lin(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def mat(name, rough=.38, metal=0, coat=.25, emit=0, trans=0):
    key = f'{name}{rough}{metal}{coat}{emit}{trans}'
    if key in bpy.data.materials: return bpy.data.materials[key]
    m = bpy.data.materials.new(key); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(HEX[name])
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .15
    b.inputs['Transmission Weight'].default_value = trans
    if emit:
        b.inputs['Emission Color'].default_value = lin(HEX[name]); b.inputs['Emission Strength'].default_value = emit
    return m

ROOT = None
def fin(o, m, bevel=0, smooth=True, seg=5):
    o.data.materials.append(m if not isinstance(m, str) else mat(m))
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'
        b.angle_limit = math.radians(40)
    if smooth and o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
        if bevel:
            w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = False
    if o.parent is None: o.parent = ROOT
    return o

def rot(o, r):
    o.rotation_euler = [math.radians(a) for a in r]; return o

def box(x, y, z, sx, sy, sz, m, bevel=.06, r=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object
    o.data.transform(__import__('mathutils').Matrix.Diagonal((sx, sy, sz, 1)))
    return rot(fin(o, m, min(bevel, min(sx, sy, sz) * .49)), r)

def cyl(x, y, z, rad, h, m, bevel=.05, r=(0, 0, 0), top=None):
    if top is None: bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=rad, depth=h, location=(x, y, z))
    else: bpy.ops.mesh.primitive_cone_add(vertices=96, radius1=rad, radius2=top, depth=h, location=(x, y, z))
    return rot(fin(bpy.context.object, m, bevel), r)

def ball(x, y, z, rad, m, s=(1, 1, 1), r=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=rad, location=(x, y, z))
    o = bpy.context.object; o.scale = s; return rot(fin(o, m), r)

def ring(x, y, z, R, rad, m, r=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=rad, major_segments=96, minor_segments=24, location=(x, y, z))
    return rot(fin(bpy.context.object, m), r)

def tube(pts, rad, m, closed=False):
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = rad; c.bevel_resolution = 8
    c.resolution_u = 16; c.use_fill_caps = True
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = closed
    for b, p in zip(s.bezier_points, pts):
        b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o); fin(o, m, smooth=False)
    for p in (pts[0], pts[-1]):
        if not closed: ball(*p, rad * .995, m)
    return o

def plate(pts, depth, m, loc=(0, 0, 0), r=(0, 0, 0), bevel=.04):
    """Extruded 2D outline standing in the XZ plane."""
    c = bpy.data.curves.new('p', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'
    c.extrude = depth / 2; c.bevel_depth = bevel; c.bevel_resolution = 5; c.offset = -bevel
    s = c.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = True
    for q, p in zip(s.points, pts): q.co = (*p, 0, 1)
    o = bpy.data.objects.new('p', c); bpy.context.collection.objects.link(o); o.location = loc
    fin(o, m, smooth=False); return rot(o, (90 + r[0], r[1], r[2]))

def lathe(prof, m, loc=(0, 0, 0), s=(1, 1, 1), r=(0, 0, 0), n=72):
    # smooth the profile with a Catmull-Rom spline so silhouettes stay round
    p = [prof[0], *prof, prof[-1]]; fine = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for k in range(8):
            t = k / 8
            fine.append(tuple(max(0, .5 * (2*b[i] + (c[i]-a[i])*t + (2*a[i]-5*b[i]+4*c[i]-d[i])*t*t + (3*b[i]-a[i]-3*c[i]+d[i])*t**3)) for i in (0, 1)))
    prof = fine + [prof[-1]]
    v, f = [], []
    for rad, z in prof:
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((rad * math.cos(a), rad * math.sin(a), z))
    for j in range(len(prof) - 1):
        for i in range(n):
            f.append((j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i))
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new('l', me); bpy.context.collection.objects.link(o); o.location = loc; o.scale = s
    return rot(fin(o, m), r)

BOLT = [(.10, .5), (-.28, -.06), (-.03, -.06), (-.12, -.5), (.28, .1), (.04, .1), (.2, .5)]
def scaled(pts, k): return [(x * k, y * k) for x, y in pts]

# ---------------------------------------------------------------- scenes
def byte(pose='wave'):
    """The mascot: a stack of database discs with a face, sneakers and a plug for a tail."""
    y = mat('yellow', .32, coat=.5)
    for i, z in enumerate((.98, 1.52)):
        cyl(0, 0, z, 1.0, .46, y, .13); cyl(0, 0, z + .27, .9, .16, 'amber', .02)
    cyl(0, 0, 2.4, 1.06, 1.14, y, .2)
    cyl(0, 0, .8, .8, .2, 'amber', .03)
    # face
    def on(a, z, r=1.06): a = math.radians(a); return (r * math.sin(a), -r * math.cos(a), z)
    for s in (-1, 1):
        x, yy, z = on(20 * s, 2.52); ball(x, yy, z, .165, mat('ink', .12, coat=1), (.8, .4, 1.15), (0, 0, 20 * s))
        x, yy, z = on(20 * s - 3, 2.6, 1.125); ball(x, yy, z, .05, mat('white', .2, emit=.6), (1, .5, 1))
        x, yy, z = on(39 * s, 2.29, 1.05); ball(x, yy, z, .15, 'coral', (1, .25, .62), (0, 0, 39 * s))
    if pose == 'wave':
        bpy_mouth = [on(a, 2.34 - .1 * math.cos(math.radians(a * 7.5)), 1.065) for a in (-11, -6, 0, 6, 11)]
        tube(bpy_mouth, .035, 'ink')
    else:
        x, yy, z = on(0, 2.27, 1.02); ball(x, yy, z, .17, 'ink', (1, .35, .85)); ball(x, yy - .035, z - .07, .1, 'coral', (1, .35, .55))
    # bolt antenna
    tube([(0, 0, 2.95), (0, 0, 3.2)], .05, 'ink')
    plate(scaled(BOLT, .85), .16, mat('coral', .3, coat=.6), (0, 0, 3.58), (0, 8, 0), .04)
    # legs and sneakers
    for s in (-1, 1):
        cyl(.42 * s, 0, .5, .17, .6, 'ink', .04)
        ball(.44 * s, -.16, .23, .34, 'coral', (.85, 1.25, .66), (0, 0, 10 * s))
        box(.44 * s, -.17, .06, .56, .84, .13, 'white', .06, (0, 0, 10 * s))
        for k in (0, 1): box(.45 * s, -.33 - .11 * k, .425 - .05 * k, .26, .045, .04, 'white', .02, (24, 0, 10 * s))
    # arms
    if pose == 'wave':
        tube([(-.95, -.05, 1.75), (-1.4, -.2, 1.9), (-1.58, -.3, 2.5)], .13, y); ball(-1.6, -.3, 2.62, .24, 'white')
        ball(-1.42, -.36, 2.56, .1, 'white', (1.2, 1, .9))
        tube([(.95, -.1, 1.65), (1.35, -.4, 1.35), (1.3, -.85, 1.5)], .13, y); ball(1.28, -.95, 1.52, .22, 'white')
        # a small bar chart held on the palm
        box(1.3, -1.02, 1.78, .84, .46, .1, 'white', .05)
        for k, (h, c) in enumerate(((.3, 'mint'), (.52, 'sky'), (.8, 'coral'))): box(1.04 + .26 * k, -1.02, 1.83 + h / 2, .19, .24, h, c, .05)
    else:
        for s in (-1, 1):
            tube([(.95 * s, -.05, 1.8), (1.4 * s, -.15, 2.1), (1.5 * s, -.2, 2.8)], .13, y); ball(1.5 * s, -.2, 2.94, .24, 'white')
            ball(1.33 * s, -.27, 2.87, .1, 'white', (1.2, 1, .9))
    # plug tail
    tube([(0, .9, 1.0), (.5, 1.5, .5), (1.4, 1.2, .16), (1.95, .45, .2), (2.05, -.1, .5)], .075, 'ink')
    cyl(2.07, -.17, .68, .17, .36, 'white', .06, (8, 4, 0))
    for d in (-.07, .07): cyl(2.09 + d, -.2, .95, .03, .26, mat('silver', .25, 1), .01, (8, 4, 0))
    return dict(at=(.12, 0, 1.85), dist=13.2, h=1.1)

def base(m, w=3.3, d=2.7): box(0, 0, -.14, w, d, .28, m, .12)

def hygiene():
    base('white')
    # QR stand (a decorative pattern, not a real code)
    box(-.55, .35, 1.3, 1.75, .2, 2.2, 'blue', .1, (-6, 0, 8)); box(-.55, .4, .1, 1.3, .7, .16, 'navy', .06, (0, 0, 8))
    e = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(e); e.parent = ROOT
    e.location = (-.55, .35, 1.3); rot(e, (-6, 0, 8))
    def put(o): o.parent = e; return o
    put(box(0, -.11, .14, 1.42, .06, 1.42, 'white', .03))
    pat = ["1110111", "1010101", "1110111", "0101010", "1110110", "1010011", "1110101"]
    for j, row in enumerate(pat):
        for i, c in enumerate(row):
            if c == '1': put(box((i - 3) * .18, -.15, .14 + (3 - j) * .18, .165, .05, .165, 'ink', .02))
    put(box(0, -.12, -.83, .8, .05, .12, 'white', .02))
    # spray bottle
    lathe([(0, 0), (.36, 0), (.42, .06), (.42, .75), (.36, .98), (.17, 1.16), (.17, 1.3), (0, 1.3)], mat('mint', .2, coat=.8), (.98, -.35, 0))
    cyl(.98, -.35, .5, .428, .42, 'white', .01); plate(scaled(BOLT, .01), .01, 'white')
    ball(.98, -.785, .5, .11, 'blue', (1, .25, 1.2))
    cyl(.98, -.35, 1.36, .2, .16, 'coral', .04); box(.88, -.35, 1.56, .62, .26, .28, 'coral', .09)
    cyl(.52, -.35, 1.58, .07, .14, 'white', .02, (0, 90, 0)); box(.66, -.35, 1.3, .08, .14, .34, 'coral', .035, (0, 22, 0))
    # sponge and bubbles
    box(-.35, -.85, .17, .85, .5, .32, 'yellow', .1, (0, 0, -10)); box(-.35, -.85, .37, .85, .5, .1, 'mint', .04, (0, 0, -10))
    for x, yy, z, r in ((.15, -.98, .5, .13), (-.05, -.75, .62, .19), (.28, -.72, .72, .1), (.3, -.5, 1.98, .09), (.12, -.5, 2.18, .13)): ball(x, yy, z, r, mat('white', .1, coat=1))
    return dict(at=(0, 0, 1.05), dist=11, h=2.5, yaw=24)

def matching():
    base('white')
    # certificate behind
    box(.62, .55, 1.25, 1.7, .12, 2.1, 'cream', .06, (-8, 0, -10)); 
    for k, w in enumerate((1.1, .9, 1.0)): box(.66, .40 - .03 * k, 1.95 - .22 * k, w, .06, .09, 'gold' if k == 0 else 'lilac', .03, (-8, 0, -10))
    # staff badge
    e = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(e); e.parent = ROOT; e.location = (-.55, -.2, 1.2); rot(e, (-6, 0, 12))
    def put(o): o.parent = e; return o
    put(box(0, 0, 0, 1.45, .16, 2.0, 'plum', .12)); put(box(0, -.08, -.1, 1.24, .08, 1.62, 'white', .06))
    put(ball(0, -.16, .32, .25, 'yellow', (1, .5, 1))); put(ball(0, -.12, -.12, .4, 'blue', (1, .32, .55)))
    for k, w in enumerate((.86, .6)): put(box(0, -.13, -.5 - .2 * k, w, .06, .1, 'lilac', .03))
    put(box(0, -.02, 1.02, .42, .2, .16, mat('silver', .25, 1), .05))
    tubep = tube([(-.62, -.1, 2.3), (-1.0, .1, 2.75), (-.5, .3, 3.0), (-.1, .1, 2.7), (-.48, -.08, 2.3)], .05, 'coral')
    # link: tick medal
    cyl(.5, -.75, .62, .56, .2, mat('green', .3, coat=.6), .08, (84, 0, -8)); cyl(.5, -.79, .62, .45, .2, 'mint', .04, (84, 0, -8))
    tube([(.27, -.92, .6), (.44, -.95, .42), (.76, -.92, .84)], .075, 'white')
    # magnifier
    ring(1.28, -.55, 1.55, .42, .075, 'ink', (80, 0, -14)); cyl(1.28, -.55, 1.55, .4, .03, mat('glass', .02, trans=.85, coat=1), 0, (80, 0, -14))
    tube([(1.5, -.55, 1.17), (1.72, -.5, .62)], .1, 'coral')
    return dict(at=(0, 0, 1.3), dist=11.8, h=2.2, yaw=14)

def infratrack():
    base('leaf'); box(0, 0, .04, 3.3, 1.65, .14, 'road', .03)
    for x in (-1.2, -.35, .5, 1.3): box(x, 0, .12, .42, .1, .03, 'yellow', .01)
    for s in (-1, 1): box(0, .74 * s, .118, 3.28, .06, .02, 'white', .008)
    # pothole
    pts = [((.52 + .09 * math.sin(3 * a + 1) + .05 * math.sin(5 * a)) * math.cos(a) * 1.15, (.36 + .05 * math.sin(4 * a)) * math.sin(a)) for a in [i * math.tau / 40 for i in range(40)]]
    o = plate(pts, .02, 'ink', (-.2, -.28, .125), (-90, 0, 0), .004); o2 = plate(scaled(pts, 1.18), .015, 'grey', (-.2, -.28, .115), (-90, 0, 0), .004)
    for x, yy, r in ((.5, -.5, .07), (.42, -.12, .05), (-.88, -.45, .08), (-.75, -.05, .05), (.1, -.72, .055)): ball(x, yy, .15, r, 'grey', (1, .8, .7))
    # pin
    lathe([(0, 0), (.05, .06), (.2, .42), (.44, .85), (.56, 1.15), (.58, 1.35), (.52, 1.6), (.36, 1.8), (.16, 1.9), (0, 1.92)], mat('coral', .25, coat=.8), (-.2, -.28, .3))
    ball(-.38, -.76, 1.6, .24, 'white', (1, .4, 1), (0, 0, -22))
    # cone
    for x, yy, k in ((1.12, -.42, 1), (-1.25, .42, .8)):
        box(x, yy, .15, .62 * k, .62 * k, .09, 'amber', .03); cyl(x, yy, .15 + .42 * k, .23 * k, .8 * k, 'amber', .03, top=.05 * k)
        cyl(x, yy, .15 + .4 * k, .185 * k, .18 * k, 'white', .005, top=.145 * k)
    # trees
    for x, yy, k in ((.75, 1.08, 1), (-.55, 1.1, .75), (1.38, 1.05, .6)):
        cyl(x, yy, .2 * k, .07 * k, .5 * k, 'wood', .01); ball(x, yy, .72 * k, .36 * k, 'green'); ball(x + .17 * k, yy - .1, .55 * k, .22 * k, 'green')
    return dict(at=(0, 0, .85), dist=10.8, h=4.2, yaw=26)

def karhutla():
    base('green')
    def pine(x, yy, k, c):
        cyl(x, yy, .2 * k, .11 * k, .5 * k, 'wood', .02)
        for i, (r, z) in enumerate(((.62, .65), (.5, 1.08), (.36, 1.48))): cyl(x, yy, z * k, r * k, .62 * k, c, .07 * k, top=.1 * k)
    pine(-1.05, .55, 1.05, 'leaf'); pine(-.2, .85, 1.25, 'leaf'); pine(1.2, .75, .85, 'leaf')
    fl = [(0, 0), (.25, .03), (.43, .2), (.47, .42), (.39, .7), (.24, .98), (.1, 1.24), (0, 1.42)]
    lathe(fl, mat('red', .3, emit=.25), (.35, -.1, 0), (1.15, .95, 1.25)); 
    lathe(fl, mat('amber', .3, emit=.3), (.3, -.38, 0), (.8, .62, .85)); lathe(fl, mat('yellow', .3, emit=.4), (.3, -.62, 0), (.48, .36, .5))
    lathe(fl, mat('red', .3, emit=.25), (.92, -.2, 0), (.6, .55, .62)); lathe(fl, mat('amber', .3, emit=.3), (-.28, -.25, 0), (.5, .5, .5))
    # comment bubbles, one unhappy, one happy
    def bubble(x, yy, z, c, happy, k, tail):
        box(x, yy, z, 1.05 * k, .26, .78 * k, c, .13); 
        plate([(-.16 * k, .1), (.16 * k, .1), (.2 * k * tail, -.24 * k)], .14, c, (x + .2 * k * tail, yy, z - .44 * k), bevel=.02)
        for s in (-1, 1): ball(x + .18 * s * k, yy - .14, z + .1 * k, .065 * k, 'ink', (1, .5, 1.15))
        d = -1 if happy else 1
        tube([(x - .17 * k, yy - .14, z - .13 * k - .03 * d), (x, yy - .14, z - .13 * k + .06 * d), (x + .17 * k, yy - .14, z - .13 * k - .03 * d)], .03 * k, 'ink')
    bubble(1.02, -.35, 1.95, mat('white', .3), False, 1, -1); bubble(-.95, -.62, 1.5, mat('sky', .3), True, .85, 1)
    return dict(at=(0, 0, 1.15), dist=11, h=2.6, yaw=10)

def taxi():
    for r, z, c in ((1.95, -.15, 'bronze'), (1.7, .2, 'silver'), (1.45, .55, 'gold')): cyl(0, 0, z, r, .3, mat(c, .28, .85), .09)
    e = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(e); e.parent = ROOT; e.location = (0, 0, .7); e.scale = (.98,) * 3
    def put(o): o.parent = e; return o
    y = mat('yellow', .22, coat=1)
    put(box(0, 0, .5, 2.3, 1.08, .5, y, .19)); put(box(.08, 0, .94, 1.28, .94, .56, y, .2))
    g = mat('navy', .08, coat=1)
    put(box(.08, 0, .96, 1.0, .97, .32, g, .1)); put(box(.08, 0, .96, 1.31, .72, .32, g, .1)); put(box(.08, 0, .95, .09, .985, .4, y, .02))
    for x in (-.72, .74):
        for s in (-1, 1):
            put(cyl(x, .5 * s, .26, .27, .2, 'ink', .06, (90, 0, 0))); put(cyl(x, .57 * s, .26, .14, .12, mat('silver', .25, .9), .03, (90, 0, 0)))
    for k in range(12):
        for s in (-1, 1):
            put(box(-.72 + k * .125, .54 * s, .56 + (.03 if k % 2 else -.03), .062, .02, .06, 'ink', .003))
    for s in (-1, 1):
        put(ball(-1.13, .33 * s, .56, .11, mat('white', .1, emit=.8), (.5, 1, 1))); put(ball(1.13, .36 * s, .56, .09, 'red', (.5, 1.2, 1)))
    put(box(-1.15, 0, .36, .08, .9, .1, mat('silver', .2, .9), .03)); put(box(.05, 0, 1.31, .5, .24, .2, mat('white', .3, emit=.5), .06)); put(box(.05, 0, 1.2, .56, .3, .06, 'ink', .02))
    # pickup pin
    lathe([(0, 0), (.04, .05), (.13, .3), (.27, .55), (.33, .74), (.3, .93), (.18, 1.05), (0, 1.08)], mat('coral', .25, coat=.8), (1.0, .5, 1.95)); ball(.88, .23, 2.68, .13, 'white', (1, .4, 1), (0, 0, -26))
    return dict(at=(0, 0, 1.2), dist=12, h=3.0, yaw=30)

def power():
    base('white')
    # pylon
    s = mat('blue', .3, coat=.4); X, Y = -.75, .35
    def lerp(a, b, t): return tuple(p + (q - p) * t for p, q in zip(a, b))
    feet = [(X + .52 * a, Y + .52 * b, 0) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; tops = [(X + .1 * a, Y + .1 * b, 2.9) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for i in range(4):
        tube([feet[i], tops[i]], .05, s); j = (i + 1) % 4
        for t0, t1 in ((.08, .4), (.4, .66), (.66, .88)):
            tube([lerp(feet[i], tops[i], t0), lerp(feet[j], tops[j], t1)], .026, s); tube([lerp(feet[j], tops[j], t0), lerp(feet[i], tops[i], t1)], .026, s)
            tube([lerp(feet[i], tops[i], t1), lerp(feet[j], tops[j], t1)], .026, s)
    for z, w in ((2.0, .85), (2.55, .65)):
        tube([(X - w, Y, z), (X + w, Y, z)], .05, s)
        for d in (-1, 1): tube([(X + w * d, Y, z), (X + .1 * d, Y, z + .26)], .03, s); cyl(X + w * d, Y, z - .16, .065, .26, 'coral', .03)
    ball(X, Y, 2.96, .11, s)
    # demand bars: four measured, two forecast
    for k, h in enumerate((.6, .95, .75, 1.2)): box(.15 + .33 * k, -.55, h / 2, .25, .4, h, 'yellow' if k < 3 else 'coral', .07)
    tube([(.15, -.55, .85), (.48, -.55, 1.2), (.81, -.55, 1.0), (1.14, -.55, 1.5)], .035, 'ink')
    for x, z in ((.15, .85), (.48, 1.2), (.81, 1.0), (1.14, 1.5)): ball(x, -.55, z, .075, 'white')
    # weather
    ball(1.02, .55, 2.3, .42, mat('amber', .3, emit=.25))
    for x, z, r in ((.75, 2.0, .24), (1.05, 2.08, .31), (1.38, 2.0, .23)): ball(x, .15, z, r, mat('white', .4))
    box(1.06, .15, 1.88, .95, .4, .24, mat('white', .4), .11)
    plate(scaled(BOLT, .7), .14, mat('coral', .3, coat=.6), (-.3, -.85, .42), (0, 8, 0), .035)
    return dict(at=(0, 0, 1.38), dist=12, h=2.3, yaw=16)

S = dict(hero=lambda: byte('wave'), cheer=lambda: byte('cheer'), hygiene=hygiene, matching=matching, infratrack=infratrack, karhutla=karhutla, taxi=taxi, power=power)

def area(loc, size, power, col=(1, 1, 1), at=(0, 0, 1.2)):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.energy = power; l.color = col
    o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def render(name):
    global ROOT
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    ROOT = bpy.data.objects.new('root', None); bpy.context.collection.objects.link(ROOT)
    v = S[name]()
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.9, .94, 1, 1); bg.inputs[1].default_value = .55
    area((-5, -6, 8), 4, 700, (1, .96, .9)); area((6, -5, 4), 5, 220, (.85, .92, 1)); area((3, 6, 6), 3, 420)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0 if name in ('hero', 'cheer') else -.3)); g = bpy.context.object; g.is_shadow_catcher = True
    cam = bpy.data.cameras.new('c'); cam.lens = 85; co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); sc.camera = co
    at = Vector(v['at']); co.location = at + Vector((0, -v['dist'], v['h'])).normalized() * v['dist']
    co.rotation_euler = (at - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.engine = 'CYCLES'; c = sc.cycles; c.samples = A.samples; c.use_denoising = True; c.device = 'CPU'; c.max_bounces = 6
    c.use_adaptive_sampling = True
    sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = A.size
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'; sc.render.use_persistent_data = True
    for i, yaw in enumerate(A.yaw or [0]):
        ROOT.rotation_euler = (0, 0, math.radians(v.get('yaw', 0) + yaw))
        sc.render.filepath = os.path.abspath(f"{A.out}/{name}{f'-{i:02d}' if A.yaw else ''}.png")
        bpy.ops.render.render(write_still=True)

for n in (S if A.scene == 'all' else A.scene.split(',')): render(n)
