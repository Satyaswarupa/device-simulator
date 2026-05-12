'use client'

import { useRef, useEffect, useState } from 'react'
import { Device } from './devices'

interface DeviceFrameProps {
  device: Device
  url: string
  zoom: number
  orientation: 'portrait' | 'landscape'
  showStatusBar?: boolean
}

function PhoneFrame({ device, url, zoom, orientation, showStatusBar }: DeviceFrameProps) {
  const w = orientation === 'landscape' ? device.height : device.width
  const h = orientation === 'landscape' ? device.width : device.height
  const iframeW = w
  const iframeH = h

  const now = new Date()
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <div
      className="phone-frame"
      style={{
        width: w * zoom + 12,
        minHeight: h * zoom + 40,
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Side buttons */}
      <div className="phone-side-btn" style={{ top: 80, height: 60 }} />
      <div className="phone-left-btn" style={{ top: 60, height: 40 }} />
      <div className="phone-left-btn" style={{ top: 110, height: 40 }} />
      <div className="phone-left-btn" style={{ top: 160, height: 28 }} />

      {/* Notch */}
      <div className="phone-notch" />

      {/* Screen */}
      <div
        className="device-screen"
        style={{
          width: iframeW * zoom,
          height: iframeH * zoom,
          margin: '0 auto',
          borderRadius: 28,
          overflow: 'hidden',
          position: 'relative',
          marginTop: 8,
        }}
      >
        {showStatusBar && (
          <div className="status-bar">
            <span style={{ fontFamily: 'Space Mono, monospace' }}>{time}</span>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span>●●●●</span>
              <span>WiFi</span>
              <span>100%</span>
            </div>
          </div>
        )}
        <iframe
          src={url}
          title={`${device.name} preview`}
          style={{
            width: iframeW,
            height: iframeH,
            border: 'none',
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
            display: 'block',
            marginTop: showStatusBar ? 16 : 0,
          }}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          loading="lazy"
        />
      </div>

      {/* Home bar */}
      <div className="phone-home-bar" />
    </div>
  )
}

function TabletFrame({ device, url, zoom, orientation, showStatusBar }: DeviceFrameProps) {
  const w = orientation === 'landscape' ? device.height : device.width
  const h = orientation === 'landscape' ? device.width : device.height

  const now = new Date()
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <div
      className="tablet-frame"
      style={{
        width: w * zoom + 16,
        minHeight: h * zoom + 64,
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Side button */}
      <div className="phone-side-btn" style={{ top: 60, height: 50 }} />

      {/* Screen */}
      <div
        className="device-screen"
        style={{
          width: w * zoom,
          height: h * zoom,
          margin: '0 auto',
          borderRadius: 8,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {showStatusBar && (
          <div className="status-bar">
            <span style={{ fontFamily: 'Space Mono, monospace' }}>{time}</span>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span>WiFi</span>
              <span>98%</span>
            </div>
          </div>
        )}
        <iframe
          src={url}
          title={`${device.name} preview`}
          style={{
            width: w,
            height: h,
            border: 'none',
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
            display: 'block',
          }}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          loading="lazy"
        />
      </div>

      {/* Home button */}
      <div className="tablet-home" />
    </div>
  )
}

function LaptopFrame({ device, url, zoom, showStatusBar }: DeviceFrameProps) {
  const w = device.width
  const h = device.height

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
      {/* Screen */}
      <div
        className="laptop-frame"
        style={{
          width: w * zoom + 24,
          padding: 10,
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Camera dot */}
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: '#2a2a3a', margin: '0 auto 6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 2, height: 2, borderRadius: '50%', background: '#444' }} />
        </div>

        <div
          className="device-screen"
          style={{
            width: w * zoom,
            height: h * zoom,
            overflow: 'hidden',
            borderRadius: 4,
          }}
        >
          <iframe
            src={url}
            title={`${device.name} preview`}
            style={{
              width: w,
              height: h,
              border: 'none',
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
              display: 'block',
            }}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            loading="lazy"
          />
        </div>
      </div>

      {/* Base */}
      <div className="laptop-base" style={{ width: w * zoom + 40 }} />
      <div style={{
        width: w * zoom + 80,
        height: 4,
        background: 'linear-gradient(145deg, #2a2a35, #1a1a22)',
        borderRadius: '0 0 6px 6px',
        borderTop: '1px solid #3a3a4a',
      }} />
    </div>
  )
}

function DesktopFrame({ device, url, zoom }: DeviceFrameProps) {
  const w = device.width
  const h = device.height

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
      {/* Monitor bezel */}
      <div style={{
        background: 'linear-gradient(145deg, #1e1e28, #141420)',
        border: '2px solid #3a3a4a',
        borderRadius: 12,
        padding: 12,
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {/* Camera */}
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: '#2a2a3a', margin: '0 auto 8px',
        }} />

        <div
          className="device-screen"
          style={{ width: w * zoom, height: h * zoom, overflow: 'hidden', borderRadius: 4 }}
        >
          <iframe
            src={url}
            title={`${device.name} preview`}
            style={{
              width: w, height: h, border: 'none',
              transform: `scale(${zoom})`, transformOrigin: 'top left', display: 'block',
            }}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            loading="lazy"
          />
        </div>
      </div>

      {/* Stand */}
      <div style={{ width: 60, height: 30, background: 'linear-gradient(180deg, #2a2a35, #1a1a22)', clipPath: 'trapezoid' }} />
      <div style={{
        width: 4, height: 40,
        background: 'linear-gradient(180deg, #2a2a35, #1a1a22)',
        margin: '0 auto',
      }} />
      <div style={{
        width: 120, height: 8,
        background: 'linear-gradient(145deg, #2a2a35, #1a1a22)',
        borderRadius: 4,
        border: '1px solid #3a3a4a',
      }} />
    </div>
  )
}

export default function DeviceFrame(props: DeviceFrameProps) {
  const { device } = props

  if (device.category === 'phone') return <PhoneFrame {...props} />
  if (device.category === 'tablet') return <TabletFrame {...props} />
  if (device.category === 'laptop') return <LaptopFrame {...props} />
  return <DesktopFrame {...props} />
}
