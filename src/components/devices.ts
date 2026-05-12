export type DeviceCategory = 'phone' | 'tablet' | 'laptop' | 'desktop'

export interface Device {
  id: string
  name: string
  brand: string
  category: DeviceCategory
  width: number
  height: number
  pixelRatio?: number
  icon: string
  badge?: string
}

export const DEVICES: Device[] = [
  // Phones
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', brand: 'Apple', category: 'phone', width: 393, height: 852, pixelRatio: 3, icon: '📱', badge: 'Pro' },
  { id: 'iphone-14', name: 'iPhone 14', brand: 'Apple', category: 'phone', width: 390, height: 844, pixelRatio: 3, icon: '📱' },
  { id: 'iphone-se', name: 'iPhone SE', brand: 'Apple', category: 'phone', width: 375, height: 667, pixelRatio: 2, icon: '📱', badge: 'SE' },
  { id: 'galaxy-s24', name: 'Galaxy S24 Ultra', brand: 'Samsung', category: 'phone', width: 412, height: 915, pixelRatio: 3.5, icon: '📱', badge: 'Ultra' },
  { id: 'galaxy-s23', name: 'Galaxy S23', brand: 'Samsung', category: 'phone', width: 384, height: 854, pixelRatio: 3, icon: '📱' },
  { id: 'pixel-8', name: 'Pixel 8 Pro', brand: 'Google', category: 'phone', width: 412, height: 892, pixelRatio: 3.5, icon: '📱', badge: 'Pro' },
  { id: 'oneplus-12', name: 'OnePlus 12', brand: 'OnePlus', category: 'phone', width: 412, height: 919, pixelRatio: 3, icon: '📱' },
  { id: 'xiaomi-14', name: 'Xiaomi 14', brand: 'Xiaomi', category: 'phone', width: 393, height: 851, pixelRatio: 3, icon: '📱' },

  // Tablets
  { id: 'ipad-pro-13', name: 'iPad Pro 13"', brand: 'Apple', category: 'tablet', width: 1032, height: 1376, pixelRatio: 2, icon: '📟', badge: 'Pro' },
  { id: 'ipad-air', name: 'iPad Air', brand: 'Apple', category: 'tablet', width: 820, height: 1180, pixelRatio: 2, icon: '📟' },
  { id: 'ipad-mini', name: 'iPad Mini', brand: 'Apple', category: 'tablet', width: 744, height: 1133, pixelRatio: 2, icon: '📟', badge: 'Mini' },
  { id: 'galaxy-tab-s9', name: 'Galaxy Tab S9+', brand: 'Samsung', category: 'tablet', width: 928, height: 1280, pixelRatio: 2, icon: '📟', badge: '+' },
  { id: 'surface-pro', name: 'Surface Pro 9', brand: 'Microsoft', category: 'tablet', width: 1440, height: 960, pixelRatio: 2, icon: '📟', badge: 'Pro' },

  // Laptops
  { id: 'macbook-air-13', name: 'MacBook Air 13"', brand: 'Apple', category: 'laptop', width: 1280, height: 800, icon: '💻' },
  { id: 'macbook-pro-14', name: 'MacBook Pro 14"', brand: 'Apple', category: 'laptop', width: 1512, height: 982, icon: '💻', badge: 'Pro' },
  { id: 'macbook-pro-16', name: 'MacBook Pro 16"', brand: 'Apple', category: 'laptop', width: 1728, height: 1117, icon: '💻', badge: 'Pro' },
  { id: 'dell-xps-13', name: 'Dell XPS 13', brand: 'Dell', category: 'laptop', width: 1920, height: 1200, icon: '💻' },
  { id: 'thinkpad-x1', name: 'ThinkPad X1', brand: 'Lenovo', category: 'laptop', width: 2560, height: 1600, icon: '💻' },
  { id: 'surface-laptop', name: 'Surface Laptop 5', brand: 'Microsoft', category: 'laptop', width: 2256, height: 1504, icon: '💻' },

  // Desktop
  { id: 'fhd', name: 'Full HD 1080p', brand: 'Generic', category: 'desktop', width: 1920, height: 1080, icon: '🖥️', badge: 'FHD' },
  { id: 'qhd', name: 'QHD 2K', brand: 'Generic', category: 'desktop', width: 2560, height: 1440, icon: '🖥️', badge: '2K' },
  { id: '4k', name: '4K Ultra HD', brand: 'Generic', category: 'desktop', width: 3840, height: 2160, icon: '🖥️', badge: '4K' },
]

export const DEVICE_PRESETS = [
  { label: 'Mobile S', width: 320, height: 568, category: 'phone' as DeviceCategory },
  { label: 'Mobile M', width: 375, height: 667, category: 'phone' as DeviceCategory },
  { label: 'Mobile L', width: 425, height: 900, category: 'phone' as DeviceCategory },
  { label: 'Tablet', width: 768, height: 1024, category: 'tablet' as DeviceCategory },
  { label: 'Laptop S', width: 1024, height: 768, category: 'laptop' as DeviceCategory },
  { label: 'Laptop L', width: 1440, height: 900, category: 'laptop' as DeviceCategory },
  { label: 'Desktop', width: 1920, height: 1080, category: 'desktop' as DeviceCategory },
  { label: '4K', width: 2560, height: 1440, category: 'desktop' as DeviceCategory },
]

export const CATEGORY_COLORS: Record<DeviceCategory, string> = {
  phone: '#ff6584',
  tablet: '#43e97b',
  laptop: '#6c63ff',
  desktop: '#f9ca24',
}
