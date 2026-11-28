import { useCallback, useEffect, useRef, useState } from 'react'
import { catalog, isDemo } from './catalog.js'
import Icon from './Icon.jsx'

const sessionKey = isDemo ? 'techlab-demo-session' : 'techlab-jwt-session'
const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 2 })
const number = new Intl.NumberFormat('es-AR')
const productFields = [
  { name: 'nombre', label: 'Nombre', maxLength: 100, placeholder: 'Ej. Teclado mecánico', required: true },
  { name: 'categoria', label: 'Categoría', maxLength: 60, placeholder: 'Ej. Periféricos', required: true },
  { name: 'precio', label: 'Precio (ARS)', type: 'number', min: 0, step: '0.01', required: true },
  { name: 'stock', label: 'Stock', type: 'number', min: 0, step: '1', required: true },
]

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 text-white"><Icon name="layers" /></span>
      <span className="text-xl font-bold tracking-tight text-white">TechLab</span>
    </div>
  )
}

function ModeLabel() {
  return <span className="mode-label"><span className="size-1.5 rounded-full bg-current" />{isDemo ? 'Modo demo' : 'Modo API'}</span>
}

function Login({ onLogin, message }) {
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setPending(true)
    setError('')
    try {
      onLogin(await catalog.login({ email: String(fields.get('email') ?? '').trim(), password: fields.get('password') ?? '' }))
    } catch (failure) {
      setError(failure.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-12">
      <section className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 bg-sidebar px-6 py-5"><Brand /></div>
        <div className="space-y-5 p-6 sm:p-8">
          <ModeLabel />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Iniciar sesión</h1>
            <p className="mt-1 text-sm text-slate-600">{isDemo ? 'Vuelve al catálogo de demostración.' : 'Ingresa tus credenciales para administrar el catálogo.'}</p>
          </div>
          {(error || message) && <p className="notice" role="alert">{error || message}</p>}
          <form className="space-y-4" onSubmit={submit}>
            {!isDemo && <>
              <label className="field">Correo electrónico<input name="email" type="email" autoComplete="username" required /></label>
              <label className="field">Contraseña<input name="password" type="password" autoComplete="current-password" required /></label>
            </>}
            <button className="primary w-full" disabled={pending}>{pending ? 'Entrando…' : isDemo ? 'Entrar a la demo' : 'Iniciar sesión'}</button>
          </form>
        </div>
      </section>
    </main>
  )
}

function Sidebar({ onLogout }) {
  return (
    <aside className="bg-sidebar text-white md:sticky md:top-0 md:flex md:h-dvh md:flex-col">
      <div className="mx-auto flex items-center justify-between gap-4 px-4 py-4 sm:px-6 md:block md:py-7">
        <Brand />
        <button className="side-action md:hidden" onClick={onLogout} aria-label="Cerrar sesión" title="Cerrar sesión"><Icon name="logout" /></button>
      </div>
      <nav aria-label="Principal" className="hidden px-4 md:block">
        <a className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-3 text-sm font-semibold text-indigo-100" href="#catalogo" aria-current="page"><Icon name="grid" /> Catálogo</a>
      </nav>
      <div className="mt-auto hidden border-t border-white/10 p-4 md:block">
        <button className="side-action w-full" onClick={onLogout}><Icon name="logout" /> Cerrar sesión</button>
      </div>
    </aside>
  )
}

function Summary({ products, categories }) {
  const items = [
    { label: 'Productos', value: products.length, icon: 'box', color: 'bg-indigo-50 text-indigo-700' },
    { label: 'Categorías', value: categories.length, icon: 'layers', color: 'bg-sky-50 text-sky-700' },
    { label: 'Sin stock', value: products.filter((product) => product.stock === 0).length, icon: 'alert', color: 'bg-amber-50 text-amber-700' },
  ]
  return (
    <dl className="grid grid-cols-3 gap-2 sm:gap-4">
      {items.map(({ label, value, icon, color }) => (
        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-4" key={label}>
          <span className={`grid size-8 shrink-0 place-items-center rounded-lg sm:size-10 ${color}`}><Icon name={icon} className="size-4 sm:size-5" /></span>
          <div><dt className="text-xs font-medium whitespace-nowrap text-slate-600 sm:text-sm">{label}</dt><dd className="mt-0.5 text-xl leading-none font-bold tabular-nums sm:text-2xl">{number.format(value)}</dd></div>
        </div>
      ))}
    </dl>
  )
}

function ProductName({ product }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600"><Icon name="box" className="size-4" /></span>
      <span className="min-w-0 font-semibold break-words">{product.nombre}</span>
    </div>
  )
}

function Stock({ value }) {
  if (!Number.isFinite(value)) return '—'
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${value === 0 ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}`}>{value === 0 ? 'Sin stock' : `${number.format(value)} uds.`}</span>
}

function Price({ value }) {
  return Number.isFinite(value) ? money.format(value) : '—'
}

function Actions({ product, onAction }) {
  return (
    <div className="flex justify-end gap-1">
      {[['view', 'eye', 'Ver'], ['edit', 'edit', 'Editar'], ['delete', 'trash', 'Eliminar']].map(([action, icon, label]) => (
        <button key={action} className={`icon-button ${action === 'delete' ? 'hover:bg-rose-50 hover:text-rose-700' : ''}`} type="button" onClick={() => onAction(action, product)} title={label} aria-label={`${label} ${product.nombre}`}><Icon name={icon} className="size-4" /></button>
      ))}
    </div>
  )
}

function ProductList({ products, onAction }) {
  return (
    <>
      <table className="hidden w-full table-fixed text-left text-sm lg:table">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
          <tr>{[['Producto', 'w-[32%]'], ['Categoría', 'w-[18%]'], ['Precio', 'w-[17%]'], ['Stock', 'w-[15%]'], ['Acciones', 'w-[18%] text-right']].map(([label, layout]) => <th key={label} scope="col" className={`px-5 py-3 ${layout}`}>{label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50/70">
              <td className="px-5 py-3"><ProductName product={product} /></td>
              <td className="px-5 py-3 break-words text-slate-600">{product.categoria || '—'}</td>
              <td className="px-5 py-3 font-medium break-words tabular-nums"><Price value={product.precio} /></td>
              <td className="px-5 py-3"><Stock value={product.stock} /></td>
              <td className="px-5 py-3"><Actions product={product} onAction={onAction} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-slate-100 lg:hidden">
        {products.map((product) => (
          <li key={product.id} className="space-y-2 p-4">
            <ProductName product={product} />
            <div className="pl-12 text-sm break-words text-slate-600">{product.categoria || '—'}</div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="flex flex-wrap items-center gap-2 font-medium"><Price value={product.precio} /><Stock value={product.stock} /></div>
              <Actions product={product} onAction={onAction} />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function ProductDialog({ selection, token, onClose, onSaved, onExpired }) {
  const dialog = useRef(null)
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { action, item } = selection
  const isRead = action === 'view'
  const isDelete = action === 'delete'
  const title = { view: 'Detalle del producto', edit: 'Editar producto', create: 'Nuevo producto', delete: 'Eliminar producto' }[action]

  useEffect(() => {
    dialog.current.showModal()
  }, [])

  useEffect(() => {
    if (!isRead) return
    const controller = new AbortController()
    catalog.get(item.id, token, controller.signal).then((result) => {
      if (!controller.signal.aborted) setProduct(result)
    }).catch((failure) => {
      if (controller.signal.aborted) return
      if (failure.status === 401) onExpired()
      else setError(failure.message)
    })
    return () => controller.abort()
  }, [isRead, item, token, onExpired])

  function dismiss(event) {
    event?.preventDefault()
    if (!busy) onClose()
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    const fields = new FormData(event.currentTarget)
    const values = isDelete ? null : {
      nombre: fields.get('nombre').trim(),
      categoria: fields.get('categoria').trim(),
      precio: Number(fields.get('precio')),
      stock: Number(fields.get('stock')),
      descripcion: fields.get('descripcion').trim(),
    }
    if (values && (!values.nombre || !values.categoria || !Number.isFinite(values.precio) || !Number.isSafeInteger(values.stock))) {
      setError('Ingresa un nombre y una categoría, un precio válido y un stock entero.')
      return
    }
    if (!isDemo && action === 'create' && !values.descripcion) {
      setError('Ingresa una descripción para crear el producto.')
      return
    }
    setBusy(true)
    try {
      if (isDelete) await catalog.remove(item.id, token)
      else if (action === 'edit') await catalog.update(item.id, values, token)
      else await catalog.create(values, token)
      onSaved({ create: 'Producto creado.', edit: 'Producto actualizado.', delete: 'Producto eliminado.' }[action])
    } catch (failure) {
      if (failure.status === 401) onExpired()
      else setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <dialog ref={dialog} className="product-dialog" onCancel={dismiss} aria-labelledby="dialog-title">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
        <h2 id="dialog-title" className="text-lg font-bold">{title}</h2>
        <button type="button" className="icon-button" aria-label="Cerrar" onClick={dismiss} disabled={busy}><Icon name="close" /></button>
      </div>
      <div className="p-5 sm:p-6">
        {error && <p className="notice mb-4" role="alert">{error}</p>}
        {isRead ? (
          product ? <div className="space-y-5">
            <ProductName product={product} />
            <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div><dt className="text-slate-600">Categoría</dt><dd className="mt-1 font-medium break-words">{product.categoria || '—'}</dd></div>
              <div><dt className="text-slate-600">Precio</dt><dd className="mt-1 font-medium break-words"><Price value={product.precio} /></dd></div>
              <div><dt className="text-slate-600">Stock</dt><dd className="mt-1"><Stock value={product.stock} /></dd></div>
              {product.descripcion && <div className="col-span-full"><dt className="text-slate-600">Descripción</dt><dd className="mt-1 break-words whitespace-pre-wrap">{product.descripcion}</dd></div>}
            </dl>
          </div> : !error && <p className="text-sm text-slate-600" role="status">Cargando detalle…</p>
        ) : (
          <form onSubmit={submit}>
            {isDelete ? <p className="text-sm wrap-anywhere text-slate-700">¿Quieres eliminar <strong>{item.nombre}</strong> del catálogo? Esta acción es permanente.</p> : (
              <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
                {productFields.map(({ name, label, ...attributes }) => <label className="field" key={name}>{label}<input name={name} defaultValue={item?.[name] ?? ''} {...attributes} /></label>)}
                <label className="field sm:col-span-2">Descripción<textarea name="descripcion" rows="3" maxLength="600" defaultValue={item?.descripcion ?? ''} required={!isDemo && action === 'create'} /></label>
              </fieldset>
            )}
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button className="secondary" type="button" onClick={dismiss} disabled={busy}>Cancelar</button>
              <button className={isDelete ? 'danger' : 'primary'} disabled={busy}>{busy ? 'Procesando…' : isDelete ? 'Eliminar producto' : 'Guardar producto'}</button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}

export default function App() {
  const [token, setToken] = useState(() => sessionStorage.getItem(sessionKey) ?? (isDemo ? 'demo' : ''))
  const [sessionMessage, setSessionMessage] = useState('')
  const [catalogState, setCatalogState] = useState({ products: [], loading: true, error: '' })
  const [revision, setRevision] = useState(0)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [selection, setSelection] = useState(null)
  const [notice, setNotice] = useState('')

  const endSession = useCallback((expired = false) => {
    sessionStorage.setItem(sessionKey, '')
    setToken('')
    setSelection(null)
    setSearch('')
    setCategory('')
    setNotice('')
    setSessionMessage(expired ? 'Tu sesión venció. Inicia sesión de nuevo.' : '')
    setCatalogState({ products: [], loading: true, error: '' })
  }, [])
  const expireSession = useCallback(() => endSession(true), [endSession])

  useEffect(() => {
    if (!token) return
    const controller = new AbortController()
    catalog.list(token, controller.signal).then((products) => {
      if (controller.signal.aborted) return
      setCatalogState({ products, loading: false, error: '' })
      setCategory((current) => products.some((product) => product.categoria === current) ? current : '')
    }).catch((failure) => {
      if (controller.signal.aborted) return
      if (failure.status === 401) expireSession()
      else setCatalogState({ products: [], loading: false, error: failure.message })
    })
    return () => controller.abort()
  }, [token, revision, expireSession])

  function startSession(nextToken) {
    sessionStorage.setItem(sessionKey, nextToken)
    setSessionMessage('')
    setToken(nextToken)
  }

  function reload() {
    setCatalogState((current) => ({ ...current, loading: true, error: '' }))
    setRevision((current) => current + 1)
  }

  function onSaved(message) {
    setSelection(null)
    setNotice(message)
    reload()
  }

  if (!token) return <Login onLogin={startSession} message={sessionMessage} />

  const { products, loading, error } = catalogState
  const categories = [...new Set(products.map((product) => product.categoria).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'))
  const query = search.trim().toLocaleLowerCase('es')
  const visible = products.filter((product) => (!category || product.categoria === category) && product.nombre.toLocaleLowerCase('es').includes(query))
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[206px_minmax(0,1fr)] xl:grid-cols-[228px_minmax(0,1fr)]">
      <Sidebar onLogout={() => endSession()} />
      <div className="min-w-0">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex min-h-14 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-slate-600"><span className="hidden sm:inline">Administración</span><Icon name="chevron" className="hidden size-3.5 sm:block" /><span className="font-semibold text-slate-900">Catálogo</span></div>
            <ModeLabel />
          </div>
        </header>
        <main id="catalogo" className="mx-auto max-w-[1400px] space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Catálogo de productos</h1>
              <p className="mt-1.5 text-sm text-slate-600">Administra los productos, precios y stock de tu tienda.</p>
            </div>
            <button className="primary w-full sm:w-auto" type="button" onClick={() => setSelection({ action: 'create' })}><Icon name="plus" className="size-4" /> Nuevo producto</button>
          </div>
          {!error && (products.length > 0 || !loading) && <Summary products={products} categories={categories} />}
          {notice && <div role="status" className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900"><Icon name="check" className="size-4" />{notice}<button className="icon-button ml-auto" type="button" onClick={() => setNotice('')} aria-label="Descartar aviso"><Icon name="close" className="size-4" /></button></div>}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white" aria-labelledby="products-title" aria-busy={loading}>
            <div className="space-y-3 px-4 py-4 sm:px-5">
              <h2 id="products-title" className="text-lg font-bold">Productos</h2>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <label className="relative sm:w-72">
                  <span className="sr-only">Buscar productos por nombre</span>
                  <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500" />
                  <input className="form-control w-full pl-9" type="search" placeholder="Buscar por nombre…" value={search} onChange={(event) => setSearch(event.target.value)} />
                </label>
                <label className="sm:max-w-56">
                  <span className="sr-only">Filtrar por categoría</span>
                  <select className="form-control w-full truncate" value={category} onChange={(event) => setCategory(event.target.value)}>
                    <option value="">Todas las categorías</option>
                    {categories.map((value) => <option key={value}>{value}</option>)}
                  </select>
                </label>
              </div>
            </div>
            {loading ? <p className="border-t border-slate-100 p-6 text-sm text-slate-600" role="status">Cargando productos…</p>
              : error ? <div className="space-y-3 border-t border-slate-100 p-5"><p className="notice" role="alert">{error}</p><button type="button" className="secondary" onClick={reload}>Reintentar</button></div>
                : visible.length ? <ProductList products={visible} onAction={(action, item) => setSelection({ action, item })} />
                  : <p className="border-t border-slate-100 p-6 text-sm text-slate-600">{products.length ? 'No hay productos que coincidan con los filtros.' : 'Todavía no hay productos en el catálogo.'}</p>}
            {!loading && !error && <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-600">{number.format(visible.length)} de {number.format(products.length)} productos</p>}
          </section>
        </main>
      </div>
      {selection && <ProductDialog selection={selection} token={token} onClose={() => setSelection(null)} onSaved={onSaved} onExpired={expireSession} />}
    </div>
  )
}
