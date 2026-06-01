'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import DeviceFrame from '../components/DeviceFrame'
import { DEVICES, DEVICE_PRESETS, Device, DeviceCategory, CATEGORY_COLORS } from '../components/devices'

type ViewMode = 'single' | 'compare' | 'responsive' | 'all'

const POPULAR_SITES = [
  { label: 'Google', url: 'https://google.com' },
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'MDN', url: 'https://developer.mozilla.org' },
  { label: 'Wikipedia', url: 'https://en.wikipedia.org' },
  { label: 'YouTube', url: 'https://youtube.com' },
]

export default function Home() {
  const [inputUrl, setInputUrl] = useState('https://example.com')
  const [activeUrl, setActiveUrl] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('single')
  const [selectedDeviceId, setSelectedDeviceId] = useState('iphone-15-pro')
  const [compareDevices, setCompareDevices] = useState<string[]>(['iphone-15-pro', 'ipad-air', 'macbook-air-13'])
  const [zoom, setZoom] = useState(0.35)
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait')
  const [showStatusBar, setShowStatusBar] = useState(true)
  const [filterCategory, setFilterCategory] = useState<DeviceCategory | 'all'>('all')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [customWidth, setCustomWidth] = useState(375)
  const [customHeight, setCustomHeight] = useState(667)
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<'devices' | 'presets' | 'custom'>('devices')
  const [darkMode] = useState(true)
  const [copiedDims, setCopiedDims] = useState(false)
  const [showMobileDeviceMenu, setShowMobileDeviceMenu] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const autoLoadTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const selectedDevice = DEVICES.find(d => d.id === selectedDeviceId) || DEVICES[0]

  // Auto-load preview when URL changes (with debounce)
  useEffect(() => {
    if (autoLoadTimeoutRef.current) {
      clearTimeout(autoLoadTimeoutRef.current)
    }

    if (inputUrl.trim()) {
      autoLoadTimeoutRef.current = setTimeout(() => {
        const url = normalizeUrl(inputUrl)
        if (url && url !== activeUrl) {
          setIsLoading(true)
          setActiveUrl(url)
          setShowSuggestions(false)
          setTimeout(() => setIsLoading(false), 1200)
        }
      }, 800) // Wait 800ms after user stops typing
    }

    return () => {
      if (autoLoadTimeoutRef.current) {
        clearTimeout(autoLoadTimeoutRef.current)
      }
    }
  }, [inputUrl])

  const normalizeUrl = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return ''
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
    if (trimmed.startsWith('localhost') || trimmed.match(/^\d{1,3}\.\d{1,3}/)) return `http://${trimmed}`
    return `https://${trimmed}`
  }

  const handleGo = () => {
    const url = normalizeUrl(inputUrl)
    if (!url) return
    setIsLoading(true)
    setActiveUrl(url)
    setShowSuggestions(false)
    setTimeout(() => setIsLoading(false), 1200)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGo()
    if (e.key === 'Escape') setShowSuggestions(false)
  }

  const filteredDevices = DEVICES.filter(d =>
    filterCategory === 'all' || d.category === filterCategory
  )

  const compareDeviceObjects = compareDevices
    .map(id => DEVICES.find(d => d.id === id))
    .filter(Boolean) as Device[]

  const toggleCompareDevice = (id: string) => {
    setCompareDevices(prev =>
      prev.includes(id)
        ? prev.filter(d => d !== id)
        : prev.length < 4
          ? [...prev, id]
          : prev
    )
  }

  const copyDimensions = () => {
    const d = selectedDevice
    const w = orientation === 'landscape' ? d.height : d.width
    const h = orientation === 'landscape' ? d.width : d.height
    navigator.clipboard.writeText(`${w}x${h}`)
    setCopiedDims(true)
    setTimeout(() => setCopiedDims(false), 2000)
  }

  const customDevice: Device = {
    id: 'custom',
    name: `Custom (${customWidth}×${customHeight})`,
    brand: 'Custom',
    category: customWidth <= 480 ? 'phone' : customWidth <= 1024 ? 'tablet' : 'laptop',
    width: customWidth,
    height: customHeight,
    icon: '🔲',
  }

  const activeDevice = activeTab === 'custom' ? customDevice : selectedDevice

  const responsiveWidths = [320, 375, 425, 768, 1024, 1280, 1440, 1920]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>

      {/* TOP BAR */}
      <header className="glass" style={{
        padding: '0 20px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        borderBottom: '1px solid var(--border)',
        flexShrink: 0,
        zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 700, color: '#fff',
            fontFamily: 'Space Mono, monospace',
            boxShadow: '0 0 16px var(--glow)',
          }}>D</div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.5px' }}>DeviceView</span>
        </div>

        {/* URL Bar */}
        <div className="url-bar" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 12px', height: 40, position: 'relative', gap: 4 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" style={{ flexShrink: 0, marginRight: 4 }}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            value={inputUrl}
            onChange={e => { setInputUrl(e.target.value); setShowSuggestions(true) }}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Enter URL to preview... (e.g. example.com)"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--text)', fontSize: 13, padding: '0 8px',
              fontFamily: 'DM Sans, sans-serif',
            }}
          />
          {inputUrl && (
            <button onClick={() => setInputUrl('')} style={{
              background: 'none', border: 'none', color: 'var(--text-muted)',
              cursor: 'pointer', padding: '4px 6px', borderRadius: 4, flexShrink: 0,
              fontSize: 16, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >✕</button>
          )}

          {/* Suggestions dropdown */}
          {showSuggestions && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              marginTop: 6, background: 'var(--surface)',
              border: '1px solid var(--border)', borderRadius: 10,
              overflow: 'hidden', zIndex: 200, boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
            }}>
              <div style={{ padding: '6px 12px', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Quick Access</div>
              {POPULAR_SITES.map(site => (
                <div key={site.url}
                  onMouseDown={() => { setInputUrl(site.url); setShowSuggestions(false) }}
                  style={{
                    padding: '8px 12px', cursor: 'pointer', fontSize: 13,
                    display: 'flex', alignItems: 'center', gap: 8,
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface2)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>🌐</span>
                  <span style={{ color: 'var(--text)' }}>{site.label}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 11, marginLeft: 'auto' }}>{site.url}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar toggle */}
        <button onClick={() => setSidebarOpen(p => !p)} style={{
          background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--text)', padding: '0 12px', height: 40,
          borderRadius: 10, cursor: 'pointer', flexShrink: 0, fontSize: 18,
          transition: 'all 0.2s',
          display: 'none',
        }} className="desktop-sidebar-toggle">⊞</button>

        {/* Mobile device menu button */}
        <button onClick={() => setShowMobileDeviceMenu(!showMobileDeviceMenu)} style={{
          background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--text)', padding: '0 12px', height: 40,
          borderRadius: 10, cursor: 'pointer', flexShrink: 0, fontSize: 18,
          transition: 'all 0.2s',
          display: 'none',
        }} className="mobile-device-menu-toggle">📱</button>
      </header>

      {/* VIEW MODE TABS */}
      <div className="tab-bar" style={{ display: 'flex', alignItems: 'center', gap: 0, paddingLeft: 20, flexShrink: 0 }}>
        {([
          { id: 'single', icon: '▭', label: 'Single Device' },
          { id: 'compare', icon: '⊟', label: 'Compare' },
          { id: 'responsive', icon: '◫', label: 'Responsive' },
          { id: 'all', icon: '⊞', label: 'All Sizes' },
        ] as { id: ViewMode, icon: string, label: string }[]).map(m => (
          <button
            key={m.id}
            className={`tab ${viewMode === m.id ? 'active' : ''}`}
            onClick={() => setViewMode(m.id)}
            style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span style={{ fontSize: 14 }}>{m.icon}</span>
            {m.label}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, paddingRight: 20 }} className="device-controls">
          {/* Zoom */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
            <button
              onClick={() => setZoom(prev => Math.max(0.1, prev - 0.1))}
              style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                color: 'var(--text)', padding: '4px 6px', borderRadius: 6,
                cursor: 'pointer', fontSize: 12, fontWeight: 600,
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 28, height: 28,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface3)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface2)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >−</button>
            <input
              type="range" min={0.1} max={1} step={0.05}
              value={zoom}
              onChange={e => setZoom(parseFloat(e.target.value))}
              className="zoom-slider"
              style={{ width: 80 }}
            />
            <button
              onClick={() => setZoom(prev => Math.min(1, prev + 0.1))}
              style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                color: 'var(--text)', padding: '4px 6px', borderRadius: 6,
                cursor: 'pointer', fontSize: 12, fontWeight: 600,
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 28, height: 28,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface3)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface2)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >+</button>
            <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, minWidth: 36, marginLeft: 4 }}>{Math.round(zoom * 100)}%</span>
          </div>

          {/* Orientation */}
          {viewMode === 'single' && (selectedDevice.category === 'phone' || selectedDevice.category === 'tablet') && (
            <button
              onClick={() => setOrientation(p => p === 'portrait' ? 'landscape' : 'portrait')}
              className="device-btn"
              style={{ padding: '6px 12px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <span className="orientation-icon" style={{ transform: orientation === 'landscape' ? 'rotate(90deg)' : 'none', display: 'inline-block', transition: 'transform 0.3s' }}>
                {orientation === 'portrait' ? '📱' : '📱'}
              </span>
              {orientation === 'portrait' ? 'Portrait' : 'Landscape'}
            </button>
          )}

          {/* Status bar toggle */}
          <button
            onClick={() => setShowStatusBar(p => !p)}
            className={`device-btn ${showStatusBar ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: 12 }}
          >
            {showStatusBar ? '🔋 Status Bar' : '○ Status Bar'}
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* SIDEBAR */}
        {sidebarOpen && (
          <aside className="desktop-sidebar" style={{
            width: 280, borderRight: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', flexShrink: 0, overflow: 'hidden',
            background: 'var(--surface)',
            animation: 'slide-in 0.3s ease',
          }}>
            {/* Sidebar tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
              {(['devices', 'presets', 'custom'] as const).map(tab => (
                <button key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1, padding: '10px 4px', fontSize: 11,
                    border: 'none', background: 'none', cursor: 'pointer',
                    color: activeTab === tab ? 'var(--accent)' : 'var(--text-muted)',
                    borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
                    fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
                    textTransform: 'capitalize', transition: 'all 0.2s',
                  }}
                >{tab}</button>
              ))}
            </div>

            {/* Devices tab */}
            {activeTab === 'devices' && (
              <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
                {/* Category filter */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 12, flexWrap: 'wrap' }}>
                  {(['all', 'phone', 'tablet', 'laptop', 'desktop'] as const).map(cat => (
                    <button key={cat}
                      onClick={() => setFilterCategory(cat)}
                      style={{
                        padding: '4px 10px', fontSize: 11, borderRadius: 20,
                        border: '1px solid',
                        borderColor: filterCategory === cat
                          ? (cat === 'all' ? 'var(--accent)' : CATEGORY_COLORS[cat as DeviceCategory])
                          : 'var(--border)',
                        background: filterCategory === cat
                          ? (cat === 'all' ? 'rgba(108,99,255,0.15)' : `${CATEGORY_COLORS[cat as DeviceCategory]}22`)
                          : 'transparent',
                        color: filterCategory === cat
                          ? (cat === 'all' ? 'var(--accent)' : CATEGORY_COLORS[cat as DeviceCategory])
                          : 'var(--text-muted)',
                        cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                        textTransform: 'capitalize', transition: 'all 0.15s',
                      }}
                    >{cat}</button>
                  ))}
                </div>

                {/* Device list */}
                {filteredDevices.map(device => (
                  <div
                    key={device.id}
                    onClick={() => {
                      if (viewMode === 'compare') {
                        toggleCompareDevice(device.id)
                      } else {
                        setSelectedDeviceId(device.id)
                      }
                    }}
                    style={{
                      padding: '10px 12px', borderRadius: 10, marginBottom: 4,
                      cursor: 'pointer', border: '1px solid',
                      borderColor: (viewMode === 'compare' ? compareDevices.includes(device.id) : selectedDeviceId === device.id)
                        ? CATEGORY_COLORS[device.category]
                        : 'transparent',
                      background: (viewMode === 'compare' ? compareDevices.includes(device.id) : selectedDeviceId === device.id)
                        ? `${CATEGORY_COLORS[device.category]}11`
                        : 'transparent',
                      transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', gap: 10,
                    }}
                    onMouseEnter={e => { if (!(viewMode === 'compare' ? compareDevices.includes(device.id) : selectedDeviceId === device.id)) e.currentTarget.style.background = 'var(--surface2)' }}
                    onMouseLeave={e => { if (!(viewMode === 'compare' ? compareDevices.includes(device.id) : selectedDeviceId === device.id)) e.currentTarget.style.background = 'transparent' }}
                  >
                    <span style={{ fontSize: 18 }}>{device.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {device.name}
                        {device.badge && (
                          <span style={{
                            fontSize: 9, padding: '1px 5px', borderRadius: 4,
                            background: `${CATEGORY_COLORS[device.category]}33`,
                            color: CATEGORY_COLORS[device.category],
                            fontWeight: 700, letterSpacing: 0.5,
                          }}>{device.badge}</span>
                        )}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2, fontFamily: 'Space Mono, monospace' }}>
                        {device.width} × {device.height}
                        {device.pixelRatio && ` · ${device.pixelRatio}x`}
                      </div>
                    </div>
                    <div style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: CATEGORY_COLORS[device.category],
                      flexShrink: 0, opacity: 0.8,
                    }} />
                  </div>
                ))}
              </div>
            )}

            {/* Presets tab */}
            {activeTab === 'presets' && (
              <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>Quick responsive breakpoints</p>
                {DEVICE_PRESETS.map(preset => (
                  <div key={preset.label}
                    onClick={() => {
                      const nearest = DEVICES.find(d =>
                        d.category === preset.category && Math.abs(d.width - preset.width) < 100
                      ) || DEVICES.find(d => d.category === preset.category)
                      if (nearest) setSelectedDeviceId(nearest.id)
                    }}
                    style={{
                      padding: '10px 14px', borderRadius: 10, marginBottom: 6,
                      cursor: 'pointer', border: '1px solid var(--border)',
                      background: 'var(--surface2)', transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = CATEGORY_COLORS[preset.category]; e.currentTarget.style.background = `${CATEGORY_COLORS[preset.category]}11` }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface2)' }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{preset.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'Space Mono, monospace', marginTop: 2 }}>
                        {preset.width} × {preset.height}
                      </div>
                    </div>
                    <div style={{
                      padding: '2px 8px', borderRadius: 6, fontSize: 10,
                      background: `${CATEGORY_COLORS[preset.category]}22`,
                      color: CATEGORY_COLORS[preset.category], textTransform: 'capitalize',
                    }}>{preset.category}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Custom tab */}
            {activeTab === 'custom' && (
              <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>Set custom viewport dimensions</p>

                {[{ label: 'Width (px)', value: customWidth, set: setCustomWidth, min: 280, max: 3840 },
                  { label: 'Height (px)', value: customHeight, set: setCustomHeight, min: 400, max: 2160 }].map(({ label, value, set, min, max }) => (
                  <div key={label} style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>{label}</label>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <input
                        type="number" value={value} min={min} max={max}
                        onChange={e => set(parseInt(e.target.value) || min)}
                        style={{
                          flex: 1, background: 'var(--surface2)', border: '1px solid var(--border)',
                          borderRadius: 8, padding: '8px 10px', color: 'var(--text)', fontSize: 13,
                          fontFamily: 'Space Mono, monospace', outline: 'none',
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = 'var(--border)'}
                      />
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>px</span>
                    </div>
                    <input
                      type="range" min={min} max={max} value={value}
                      onChange={e => set(parseInt(e.target.value))}
                      className="zoom-slider"
                      style={{ width: '100%', marginTop: 8 }}
                    />
                  </div>
                ))}

                <div style={{
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: 12, marginBottom: 16, textAlign: 'center',
                }}>
                  <div style={{ fontSize: 22, fontFamily: 'Space Mono, monospace', color: 'var(--accent)', fontWeight: 700 }}>
                    {customWidth} × {customHeight}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
                    Ratio: {(customWidth / customHeight).toFixed(2)} : 1
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {[{ w: 375, h: 667, l: 'iPhone' }, { w: 390, h: 844, l: 'Pro' },
                    { w: 768, h: 1024, l: 'iPad' }, { w: 1280, h: 800, l: 'Laptop' },
                    { w: 1920, h: 1080, l: '1080p' }, { w: 2560, h: 1440, l: '2K' }].map(p => (
                    <button key={p.l}
                      onClick={() => { setCustomWidth(p.w); setCustomHeight(p.h) }}
                      style={{
                        padding: '6px 8px', background: 'var(--surface)', border: '1px solid var(--border)',
                        borderRadius: 8, cursor: 'pointer', color: 'var(--text)', fontSize: 11,
                        fontFamily: 'DM Sans, sans-serif', transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    >
                      <div style={{ fontWeight: 600 }}>{p.l}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: 9, fontFamily: 'Space Mono, monospace' }}>{p.w}×{p.h}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom info panel */}
            {viewMode === 'single' && activeTab === 'devices' && (
              <div style={{ padding: 12, borderTop: '1px solid var(--border)', flexShrink: 0 }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6 }}>SELECTED DEVICE</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
                  {selectedDevice.name}
                </div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{
                    fontSize: 11, fontFamily: 'Space Mono, monospace',
                    color: 'var(--text-muted)', flex: 1,
                  }}>
                    {orientation === 'landscape' ? selectedDevice.height : selectedDevice.width}
                    ×
                    {orientation === 'landscape' ? selectedDevice.width : selectedDevice.height}
                    {selectedDevice.pixelRatio && ` @${selectedDevice.pixelRatio}x`}
                  </span>
                  <button onClick={copyDimensions}
                    className={copiedDims ? 'copied-anim' : ''}
                    style={{
                      padding: '4px 8px', background: copiedDims ? 'var(--accent3)' : 'var(--surface2)',
                      border: '1px solid var(--border)', borderRadius: 6,
                      color: copiedDims ? '#000' : 'var(--text)', fontSize: 10,
                      cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif',
                    }}>
                    {copiedDims ? '✓ Copied' : '⎘ Copy'}
                  </button>
                </div>
              </div>
            )}

            {viewMode === 'compare' && (
              <div style={{ padding: 12, borderTop: '1px solid var(--border)', flexShrink: 0 }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 8 }}>
                  COMPARING ({compareDevices.length}/4)
                </div>
                {compareDeviceObjects.map(d => (
                  <div key={d.id} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '4px 0', fontSize: 11,
                  }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: CATEGORY_COLORS[d.category], flexShrink: 0 }} />
                    <span style={{ flex: 1, color: 'var(--text)' }}>{d.name}</span>
                    <button onClick={() => toggleCompareDevice(d.id)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 14, padding: 0 }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* MOBILE DEVICE MENU MODAL */}
        {showMobileDeviceMenu && (
          <>
            {/* Overlay */}
            <div
              onClick={() => setShowMobileDeviceMenu(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 999,
              }}
            />
            {/* Modal */}
            <div
              style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'var(--surface)',
                borderTop: '1px solid var(--border)',
                borderRadius: '16px 16px 0 0',
                maxHeight: '80vh',
                overflowY: 'auto',
                zIndex: 1000,
                animation: 'slide-up 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                  Select Device
                </div>
                <button
                  onClick={() => setShowMobileDeviceMenu(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 20,
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Category tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  flexShrink: 0,
                  overflowX: 'auto',
                }}
              >
                {(['all', 'phone', 'tablet', 'laptop', 'desktop'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    style={{
                      padding: '6px 12px',
                      fontSize: 11,
                      borderRadius: 16,
                      border: '1px solid',
                      borderColor:
                        filterCategory === cat
                          ? cat === 'all'
                            ? 'var(--accent)'
                            : CATEGORY_COLORS[cat]
                          : 'var(--border)',
                      background:
                        filterCategory === cat
                          ? cat === 'all'
                            ? 'rgba(108,99,255,0.15)'
                            : `${CATEGORY_COLORS[cat]}22`
                          : 'transparent',
                      color:
                        filterCategory === cat
                          ? cat === 'all'
                            ? 'var(--accent)'
                            : CATEGORY_COLORS[cat]
                          : 'var(--text-muted)',
                      cursor: 'pointer',
                      fontFamily: 'DM Sans, sans-serif',
                      textTransform: 'capitalize',
                      transition: 'all 0.15s',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Device grid */}
              <div
                style={{
                  flex: 1,
                  padding: '16px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                  gap: 12,
                  overflowY: 'auto',
                }}
              >
                {filteredDevices.map(device => (
                  <button
                    key={device.id}
                    onClick={() => {
                      if (viewMode === 'compare') {
                        toggleCompareDevice(device.id)
                      } else {
                        setSelectedDeviceId(device.id)
                      }
                      setShowMobileDeviceMenu(false)
                    }}
                    style={{
                      padding: '12px 8px',
                      borderRadius: 12,
                      border:
                        viewMode === 'compare'
                          ? compareDevices.includes(device.id)
                            ? `2px solid ${CATEGORY_COLORS[device.category]}`
                            : '1px solid var(--border)'
                          : selectedDeviceId === device.id
                            ? `2px solid ${CATEGORY_COLORS[device.category]}`
                            : '1px solid var(--border)',
                      background:
                        viewMode === 'compare'
                          ? compareDevices.includes(device.id)
                            ? `${CATEGORY_COLORS[device.category]}15`
                            : 'var(--surface2)'
                          : selectedDeviceId === device.id
                            ? `${CATEGORY_COLORS[device.category]}15`
                            : 'var(--surface2)',
                      color: 'var(--text)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      fontFamily: 'DM Sans, sans-serif',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => {
                      const isSelected =
                        viewMode === 'compare'
                          ? compareDevices.includes(device.id)
                          : selectedDeviceId === device.id
                      if (!isSelected) {
                        e.currentTarget.style.background = 'var(--surface3)'
                        e.currentTarget.style.borderColor = 'var(--accent)'
                      }
                    }}
                    onMouseLeave={e => {
                      const isSelected =
                        viewMode === 'compare'
                          ? compareDevices.includes(device.id)
                          : selectedDeviceId === device.id
                      if (!isSelected) {
                        e.currentTarget.style.background = 'var(--surface2)'
                        e.currentTarget.style.borderColor = 'var(--border)'
                      }
                    }}
                  >
                    <span style={{ fontSize: 24 }}>{device.icon}</span>
                    <div style={{ fontSize: 10, fontWeight: 600, textAlign: 'center', lineHeight: 1.2 }}>
                      {device.name}
                    </div>
                    <div
                      style={{
                        fontSize: 8,
                        color: 'var(--text-muted)',
                        fontFamily: 'Space Mono, monospace',
                      }}
                    >
                      {device.width}×{device.height}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* MAIN PREVIEW AREA */}
        <main style={{ flex: 1, overflow: 'auto', padding: 30, position: 'relative' }}>
          {!activeUrl ? (
            /* Empty state */
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: 20,
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: 20,
                background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(255,101,132,0.2))',
                border: '1px solid rgba(108,99,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
              }}>📱</div>
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: 'var(--text)' }}>
                  Preview any website
                </h2>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0, maxWidth: 400 }}>
                  Enter a URL above and click Preview to see it rendered across different device sizes
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                {POPULAR_SITES.map(s => (
                  <button key={s.url}
                    onClick={() => { setInputUrl(s.url); }}
                    style={{
                      padding: '8px 16px', background: 'var(--surface2)',
                      border: '1px solid var(--border)', borderRadius: 20,
                      color: 'var(--text)', cursor: 'pointer', fontSize: 13,
                      fontFamily: 'DM Sans, sans-serif', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >{s.label}</button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {isLoading && (
                <div style={{
                  position: 'absolute', inset: 0, background: 'rgba(10,10,15,0.7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 50, backdropFilter: 'blur(4px)',
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      width: 40, height: 40, border: '3px solid var(--border)',
                      borderTopColor: 'var(--accent)', borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite', margin: '0 auto 12px',
                    }} />
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Loading preview...</div>
                  </div>
                </div>
              )}

              {/* SINGLE VIEW */}
              {viewMode === 'single' && (
                <div className="slide-in" style={{ display: 'flex', justifyContent: 'center' }}>
                  <DeviceFrame
                    device={activeDevice}
                    url={activeUrl}
                    zoom={zoom}
                    orientation={orientation}
                    showStatusBar={showStatusBar}
                  />
                </div>
              )}

              {/* COMPARE VIEW */}
              {viewMode === 'compare' && (
                <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start', minWidth: 'max-content', paddingBottom: 20 }}>
                  {compareDeviceObjects.map((device, i) => (
                    <div key={device.id} className="slide-in" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div style={{
                        textAlign: 'center', marginBottom: 12, padding: '6px 12px',
                        background: `${CATEGORY_COLORS[device.category]}11`,
                        border: `1px solid ${CATEGORY_COLORS[device.category]}44`,
                        borderRadius: 20, display: 'inline-block',
                        color: CATEGORY_COLORS[device.category], fontSize: 11, fontWeight: 600,
                      }}>
                        {device.icon} {device.name} · {device.width}×{device.height}
                      </div>
                      <DeviceFrame
                        device={device}
                        url={activeUrl}
                        zoom={zoom}
                        orientation="portrait"
                        showStatusBar={showStatusBar}
                      />
                    </div>
                  ))}
                  {compareDevices.length === 0 && (
                    <div style={{ color: 'var(--text-muted)', fontSize: 14, padding: 40 }}>
                      ← Select devices from the sidebar to compare
                    </div>
                  )}
                </div>
              )}

              {/* RESPONSIVE VIEW */}
              {viewMode === 'responsive' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
                  {responsiveWidths.map((width, i) => {
                    const height = Math.round(width * 0.65)
                    const mockDevice: Device = {
                      id: `responsive-${width}`,
                      name: width <= 320 ? 'Mobile S' : width <= 375 ? 'Mobile M' : width <= 425 ? 'Mobile L' : width <= 768 ? 'Tablet' : width <= 1024 ? 'Laptop S' : width <= 1280 ? 'Laptop' : width <= 1440 ? 'Laptop L' : 'Desktop',
                      brand: '',
                      category: width <= 425 ? 'phone' : width <= 768 ? 'tablet' : 'laptop',
                      width, height: width <= 425 ? Math.round(width * 2.2) : height,
                      icon: width <= 425 ? '📱' : width <= 768 ? '📟' : '💻',
                    }
                    const displayH = width <= 425 ? Math.round(width * 2.2) : height
                    return (
                      <div key={width} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                          <div style={{
                            fontFamily: 'Space Mono, monospace', fontSize: 12,
                            color: 'var(--accent)', fontWeight: 700, minWidth: 50,
                          }}>{width}px</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            {mockDevice.name} · {width}×{displayH}
                          </div>
                          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                        </div>
                        <div style={{
                          width: width * zoom,
                          height: displayH * zoom,
                          border: '1px solid var(--border)',
                          borderRadius: 6, overflow: 'hidden', position: 'relative',
                          background: '#fff',
                        }}>
                          <iframe
                            src={activeUrl}
                            title={`${width}px preview`}
                            style={{
                              width, height: displayH, border: 'none',
                              transform: `scale(${zoom})`, transformOrigin: 'top left', display: 'block',
                            }}
                            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* ALL SIZES VIEW */}
              {viewMode === 'all' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
                  {DEVICES.slice(0, 12).map((device, i) => (
                    <div key={device.id} className="slide-in" style={{ animationDelay: `${i * 0.05}s`, textAlign: 'center' }}>
                      <div style={{
                        marginBottom: 8, padding: '4px 10px',
                        background: `${CATEGORY_COLORS[device.category]}11`,
                        border: `1px solid ${CATEGORY_COLORS[device.category]}33`,
                        borderRadius: 20, fontSize: 10,
                        color: CATEGORY_COLORS[device.category],
                        fontWeight: 600, display: 'inline-block',
                      }}>
                        {device.icon} {device.name}
                      </div>
                      <DeviceFrame
                        device={device}
                        url={activeUrl}
                        zoom={Math.min(zoom, device.category === 'laptop' ? 0.2 : device.category === 'tablet' ? 0.25 : zoom)}
                        orientation="portrait"
                        showStatusBar={showStatusBar}
                      />
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 6, fontFamily: 'Space Mono, monospace' }}>
                        {device.width}×{device.height}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Status footer */}
      {activeUrl && (
        <footer style={{
          height: 28, borderTop: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 16,
          paddingLeft: 16, paddingRight: 16, flexShrink: 0,
          background: 'var(--surface)', fontSize: 10, color: 'var(--text-muted)',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent3)', display: 'inline-block' }} />
            Previewing
          </span>
          <span style={{ fontFamily: 'Space Mono, monospace', color: 'var(--text)', fontSize: 10 }}>{activeUrl}</span>
          <span style={{ marginLeft: 'auto' }}>
            {viewMode === 'single' && `${activeDevice.width}×${activeDevice.height} · ${Math.round(zoom * 100)}% zoom`}
            {viewMode === 'compare' && `${compareDevices.length} devices`}
            {viewMode === 'responsive' && `${responsiveWidths.length} breakpoints`}
            {viewMode === 'all' && '12 devices'}
          </span>
        </footer>
      )}

      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
