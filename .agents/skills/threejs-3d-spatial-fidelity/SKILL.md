---
name: threejs-3d-spatial-fidelity
description: Reconstruct and implement spatially correct Three.js 3D environments from existing 2D designs, screenshots, mockups, or visual references. Preserve visual fidelity from the reference camera while ensuring physically plausible object placement, depth, scale, contact, and spatial relationships from every viewing angle.
---

# Three.js 3D Spatial Fidelity

## 1. Core Objective

Transform existing 2D visual designs into genuine, spatially coherent 3D environments using Three.js.

The objective is NOT simply to reproduce a 2D screenshot using objects positioned on a flat plane.

The implementation MUST satisfy two independent requirements:

1. **Visual Fidelity:** The scene should closely resemble the original 2D reference from the intended camera angle.
2. **Spatial Correctness:** Every object must occupy a logically valid position in 3D space and remain visually coherent when the camera rotates, moves, or changes perspective.

Never sacrifice spatial correctness just to make one screenshot look accurate.

## 2. Fundamental Principles

### 2.1 Treat the Reference as a Projection

A 2D reference image represents a projection of an underlying scene, not the actual geometry of that scene.

Before implementing anything:

- Identify the scene's coordinate system.
- Determine the ground plane and vertical axis.
- Estimate object dimensions and depth.
- Infer occlusion and front-to-back relationships.
- Identify contact points between objects.
- Determine which elements are 3D geometry and which are genuinely 2D UI overlays.

Do not assume that screen coordinates correspond directly to world coordinates.

### 2.2 Establish a Consistent Coordinate System

Use a consistent world coordinate system throughout the project.

Recommended convention:

- X: Horizontal direction.
- Y: Vertical direction.
- Z: Depth direction.
- Ground plane: XZ.
- Vertical height: Y.
- Gravity direction: Negative Y.

All object positions, dimensions, camera targets, lighting, and collision calculations must follow this convention.

Never mix coordinate conventions between components.

### 2.3 Build Real 3D Geometry

Prefer actual 3D geometry over flat planes whenever the object is expected to have volume.

Choose geometry according to the object's shape:

- BoxGeometry: Furniture, walls, tables, platforms.
- CylinderGeometry: Pillars, bottles, cylindrical objects.
- SphereGeometry: Balls and rounded objects.
- ExtrudeGeometry: Shapes requiring depth.
- LatheGeometry: Rotationally symmetric objects.
- Custom BufferGeometry: Complex or irregular shapes.

Flat planes are acceptable for:

- Posters.
- Paintings.
- Screens.
- Labels.
- Decals.
- Ground markings.
- Intentionally flat graphic elements.

A plane must have a meaningful orientation and attachment point. Do not leave it arbitrarily floating.

## 3. Spatial Reconstruction Workflow

Follow this workflow for every new scene or substantial modification.

### Step 1: Analyze the Reference

Inspect the original design and create an inventory of visible elements.

For each element, determine:

- Object identity.
- Approximate dimensions.
- Relative position.
- Orientation.
- Depth.
- Height above ground.
- Parent/support object.
- Contact relationships.
- Visibility and occlusion relationships.

Create a spatial inventory before writing geometry code.

### Step 2: Define the Scene Layout

Establish:

- Ground dimensions.
- Room or environment boundaries.
- Major structural elements.
- Object placement regions.
- Camera reference position.
- Scene scale.

Use a consistent unit system.

For example, define one Three.js world unit as one meter, unless the project already uses another scale.

### Step 3: Establish Spatial Relationships

Do not position objects independently.

Model their relationships explicitly.

Examples:

- A table stands on the floor.
- A book rests on the table surface.
- A monitor sits on the desk.
- A picture frame attaches to a wall.
- A lamp base touches the desk.
- A chair occupies a usable position relative to the table.

Use hierarchical object groups when appropriate.

Example:

Scene
- Room
  - Floor
  - Walls
  - Furniture
    - Table
      - Monitor
      - Keyboard
      - Mouse
    - Chair

Use `THREE.Group` to organize objects logically.

However, parent-child hierarchy alone does not guarantee correct positioning. Every child must still have a valid local transform.

### Step 4: Calculate Positions from Geometry

Never guess object positions when they can be calculated.

For an object resting on a horizontal surface:

`object.position.y = supportTopY + objectHalfHeight`

For an object centered on a platform:

`object.position.x = platformCenterX`

`object.position.z = platformCenterZ`

For a wall-mounted object, calculate its position relative to the wall surface and orient its normal toward the intended viewing direction.

Use geometry dimensions and world transforms instead of arbitrary offsets.

Useful Three.js APIs:

- `geometry.computeBoundingBox()`
- `geometry.computeBoundingSphere()`
- `new THREE.Box3().setFromObject(object)`
- `object.getWorldPosition()`
- `object.getWorldQuaternion()`
- `object.getWorldScale()`
- `object.localToWorld()`
- `object.worldToLocal()`

Account for parent transformations when calculating world-space positions.

### Step 5: Implement the Scene

Implement geometry, materials, lighting, and object hierarchy separately.

Adapt the structure to the existing project. Do not unnecessarily reorganize unrelated files.

### Step 6: Validate the Reference Camera

Set up a reference camera matching the original design.

Validate:

- Object positions.
- Relative proportions.
- Silhouettes.
- Occlusion.
- Perspective.
- Lighting and shadows.
- Overall composition.

Only after the scene has valid spatial structure should you fine-tune its appearance.

### Step 7: Validate Multiple Viewing Angles

This is a mandatory step.

Inspect the scene using:

1. Original reference angle.
2. Front view.
3. Side view.
4. Back view.
5. Opposite-side view.
6. Elevated view.
7. Low-angle view.
8. Full 360-degree camera rotation.

Look specifically for:

- Floating objects.
- Objects intersecting the floor.
- Objects penetrating walls.
- Incorrect depth ordering.
- Unsupported objects.
- Incorrect object orientation.
- Unexpected scale changes.
- Detached labels and decorative elements.
- Geometry that only looks correct from one direction.

Fix the underlying geometry or transforms instead of hiding the problem with camera manipulation.

## 4. Camera and Projection

Use camera settings appropriate to the reference.

### Perspective Camera

Use `THREE.PerspectiveCamera` when the environment requires realistic depth and perspective.

### Orthographic Camera

Use `THREE.OrthographicCamera` when the reference uses isometric or orthographic composition.

Do not confuse an orthographic camera with a 2D scene. An orthographic camera can still observe a fully three-dimensional environment.

Camera controls must allow meaningful inspection of the environment.

If using OrbitControls:

- Configure a sensible target.
- Set appropriate minimum and maximum distances.
- Avoid unnecessary rotation restrictions during validation.
- Ensure the camera cannot enter unintended parts of the environment.

## 5. Grounding and Contact Validation

Every object that should rest on another surface must have a valid contact relationship.

Implement reusable helpers where appropriate.

Examples:

- `placeOnSurface(object, surface)`
- `attachToWall(object, wall, offset)`
- `alignToSurfaceNormal(object, normal)`
- `getWorldBounds(object)`
- `validateGroundContact(object, surface)`
- `validateIntersection(objectA, objectB)`

Important:

Axis-aligned bounding boxes are useful for broad-phase checks, but they are not sufficient for every rotated or irregular object.

Use more appropriate collision or intersection techniques when necessary.

Do not treat intentional intersections, such as a table leg attached to a tabletop, as errors.

Define expected contact and overlap relationships explicitly.

## 6. Visual Fidelity Without Spatial Compromise

When the reconstructed scene differs slightly from the reference:

Prioritize in this order:

1. Correct object identity and geometry.
2. Correct spatial relationships.
3. Correct scale and proportions.
4. Correct position and orientation.
5. Correct reference-camera composition.
6. Materials, textures, and lighting.
7. Fine decorative details.

Do not distort geometry or move objects into physically implausible positions to match isolated pixels.

If the reference is ambiguous, make a reasonable spatial inference and keep the implementation easy to adjust.

Separate visual adjustments from structural dimensions.

## 7. React Three Fiber Compatibility

If the project uses React and TypeScript, follow the existing rendering architecture.

For React Three Fiber:

- Use declarative components for scene objects.
- Use refs for imperative Three.js operations when appropriate.
- Avoid unnecessary object recreation during React renders.
- Use `useMemo` for reusable geometry and material instances when appropriate.
- Dispose of resources correctly.
- Keep spatial calculations outside presentation-only components.
- Avoid mixing screen-space coordinates with world-space coordinates.

Do not introduce React Three Fiber into an existing vanilla Three.js project unless explicitly requested.

## 8. Performance and Maintainability

- Reuse geometries and materials where appropriate.
- Use instancing for repeated objects.
- Avoid unnecessary high-poly geometry.
- Use appropriate shadow-map settings.
- Avoid expensive collision checks every frame unless required.
- Separate scene construction from spatial validation.
- Keep object dimensions and placement parameters configurable.
- Use TypeScript interfaces for reusable scene definitions.

Do not compromise spatial correctness for premature optimization.

## 9. Mandatory Quality Checklist

Before considering an implementation complete, verify:

### Reference Fidelity
- [ ] Main composition resembles the reference.
- [ ] Object proportions are consistent.
- [ ] Major colors and materials are appropriate.
- [ ] Important details are preserved.

### Spatial Correctness
- [ ] Objects have valid 3D positions.
- [ ] Grounded objects actually touch their support surfaces.
- [ ] No unintended floating objects exist.
- [ ] No unintended wall or floor penetration exists.
- [ ] Depth relationships are consistent.
- [ ] Object orientations are correct.
- [ ] Parent-child transforms are valid.

### Multi-Angle Validation
- [ ] Reference camera inspected.
- [ ] Front and side views inspected.
- [ ] Back view inspected.
- [ ] Elevated view inspected.
- [ ] 360-degree rotation inspected.
- [ ] No geometry only works from one camera angle.

### Engineering Quality
- [ ] No unnecessary duplicated geometry.
- [ ] Scene structure is maintainable.
- [ ] Spatial dimensions are configurable.
- [ ] Existing project architecture is respected.
- [ ] No unnecessary changes to unrelated components.

## 10. Final Acceptance Criteria

An implementation MUST NOT be considered complete merely because it resembles the reference screenshot.

The final result must:

1. Reproduce the intended 2D design from its reference viewing angle.
2. Represent the environment as a coherent 3D scene.
3. Preserve meaningful object relationships from all viewing angles.
4. Avoid unintended floating, penetration, and misalignment.
5. Support camera rotation without revealing fundamentally incorrect spatial construction.

**Golden Rule: Reconstruct the 3D world that could have produced the 2D image, rather than constructing a 3D-looking arrangement that only imitates the image from one angle.**