"""Builds public/models/chopstick-ring.glb from the dimensions on the six CAD
sheets in public/projects/chopstick-ring/. Units are millimetres.

    pip install cadquery trimesh
    python scripts/chopstick-ring-model.py

The pivot is the origin, so the site folds the model by rotating the "arm"
node about Z. X runs along the chopstick, Y is up, Z is across its 10 mm width.
"""

from pathlib import Path

import cadquery as cq
import numpy as np
import trimesh

W = 10  # square section
R = 1  # edge rounding (sheet 2: diameter 2)
GAP = 4.02  # pivot to each body: 50 + 8.02 + 150 = 208.02 overall (sheet 1)
MAGNET = 6.5  # magnet pocket diameter (sheets 2 and 3)
POCKET = 44.3  # pivot to pocket centre, on both parts so the magnets meet


def bar(x0, x1):
    """Square bar whose top face sits level with the pivot."""
    b = cq.Workplane("XY").box(x1 - x0, W, W).translate(((x0 + x1) / 2, -W / 2, 0))
    return b.edges("|X").fillet(R)


def cyl(d, z0, z1, x=0.0, y=0.0):
    return cq.Workplane("XY").workplane(offset=z0).center(x, y).circle(d / 2).extrude(z1 - z0)


def pocket(x):
    return cq.Workplane("XZ").center(x, 0).circle(MAGNET / 2).extrude(4)


def slab(x0, x1, y0, y1, z0, z1):
    return cq.Workplane("XY").box(x1 - x0, y1 - y0, z1 - z0).translate(
        ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    )


# Sheet 3: 50 mm body, ring groove 5.04 x 4, two 1 mm cheeks with 8 mm eyes.
bracket = bar(-GAP - 50, -GAP)
bracket = bracket.cut(slab(-GAP - 23, -GAP - 17.96, -W, -W + 4, -W, W)).cut(pocket(-POCKET))
for z0, z1 in ((-5, -4), (4, 5)):
    cheek = slab(-GAP, 3.28, -W, -2.86, z0, z1).union(slab(-GAP, 0, -W, 0, z0, z1))
    bracket = bracket.union(cheek.union(cyl(8, z0, z1)).cut(cyl(4, z0 - 1, z1 + 1)))

# Sheet 2: 150 mm bar, 8.5 mm tongue split by a 1.6 mm slot, 4 mm pivot bore.
arm = bar(GAP, GAP + 150).cut(pocket(POCKET))
for z0, z1 in ((-3.9, -0.8), (0.8, 3.9)):
    lug = slab(-3.95, GAP + 0.5, -W, 0, z0, z1).union(cyl(7.9, z0, z1))
    arm = arm.union(lug.cut(cyl(4, z0 - 1, z1 + 1)))

# Sheet 4: 25.5 mm outside, 21.5 mm inside, 4 mm wide, seated in the groove.
ring = (
    cq.Workplane("YZ")
    .workplane(offset=-GAP - 20.48 - 2)
    .center(-W + 4 - 12.75, 0)
    .circle(12.75)
    .circle(10.75)
    .extrude(4)
    .edges()
    .fillet(0.8)
)

# Sheet 5: 6 mm head, 1.5 mm shaft. It slides into the bushing from one side.
pin = cyl(6, 5, 6).edges(">Z").fillet(0.3).union(cyl(1.5, -4, 5))

# Sheet 6: 6 mm flange on a 3.8 mm sleeve, bored 2.8 mm and closed at the flange.
bushing = cyl(6, -6, -5).edges("<Z").fillet(0.3).union(cyl(3.8, -5, 4)).cut(cyl(2.8, -5.5, 4))


def mesh(part):
    verts, faces = part.val().tessellate(0.05, 0.4)
    m = trimesh.Trimesh([v.toTuple() for v in verts], faces, process=True)
    # Smooth across curved faces, hard at real edges.
    return trimesh.graph.smooth_shade(m, angle=np.radians(32))


def overlap(a, b):
    return a.intersect(b).val().Volume() if a.intersect(b).vals() else 0


scene = trimesh.Scene()
for name, part in {"bracket": bracket, "arm": arm, "ring": ring, "pin": pin, "bushing": bushing}.items():
    m = mesh(part)
    _ = m.vertex_normals
    scene.add_geometry(m, node_name=name, geom_name=name)

folded = arm.rotate((0, 0, 0), (0, 0, 1), 180)
print("arm/bracket overlap mm3, open", round(overlap(arm, bracket), 3), "folded", round(overlap(folded, bracket), 3))
bb = bracket.union(arm).val().BoundingBox()
print("length", round(bb.xlen, 2), "width", round(bb.zlen, 2), "faces", sum(len(g.faces) for g in scene.geometry.values()))

out = Path(__file__).parent.parent / "public/models/chopstick-ring.glb"
out.parent.mkdir(exist_ok=True)
out.write_bytes(scene.export(file_type="glb", include_normals=True))
print(out.name, out.stat().st_size, "bytes")
