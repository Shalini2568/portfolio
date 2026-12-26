import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { skills, categories } from '../data/profile.js'
import s from './Helix.module.css'

const colorOf = Object.fromEntries(categories.map((c) => [c.id, c.color]))

// A double helix in which every rung is one skill. Drag to turn, tap a node to inspect.
export default function Helix({ cat, selected, onSelect }) {
  const host = useRef(null)
  const api = useRef(null)
  const select = useRef(onSelect)
  const [failed, setFailed] = useState(false)
  select.current = onSelect

  useEffect(() => {
    const el = host.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 25)
    const group = new THREE.Group()
    group.rotation.z = -0.18
    scene.add(group)
    const spin = new THREE.Group()
    group.add(spin)

    const sphere = new THREE.SphereGeometry(0.22, 18, 18)
    const rod = new THREE.CylinderGeometry(0.035, 0.035, 1, 8)
    const R = 2.6
    const H = 13.5
    const up = new THREE.Vector3(0, 1, 0)

    const rungs = skills.map((skill, i) => {
      const y = H / 2 - (i / (skills.length - 1)) * H
      const a = i * 0.42
      const p = new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R)
      const q = new THREE.Vector3(-p.x, y, -p.z)
      const material = new THREE.MeshBasicMaterial({ color: colorOf[skill.cat], transparent: true })
      const nodes = [p, q].map((pos) => {
        const m = new THREE.Mesh(sphere, material)
        m.position.copy(pos)
        m.userData.name = skill.name
        spin.add(m)
        return m
      })
      const bar = new THREE.Mesh(rod, material)
      bar.position.set(0, y, 0)
      bar.scale.y = R * 2
      bar.quaternion.setFromUnitVectors(up, p.clone().sub(q).normalize())
      spin.add(bar)
      return { skill, material, nodes }
    })

    const state = { cat: null, selected: null }
    const paint = () => {
      for (const r of rungs) {
        const on = state.selected ? r.skill.name === state.selected : !state.cat || r.skill.cat === state.cat
        r.material.opacity = on ? 1 : 0.14
        const scale = state.selected === r.skill.name ? 2.1 : 1
        r.nodes.forEach((n) => n.scale.setScalar(scale))
      }
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dragging = false
    let lastX = 0
    let moved = 0
    let velocity = 0
    let frame = 0
    let visible = false

    const render = () => {
      if (!dragging) {
        spin.rotation.y += velocity + (still || state.selected ? 0 : 0.0035)
        velocity *= 0.93
      }
      renderer.render(scene, camera)
      frame = visible ? requestAnimationFrame(render) : 0
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    const ray = new THREE.Raycaster()
    const down = (e) => {
      dragging = true
      lastX = e.clientX
      moved = 0
      velocity = 0
      el.setPointerCapture(e.pointerId)
    }
    const move = (e) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      moved += Math.abs(dx)
      velocity = dx * 0.008
      spin.rotation.y += velocity
    }
    const release = (e) => {
      if (!dragging) return
      dragging = false
      if (moved > 6 || e.type === 'pointercancel') return
      const r = el.getBoundingClientRect()
      ray.setFromCamera(
        new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
        camera,
      )
      const hit = ray.intersectObjects(spin.children).find((h) => h.object.userData.name)
      if (hit) select.current(hit.object.userData.name)
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', release)
    el.addEventListener('pointercancel', release)
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) frame = requestAnimationFrame(render)
    })
    io.observe(el)

    api.current = (next) => {
      Object.assign(state, next)
      paint()
      renderer.render(scene, camera)
    }
    paint()

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', release)
      el.removeEventListener('pointercancel', release)
      sphere.dispose()
      rod.dispose()
      rungs.forEach((r) => r.material.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  useEffect(() => { api.current?.({ cat, selected }) }, [cat, selected])

  if (failed) return <p className={s.fallback}>3D view is unavailable in this browser. The full skill list is alongside.</p>
  return <div ref={host} className={s.helix} aria-hidden="true" />
}
