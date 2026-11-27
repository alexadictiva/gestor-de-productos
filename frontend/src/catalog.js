const mode = import.meta.env.VITE_DATA_MODE ?? (import.meta.env.DEV ? 'api' : 'demo')
export const isDemo = mode === 'demo'
const localSession = 'local-login-without-token'
const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
const productsPath = '/api/products'
const demoKey = 'techlab-catalog-demo-v1'
const seed = [
  ['Teclado mecánico K68', 'Periféricos', 69900, 24, 'Teclado compacto con conexión USB-C e iluminación regulable.'],
  ['Mouse inalámbrico M2', 'Periféricos', 24900, 36, 'Mouse ergonómico con receptor USB y sensibilidad ajustable.'],
  ['Auriculares Studio Lite', 'Audio', 52500, 12, 'Auriculares cerrados con almohadillas acolchadas.'],
  ['Hub USB-C 6 en 1', 'Conectividad', 38900, 0, 'Adaptador con HDMI, USB y lector de tarjetas.'],
  ['Monitor IPS 24″', 'Pantallas', 189900, 8, 'Monitor Full HD con panel IPS y entrada HDMI.'],
  ['Parlante portátil Mini', 'Audio', 31900, 16, 'Parlante Bluetooth compacto con batería recargable.'],
].map(([nombre, categoria, precio, stock, descripcion], index) => ({
  id: `demo-${index + 1}`, nombre, categoria, precio, stock, descripcion,
}))

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

const errorMessages = {
  400: 'Revisa los datos que enviaste.',
  401: 'Las credenciales son incorrectas o la sesión venció.',
  403: 'Tu cuenta no tiene permiso para realizar esta acción.',
  404: 'No se encontró el recurso solicitado.',
  500: 'La API tuvo un error al procesar la solicitud.',
}

async function request(path, { method = 'GET', token, body, signal } = {}) {
  const headers = { Accept: 'application/json' }
  if (token && token !== localSession) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  let response
  try {
    response = await fetch(`${apiUrl}${path}`, {
      method, headers, signal, body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error(`No se pudo conectar con ${apiUrl}. Revisa que la API esté iniciada y que permita el origen del frontend.`)
  }

  const payload = response.headers.get('content-type')?.includes('json')
    ? await response.json().catch(() => null)
    : null
  if (!response.ok) {
    const message = payload?.message || payload?.error
    throw new ApiError(typeof message === 'string' ? message : errorMessages[response.status] || 'La solicitud falló.', response.status)
  }
  if (method === 'GET' && payload === null) throw new Error('La API no devolvió una respuesta JSON válida.')
  return payload?.data ?? payload
}

function readDemo() {
  const saved = localStorage.getItem(demoKey)
  return saved === null ? seed : JSON.parse(saved)
}

function writeDemo(products) {
  localStorage.setItem(demoKey, JSON.stringify(products))
}

function findDemo(id, products = readDemo()) {
  const product = products.find((item) => item.id === id)
  if (!product) throw new ApiError('No se encontró el producto.', 404)
  return product
}

function validateProduct(product) {
  if (!product || (typeof product.id !== 'string' && typeof product.id !== 'number') || String(product.id).trim() === '' || typeof product.nombre !== 'string') {
    throw new Error('La API debe enviar un id y un nombre para cada producto.')
  }
  if (['categoria', 'descripcion'].some((key) => product[key] != null && typeof product[key] !== 'string')) {
    throw new Error('La categoría y la descripción del producto deben ser texto.')
  }
  return product
}

export const catalog = {
  async login(credentials) {
    if (isDemo) return 'demo'
    const result = await request('/api/auth/login', { method: 'POST', body: credentials })
    const token = typeof result === 'string' ? result : result?.token
    const normalized = typeof token === 'string' ? token.trim().replace(/^Bearer\s+/i, '') : ''
    if (!normalized && import.meta.env.DEV && result?.message === 'Acceso permitido') return localSession
    if (!normalized) throw new Error('El login no devolvió un token válido.')
    return normalized
  },
  async list(token, signal) {
    if (isDemo) return readDemo()
    const result = await request(productsPath, { token, signal })
    if (!Array.isArray(result)) throw new Error('La API debe devolver una lista de productos.')
    return result.map(validateProduct)
  },
  async get(id, token, signal) {
    if (isDemo) return findDemo(id)
    return validateProduct(await request(`${productsPath}/${encodeURIComponent(id)}`, { token, signal }))
  },
  async create(product, token) {
    if (isDemo) {
      writeDemo([...readDemo(), { ...product, id: crypto.randomUUID() }])
      return
    }
    await request(`${productsPath}/create`, { method: 'POST', token, body: product })
  },
  async update(id, product, token) {
    if (isDemo) {
      const products = readDemo()
      findDemo(id, products)
      writeDemo(products.map((item) => item.id === id ? { ...product, id } : item))
      return
    }
    await request(`${productsPath}/update/${encodeURIComponent(id)}`, { method: 'PATCH', token, body: product })
  },
  async remove(id, token) {
    if (isDemo) {
      const products = readDemo()
      findDemo(id, products)
      writeDemo(products.filter((item) => item.id !== id))
      return
    }
    await request(`${productsPath}/${encodeURIComponent(id)}`, { method: 'DELETE', token })
  },
}
