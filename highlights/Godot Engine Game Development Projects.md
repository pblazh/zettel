---
kindle-sync:
  bookId: '17571'
  title: >-
    Godot Engine Game Development Projects: Build five cross-platform 2D and 3D
    games with Godot 3.0
  author: Chris Bradfield
  asin: B079HZD1S7
  lastAnnotatedDate: '2021-06-13'
  bookImageUrl: 'https://m.media-amazon.com/images/I/91EPIm1B4VL._SY160.jpg'
  highlightsCount: 4
---
# Godot Engine Game Development Projects
## Metadata
* Author: [Chris Bradfield](https://www.amazon.com/Chris-Bradfield/e/B07FK4TNJQ/ref=dp_byline_cont_ebooks_1)
* ASIN: B079HZD1S7
* Reference: https://www.amazon.com/dp/B079HZD1S7
* [Kindle link](kindle://book?action=open&asin=B079HZD1S7)

## Highlights
https://github.com/PacktPublishing/Godot-Game-Engine-Projects/releases. — location: [656](kindle://book?action=open&asin=B079HZD1S7&location=656) ^ref-58699

---
func _physics_process(delta):     set_applied_force(thrust.rotated(rotation))     set_applied_torque(spin_power * rotation_dir) — location: [1962](kindle://book?action=open&asin=B079HZD1S7&location=1962) ^ref-12176

Apply force

---
func _integrate_forces(physics_state):     set_applied_force(thrust.rotated(rotation))     set_applied_torque(spin_power * rotation_dir)     var xform = physics_state.get_transform()     if xform.origin.x > screensize.x:         xform.origin.x = 0     if xform.origin.x < 0:         xform.origin.x = screensize.x — location: [2004](kindle://book?action=open&asin=B079HZD1S7&location=2004) ^ref-52157

Updats

---
screensize = get_viewport().get_visible_rect().size — location: [2134](kindle://book?action=open&asin=B079HZD1S7&location=2134) ^ref-4925

Screen size

---
