'use client'
import { useState, useEffect } from 'react'
import { ordersApi, api, rentalsApi } from '@/lib/api'
import { useLangStore } from '@/store/lang.store'
import { useUI } from '@/components/ui/UIProvider'
import { Icon } from '@/components/ui/Icon'

const STATUS_STYLE: Record<string, {bg:string,color:string}> = {
  pending:        { bg:'#FAEEDA', color:'#633806' },
  paid:           { bg:'#EAF3DE', color:'#27500A' },
  shipped:        { bg:'#E6F1FB', color:'#0C447C' },
  delivered:      { bg:'#EAF3DE', color:'#27500A' },
  returned:       { bg:'#f1edec', color:'#5e5e5b' },
  cancelled:      { bg:'#FCEBEB', color:'#791F1F' },
  active:         { bg:'#EAF3DE', color:'#27500A' },
  pending_return: { bg:'#FAEEDA', color:'#633806' },
  overdue:        { bg:'#FCEBEB', color:'#791F1F' },
}

type ReturnCondition = 'good' | 'damaged' | 'lost' | 'late'

// Feste Storno-Gründe (Code muss mit dem Backend übereinstimmen).
const CANCEL_REASONS: { code: string; de: string; en: string }[] = [
  { code: 'out_of_stock',   de: 'Nicht mehr auf Lager',                  en: 'Out of stock' },
  { code: 'damaged',        de: 'Artikel beschädigt / Qualitätsmangel',  en: 'Item damaged / quality issue' },
  { code: 'shipping_issue', de: 'Versand nicht möglich (Adresse/Region)', en: 'Cannot ship (address/region)' },
  { code: 'pricing_error',  de: 'Preis- oder Angebotsfehler',            en: 'Pricing or listing error' },
  { code: 'other',          de: 'Sonstiger Grund',                       en: 'Other reason' },
]

export default function MerchantOrdersPage() {
  const { toast, confirm } = useUI()
  const { t } = useLangStore()
  const [orders, setOrders]   = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab]         = useState<'purchase'|'rental'>('rental')
  const [updating, setUpdating] = useState<string|null>(null)
  const [msg, setMsg]         = useState('')

  // DHL Modal
  const [shipModal, setShipModal]   = useState<string|null>(null)
  const [trackingNum, setTrackingNum] = useState('')

  // Return Modal
  const [returnModal, setReturnModal] = useState<{orderId:string, rentalId:string}|null>(null)
  const [returnCondition, setReturnCondition] = useState<ReturnCondition>('good')
  const [damageNotes, setDamageNotes] = useState('')
  const [damagePhotos, setDamagePhotos] = useState<File[]>([])

  // Damage Report
  const [damageReport, setDamageReport] = useState<{rentalId:string,orderId:string}|null>(null)
  const [damageDesc, setDamageDesc]     = useState('')
  const [damageSev, setDamageSev]       = useState('minor')
  const [sendingReport, setSendingReport] = useState(false)

  // Storno Modal (Händler)
  const [cancelModal, setCancelModal] = useState<{orderId:string, isRental:boolean}|null>(null)
  const [cancelReason, setCancelReason] = useState('out_of_stock')
  const [cancelNote, setCancelNote]     = useState('')
  const [cancelling, setCancelling]     = useState(false)

  // Mieten, für die KEINE neue Schadensmeldung mehr möglich ist (offene
  // Meldung läuft bereits ODER die Kaution wurde final entschieden).
  const [blockedRentals, setBlockedRentals] = useState<Set<string>>(new Set())

  const loadBlockedRentals = () => {
    api.get('/damage-reports/my-reports')
      .then(({ data }: any) => {
        const s = new Set<string>()
        ;(data || []).forEach((r: any) => {
          const depositResolved = ['released', 'retained', 'partially_retained'].includes(r.depositStatus)
          const openReport = r.status === 'open' || r.status === 'reviewing'
          if (depositResolved || openReport) s.add(r.rentalId)
        })
        setBlockedRentals(s)
      })
      .catch(() => {})
  }

  const load = () => {
    setLoading(true)
    ordersApi.myMerchantOrders()
      .then(({ data }: any) => setOrders(data || []))
      .catch(() => {})
      .finally(() => setLoading(false))
    loadBlockedRentals()
  }

  useEffect(() => { load() }, [])

  const notify = (text: string, type: 'success'|'error'|'info' = 'success') => { toast(text, type); setMsg(text); setTimeout(() => setMsg(''), 4000) }

  const handleShip = async () => {
    if (!shipModal || !trackingNum.trim()) return
    setUpdating(shipModal)
    try {
      const { data } = await api.patch(`/orders/${shipModal}/ship`, { trackingNumber: trackingNum.trim() }) as any
      notify(data.message)
      setOrders(o => o.map(x => x.id === shipModal ? { ...x, status:'shipped', trackingNumber: trackingNum.trim() } : x))
      setShipModal(null); setTrackingNum('')
    } catch (e: any) { notify(e.response?.data?.message || 'Fehler') }
    finally { setUpdating(null) }
  }

  const handleCancel = async () => {
    if (!cancelModal) return
    setCancelling(true)
    try {
      const { data } = await ordersApi.merchantCancel(cancelModal.orderId, cancelReason, cancelNote.trim() || undefined) as any
      notify(data.message || t('Bestellung storniert — Kunde wurde benachrichtigt', 'Order cancelled — customer notified'))
      setOrders(o => o.map(x => x.id === cancelModal.orderId ? { ...x, status:'cancelled' } : x))
      setCancelModal(null); setCancelReason('out_of_stock'); setCancelNote('')
    } catch (e: any) {
      notify(e.response?.data?.message || t('Storno fehlgeschlagen', 'Cancellation failed'), 'error')
    } finally { setCancelling(false) }
  }

  const confirmReturn = async () => {
    if (!returnModal) return
    setUpdating(returnModal.rentalId)
    try {
      // Feature 6: neuer beidseitiger Bestätigungs-Endpoint.
      // Bei "good" wird die Kaution nur zurückgezahlt, wenn auch der
      // Kunde bestätigt hat. Bei damaged/lost geht es an den Admin.
      const res = await rentalsApi.confirmReturnMerchant(
        returnModal.rentalId,
        returnCondition,
        damageNotes || undefined,
      )

      // Bei JEDEM Problem (beschädigt / verspätet / nicht zurückgekommen) eine
      // Schadensmeldung für den Admin anlegen — AUCH ohne Notiz/Fotos. Sonst
      // sieht der Admin "verspätet" oder "nicht zurückgekommen" nie, weil ohne
      // Notiz/Foto gar keine Meldung erstellt wurde (der eigentliche Fehler).
      if (returnCondition !== 'good') {
        try {
          const fd = new FormData()
          fd.append('rentalId', returnModal.rentalId)
          fd.append('description', damageNotes || `Zustand: ${returnCondition}`)
          fd.append('severity', returnCondition === 'lost' ? 'lost' : returnCondition === 'late' ? 'late' : 'moderate')
          damagePhotos.forEach(f => fd.append('photos', f))
          await api.post('/damage-reports', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        } catch (e:any) {
          // Fehler NICHT verschlucken — sonst merkt niemand, dass die Meldung fehlt.
          notify(t('Achtung: Meldung an den Admin konnte nicht erstellt werden — bitte erneut versuchen',
                   'Warning: could not create the admin report — please try again'))
        }
      }

      const needsReview = (res as any)?.data?.requiresAdminReview
      notify(
        returnCondition === 'good'
          ? 'Erhalt bestätigt — Kaution wird zurückgezahlt, sobald auch der Kunde bestätigt hat ✓'
          : needsReview
            ? 'Problem gemeldet — der Admin prüft die Kaution'
            : 'Schadensmeldung eingereicht',
      )
      setReturnModal(null); setReturnCondition('good'); setDamageNotes(''); setDamagePhotos([])
      load()
    } catch (e: any) { notify(e.response?.data?.message || 'Fehler bei Rückgabe') }
    finally { setUpdating(null) }
  }

  const submitDamageReport = async () => {
    if (!damageReport || !damageDesc.trim()) return
    setSendingReport(true)
    try {
      const fd = new FormData()
      fd.append('rentalId', damageReport.rentalId)
      fd.append('description', damageDesc)
      fd.append('severity', damageSev)
      damagePhotos.forEach(f => fd.append('photos', f))
      const rid = damageReport.rentalId
      await api.post('/damage-reports', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      notify(t('Schadensmeldung gesendet','Damage report sent'))
      setDamageReport(null); setDamageDesc(''); setDamageSev('minor'); setDamagePhotos([])
      setBlockedRentals(prev => new Set(prev).add(rid)) // Button sofort ausblenden
      loadBlockedRentals()
    } catch (e: any) { notify(e.response?.data?.message || 'Fehler') }
    finally { setSendingReport(false) }
  }

  const badge = (status: string) => {
    const s = STATUS_STYLE[status] || { bg:'#f1edec', color:'#5e5e5b' }
    return (
      <span style={{ fontSize:10, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.08em', padding:'3px 10px', background:s.bg, color:s.color }}>
        {status}
      </span>
    )
  }

  const purchases = orders.filter(o => o.type === 'purchase')
  const rentals   = orders.filter(o => o.type === 'rental')
  const displayed = tab === 'purchase' ? purchases : rentals

  // Offene Aktionen je Bestellung (für die Benachrichtigungs-Badges an den Tabs):
  // überfällig (rot), zu versenden / Rückgabe bestätigen (bernstein).
  const orderAction = (o: any): 'overdue' | 'amber' | null => {
    const r = o.rentals?.[0] || o.rental
    if (r?.status === 'overdue') return 'overdue'
    if (o.status === 'paid') return 'amber'
    if (o.type === 'rental' && r && (r.customerConfirmedReturn || r.status === 'pending_return')
        && o.status !== 'returned' && r.status !== 'returned') return 'amber'
    return null
  }
  const tabAlerts = (list: any[]) => {
    let red = 0, amber = 0
    list.forEach(o => { const a = orderAction(o); if (a === 'overdue') red++; else if (a === 'amber') amber++ })
    return { red, amber, total: red + amber }
  }
  const rentalAlerts   = tabAlerts(rentals)
  const purchaseAlerts = tabAlerts(purchases)

  return (
    <div>
      <h1 style={{ fontFamily:"'Playfair Display', serif", fontSize:28, fontWeight:700, marginBottom:4 }}>{t('Bestellungen','Orders')}</h1>
      <p style={{ color:'#5e5e5b', fontSize:14, marginBottom:24 }}>{t('Eingehende Bestellungen verwalten','Manage incoming orders from customers')}</p>

      {msg && (
        <div style={{ padding:'12px 16px', background:'#EAF3DE', color:'#27500A', fontSize:13, marginBottom:16, display:'flex', justifyContent:'space-between' }}>
          {msg}
          <button onClick={() => setMsg('')} style={{ background:'none', border:'none', cursor:'pointer' }}>×</button>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display:'flex', borderBottom:'1px solid #c4c7c7', marginBottom:24 }}>
        {([
          ['rental',   t('Mieten','Rentals'),   rentals.length,   rentalAlerts],
          ['purchase', t('Käufe','Purchases'),   purchases.length, purchaseAlerts],
        ] as const).map(([id, label, count, alerts]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 20px', fontSize:12, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em', background:'none', border:'none', cursor:'pointer', borderBottom:`2px solid ${tab===id?'#1c1b1b':'transparent'}`, color:tab===id?'#1c1b1b':'#5e5e5b', marginBottom:-1 }}>
            {label}
            <span style={{ fontSize:10, background:'#f1edec', color:'#5e5e5b', padding:'1px 6px', borderRadius:8 }}>{count}</span>
            {alerts.total > 0 && (
              <span title={t(`${alerts.total} Vorgänge zu bearbeiten`, `${alerts.total} actions to handle`)}
                style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:10, fontWeight:700, color:'#fff', padding:'2px 8px', borderRadius:8,
                  background: alerts.red > 0 ? '#ba1a1a' : '#b9791a' }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:'#fff', display:'inline-block' }} />
                {alerts.total} {t('Neu','New')}
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {[1,2,3].map(i => <div key={i} style={{ height:100, background:'#f1edec', borderRadius:4 }} />)}
        </div>
      ) : displayed.length === 0 ? (
        <div style={{ textAlign:'center', padding:'64px 0', border:'1px solid #c4c7c7', color:'#5e5e5b' }}>
          <Icon name="package_2" style={{ fontSize:'clamp(24px,3vw,40px)', display:'inline-block', marginBottom:12, color:'#c4c7c7' }} />
          No {tab} orders yet
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {displayed.map((order: any) => {
            const rental = order.rentals?.[0] || order.rental
            // Verlängerungen brauchen KEINEN Versand — das Kleid ist beim Kunden
            const isExtension = order.isExtension === true
            const canShip = !isExtension
              && (order.status === 'paid' || order.status === 'pending')
              && !order.trackingNumber
            // Storno nur solange NICHT versandt (danach ist es ein Rückgabe-Fall).
            const canCancel = !isExtension
              && (order.status === 'paid' || order.status === 'pending')

            // Benachrichtigung je Bestellung — semantische Farbe:
            // Rot = dringend (überfällig), Bernstein = normale Aktion nötig.
            const isOverdue = rental?.status === 'overdue'
            const needsShip = order.status === 'paid'
            const needsReturnConfirm = order.type === 'rental' && rental
              && (rental.customerConfirmedReturn || rental.status === 'pending_return')
              && order.status !== 'returned' && rental.status !== 'returned'
            const needsAction = isOverdue || needsShip || needsReturnConfirm
            const alert = isOverdue
              ? { bg:'#fbe9e7', fg:'#ba1a1a', border:'#f3bdb6', label:t('Überfällig — Rückgabe ausstehend','Overdue — return pending') }
              : needsShip
                ? { bg:'#FDF3E2', fg:'#8a5a0a', border:'#f0dcb8', label:t('Aktion nötig — bitte versenden','Action needed — please ship') }
                : { bg:'#FDF3E2', fg:'#8a5a0a', border:'#f0dcb8', label:t('Aktion nötig — Rückgabe bestätigen','Action needed — confirm return') }

            return (
              <div key={order.id} style={{ background:'#fff', border:`1px solid ${needsAction ? alert.border : '#c4c7c7'}` }}>
                {needsAction && (
                  <div style={{ padding:'8px 20px', background:alert.bg, color:alert.fg, fontSize:12, fontWeight:600, display:'flex', alignItems:'center', gap:7 }}>
                    <span style={{ width:8, height:8, borderRadius:'50%', background:alert.fg, display:'inline-block', flexShrink:0 }} />
                    {alert.label}
                  </div>
                )}
                {isExtension && (
                  <div style={{ padding:'8px 20px', background:'#FAEEDA', color:'#8a5a00', fontSize:12, fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                    <Icon name="more_time" style={{ fontSize:16 }} />
                    Mietverlängerung — kein Versand nötig, der Artikel ist bereits beim Kunden
                  </div>
                )}

                {/* Product Info */}
                <div style={{ padding:'16px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #f1edec' }}>
                  <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                    <div style={{ width:44, height:56, background:'#f1edec', flexShrink:0 }} />
                    <div>
                      <p style={{ fontFamily:"'Playfair Display', serif", fontWeight:600, fontSize:15, marginBottom:2 }}>
                        {order.productVariant?.product?.title || 'Product'}
                      </p>
                      <p style={{ fontSize:11, color:'#5e5e5b', textTransform:'uppercase', letterSpacing:'0.08em' }}>
                        {order.productVariant?.size} · {order.productVariant?.color}
                      </p>
                      <p style={{ fontSize:12, color:'#9e9e9b', marginTop:2 }}>
                        Kunde: {order.user?.firstName} {order.user?.lastName}
                      </p>
                      {order.shippingAddress && (
                        <div style={{ marginTop:6, padding:'5px 8px', background:'#f7f3f2', border:'1px solid #e8e3e1', fontSize:11, display:'flex', alignItems:'center', gap:4 }}>
                          <Icon name="location_on" style={{ fontSize:12, color:'#9E896A', flexShrink:0 }} />
                          <span>{order.shippingAddress.street}, {order.shippingAddress.zip} {order.shippingAddress.city}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ minWidth: 150, textAlign: 'right' }}>
                    {(() => {
                      // Aufschlüsselung. Primär die echten Backend-Werte nutzen;
                      // nur wenn merchantAmount fehlt, selbst nachrechnen.
                      const total = Number(order.totalPrice || 0)
                      const isRentalOrder = order.type === 'rental'
                      const rate = isRentalOrder ? 0.10 : 0.15
                      // Versand: bei Kauf am Order gespeichert, sonst vom Produkt
                      const ship = Number(
                        order.shippingCost ?? order.productVariant?.product?.shippingCost ?? 0
                      )
                      // Provision NIE auf Versand — gilt für Miete UND Kauf
                      const base = Math.max(0, total - ship)
                      const commission = Number(order.commissionAmount) > 0
                        ? Number(order.commissionAmount)
                        : Math.round(base * rate * 100) / 100
                      const merchant = Number(order.merchantAmount) > 0
                        ? Number(order.merchantAmount)
                        : Math.round((total - commission) * 100) / 100

                      // Rückabgewickelt = kein Anteil für den Händler. Eine normale
                      // Miet-Rückgabe (rental + returned) bleibt dagegen verdient.
                      const reversed =
                        order.status === 'cancelled' ||
                        order.status === 'refunded' ||
                        (order.type !== 'rental' && order.status === 'returned')

                      return (
                        <>
                          <p style={{ fontSize: 11, color: '#9e9e9b', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                            <span>{t('Kunde zahlte','Customer paid')}</span>
                            <span style={{ color: '#5e5e5b' }}>€{total.toFixed(2)}</span>
                          </p>
                          {ship > 0 && (
                            <p style={{ fontSize: 11, color: '#9e9e9b', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                              <span>{t('davon Versand','incl. shipping')}</span>
                              <span style={{ color: '#5e5e5b' }}>€{ship.toFixed(2)}</span>
                            </p>
                          )}
                          <p style={{ fontSize: 11, color: '#9e9e9b', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                            <span>{t('Provision','Commission')} ({Math.round(rate * 100)}%)</span>
                            <span style={{ color: '#b23b3b' }}>−€{commission.toFixed(2)}</span>
                          </p>
                          <div style={{ borderTop: '1px solid #ece7e5', marginTop: 4, paddingTop: 4, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                            <span style={{ fontSize: 11, fontWeight: 600, color: '#1c1b1b' }}>{t('Dein Anteil','Your share')}</span>
                            {reversed ? (
                              <span style={{ display:'flex', alignItems:'baseline', gap:6 }}>
                                <span style={{ textDecoration:'line-through', color:'#bbb', fontSize:13 }}>€{merchant.toFixed(2)}</span>
                                <span style={{ fontWeight: 700, fontSize: 19, color: '#b23b3b' }}>€0,00</span>
                              </span>
                            ) : (
                              <span style={{ fontWeight: 700, fontSize: 19, color: '#064E3B' }}>€{merchant.toFixed(2)}</span>
                            )}
                          </div>
                          {reversed && (
                            <p style={{ fontSize: 10, color: '#b23b3b', marginTop: 4, textAlign: 'right' }}>
                              {order.status === 'cancelled'
                                ? t('Bestellung storniert — kein Anteil','Order cancelled — no share')
                                : t('Erstattet — kein Anteil','Refunded — no share')}
                            </p>
                          )}
                        </>
                      )
                    })()}
                  </div>
                </div>

                {/* Status + Actions */}
                <div style={{ padding:'12px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap', background: canShip ? '#FFFDF7' : '#fff' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    {badge(order.status)}
                    {tab === 'rental' && rental?.startDate && (
                      <span style={{ fontSize:12, color:'#5e5e5b' }}>{rental.startDate} → {rental.endDate}</span>
                    )}
                    {/* Rücksende-Tracking — Kunde hat zurückgeschickt */}
                    {tab === 'rental' && rental?.returnTrackingNumber && (
                      <div style={{ display:'flex', alignItems:'center', gap:6, background:'#E6F1FB', padding:'4px 10px', fontSize:11 }}>
                        <Icon name="undo" style={{ fontSize:13, color:'#0C447C' }} />
                        <span style={{ color:'#0C447C', fontWeight:600 }}>Rücksendung:</span>
                        <a href={`https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=${rental.returnTrackingNumber}`}
                          target="_blank" rel="noopener noreferrer"
                          style={{ color:'#0C447C', fontFamily:'monospace', fontSize:11, textDecoration:'none', fontWeight:700 }}>
                          {rental.returnTrackingNumber}
                        </a>
                      </div>
                    )}
                    {order.trackingNumber && (
                      <a href={`https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=${order.trackingNumber}`}
                        target="_blank" rel="noopener noreferrer"
                        style={{ fontSize:11, color:'#0C447C', fontFamily:'monospace', display:'flex', alignItems:'center', gap:4, textDecoration:'none' }}>
                        <Icon name="local_shipping" style={{ fontSize:13 }} />
                        {order.trackingNumber}
                      </a>
                    )}
                  </div>

                  <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                    {/* ── HAUPTAKTION: DHL versenden ── */}
                    {canShip && (
                      <button onClick={() => { setShipModal(order.id); setTrackingNum('') }}
                        style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.05em', padding:'10px 20px', background:'#1c1b1b', color:'#fff', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>
                        <Icon name="local_shipping" style={{ fontSize:16 }} />
                        DHL versenden
                      </button>
                    )}

                    {/* ── Stornieren (Händler, mit Grund) ── */}
                    {canCancel && (
                      <button onClick={() => { setCancelModal({ orderId: order.id, isRental: tab === 'rental' }); setCancelReason('out_of_stock'); setCancelNote('') }}
                        style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em', padding:'10px 16px', background:'#fff', color:'#791F1F', border:'1px solid #f5c6c6', cursor:'pointer', display:'flex', alignItems:'center', gap:4 }}>
                        <Icon name="cancel" style={{ fontSize:14 }} />
                        {t('Stornieren', 'Cancel')}
                      </button>
                    )}

                    {/* ── Rückgabe genehmigen ── */}
                    {order.returnRequested && !order.returnApproved && tab === 'purchase' && (
                      <button onClick={async () => {
                        if (!window.confirm('Rückgabe bestätigen? Kunde bekommt Geld zurück.')) return
                        try {
                          const { data } = await api.patch(`/orders/${order.id}/approve-return`) as any
                          setOrders(o => o.map(x => x.id===order.id ? {...x, status:'returned', returnApproved:true} : x))
                          notify('Rückgabe genehmigt — Stripe Refund ausgeführt ✓', 'success')
                          if (data?.clawbackWarning) {
                            notify(`⚠️ Achtung: €${Number(data.clawbackWarning).toFixed(2)} wurden für diese Bestellung bereits ausgezahlt. Der Admin wurde informiert und fordert den Betrag zurück.`, 'error')
                          }
                        } catch (e:any) { notify(e.response?.data?.message||'Fehler', 'error') }
                      }}
                        style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', padding:'10px 16px', background:'#FCEBEB', color:'#791F1F', border:'1px solid #f5c6c6', cursor:'pointer', display:'flex', alignItems:'center', gap:4 }}>
                        <Icon name="undo" style={{ fontSize:14 }} />
                        Rückgabe + Refund
                      </button>
                    )}

                    {/* ── Händler: Delivered bestätigen (nach shipped) ── */}
                    {order.status === 'shipped' && (
                      <button onClick={async () => {
                        setUpdating(order.id)
                        try {
                          await api.patch(`/orders/${order.id}/confirm-delivery`)
                          setOrders(o => o.map(x => x.id===order.id ? {...x, status:'delivered'} : x))
                          notify('Als geliefert markiert ✓')
                        } catch (e: any) { notify(e.response?.data?.message||'Fehler') }
                        finally { setUpdating(null) }
                      }} disabled={!!updating}
                        style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', padding:'10px 16px', background:'#EAF3DE', color:'#27500A', border:'1px solid #b2dfb2', cursor:'pointer', opacity:updating?0.5:1 }}>
                        ✓ Delivered
                      </button>
                    )}

                    {/* Rental: Rückgabe bestätigen — ERST wenn der Kunde die
                        Rücksendung gemeldet hat (customerConfirmedReturn bzw.
                        Status pending_return). Die Tracking-Nummer ist optional
                        und darf KEINE Voraussetzung mehr sein. */}
                    {tab === 'rental' && rental && (rental?.customerConfirmedReturn || rental?.status==='pending_return') && (order.status==='shipped'||order.status==='paid'||order.status==='delivered'||rental?.status==='active'||rental?.status==='pending_return') && (
                      <button onClick={() => setReturnModal({ orderId: order.id, rentalId: rental.id })}
                        style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em', padding:'10px 16px', background:'#9E896A', color:'#fff', border:'none', cursor:'pointer' }}>
                        ✓ {t('Rückgabe bestätigen','Confirm Return')}
                      </button>
                    )}

                    {/* Hinweis: Kunde hat die Rücksendung noch nicht gemeldet */}
                    {tab === 'rental' && rental && !rental?.customerConfirmedReturn && rental?.status!=='pending_return' && (order.status==='shipped'||order.status==='delivered'||rental?.status==='active') && (
                      <span style={{ fontSize:11, color:'#9e9e9b', fontStyle:'italic', padding:'10px 0' }}>
                        {t('Warte auf Rücksendung des Kunden', 'Waiting for customer to ship back')}
                      </span>
                    )}

                    {/* Schaden melden nach returned — NUR wenn der Händler
                        NICHT "guter Zustand" bestätigt hat. Hat er die Rückgabe
                        als "good" quittiert, ist der Fall abgeschlossen und die
                        Kaution wird freigegeben → kein Schaden-Button mehr. */}
                    {tab === 'rental' && rental && (order.status==='returned'||rental?.status==='returned') && rental?.returnCondition !== 'good' && !blockedRentals.has(rental.id) && (
                      <button onClick={() => setDamageReport({ rentalId: rental.id, orderId: order.id })}
                        style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em', padding:'10px 16px', background:'#FAEEDA', color:'#633806', border:'1px solid #f8dfbb', cursor:'pointer' }}>
                        ⚠ {t('Schaden melden','Report damage')}
                      </button>
                    )}
                    {tab === 'rental' && rental && (order.status==='returned'||rental?.status==='returned') && rental?.returnCondition !== 'good' && blockedRentals.has(rental.id) && (
                      <span style={{ fontSize:11, fontWeight:600, color:'#9e9e9b', display:'inline-flex', alignItems:'center', gap:6, padding:'10px 4px' }}>
                        <Icon name="check_circle" style={{ fontSize:15, color:'#9e9e9b' }} />
                        {t('Schaden gemeldet','Damage reported')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Canship hint */}
                {canShip && (
                  <div style={{ padding:'8px 20px', background:'#FFFBF0', borderTop:'1px solid #f8dfbb', fontSize:12, color:'#633806', display:'flex', alignItems:'center', gap:6 }}>
                    <Icon name="info" style={{ fontSize:14 }} />
                    Zahlung bestätigt — bitte Produkt versenden und DHL Nummer eingeben
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ── DHL Ship Modal ── */}
      {shipModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1002 }}>
          <div style={{ background:'#fff', padding:32, maxWidth:420, width:'90%' }}>
            <h2 style={{ fontFamily:"'Playfair Display', serif", fontSize:22, fontWeight:700, marginBottom:6 }}>{t('Versand bestätigen','Confirm shipment')}</h2>
            <p style={{ fontSize:13, color:'#5e5e5b', marginBottom:24, lineHeight:1.5 }}>
              {t('Gib die DHL Sendungsnummer ein. Der Kunde wird automatisch informiert.','Enter the DHL tracking number. The customer is notified automatically.')}
            </p>
            <label style={{ fontSize:11, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.1em', color:'#5e5e5b', display:'block', marginBottom:6 }}>
              {t('DHL Sendungsnummer','DHL tracking number')} *
            </label>
            <input value={trackingNum} onChange={e => setTrackingNum(e.target.value)}
              placeholder={t('z.B. 1234567890123','e.g. 1234567890123')}
              style={{ width:'100%', padding:'12px 14px', fontSize:14, border:'1px solid #c4c7c7', outline:'none', fontFamily:'monospace', boxSizing:'border-box' as const, marginBottom:10 }} />
            <p style={{ fontSize:11, color:'#9e9e9b', marginBottom:20 }}>
              {t('Tracking-Link: dhl.de → Sendung verfolgen → Nummer eingeben','Tracking link: dhl.de → Track shipment → enter number')}
            </p>
            <div style={{ background:'#E6F1FB', padding:'10px 14px', fontSize:12, color:'#0C447C', marginBottom:20 }}>
              ℹ️ {t('Status wird automatisch auf','Status is automatically set to')} <strong>Shipped</strong> {t('gesetzt.','.')}
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleShip} disabled={!trackingNum.trim() || updating === shipModal}
                style={{ flex:1, background:'#1c1b1b', color:'#fff', border:'none', padding:14, fontSize:12, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.05em', cursor:'pointer', opacity:(!trackingNum.trim()||updating===shipModal)?0.5:1 }}>
                {updating === shipModal ? 'Senden...' : '📦 Versand bestätigen'}
              </button>
              <button onClick={() => { setShipModal(null); setTrackingNum('') }}
                style={{ background:'none', border:'1px solid #c4c7c7', padding:'14px 18px', fontSize:12, cursor:'pointer', color:'#5e5e5b' }}>
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Storno Modal (Händler) ── */}
      {cancelModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1002 }}>
          <div style={{ background:'#fff', padding:32, maxWidth:460, width:'90%', maxHeight:'85vh', overflow:'auto' }}>
            <h2 style={{ fontFamily:"'Playfair Display', serif", fontSize:22, fontWeight:700, marginBottom:6 }}>
              {t('Bestellung stornieren', 'Cancel order')}
            </h2>
            <p style={{ fontSize:13, color:'#5e5e5b', marginBottom:22, lineHeight:1.5 }}>
              {cancelModal.isRental
                ? t('Die Miete wird storniert, der Kunde erhält sein Geld zurück und eine evtl. reservierte Kaution wird sofort freigegeben. Der Kunde wird per E-Mail benachrichtigt.',
                    'The rental will be cancelled, the customer is fully refunded and any reserved deposit is released immediately. The customer is notified by email.')
                : t('Die Bestellung wird storniert, der Kunde erhält sein Geld zurück und wird per E-Mail benachrichtigt.',
                    'The order will be cancelled, the customer is fully refunded and notified by email.')}
            </p>

            <label style={{ fontSize:11, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.1em', color:'#5e5e5b', display:'block', marginBottom:6 }}>
              {t('Grund der Stornierung', 'Cancellation reason')} *
            </label>
            <select value={cancelReason} onChange={e => setCancelReason(e.target.value)}
              style={{ width:'100%', padding:'12px 14px', fontSize:14, border:'1px solid #c4c7c7', outline:'none', background:'#fff', boxSizing:'border-box' as const, marginBottom:14 }}>
              {CANCEL_REASONS.map(r => (
                <option key={r.code} value={r.code}>{t(r.de, r.en)}</option>
              ))}
            </select>

            {cancelReason === 'other' && (
              <textarea value={cancelNote} onChange={e => setCancelNote(e.target.value)}
                placeholder={t('Grund kurz beschreiben…', 'Briefly describe the reason…')} rows={3}
                style={{ width:'100%', padding:'12px 14px', fontSize:14, border:'1px solid #c4c7c7', outline:'none', boxSizing:'border-box' as const, marginBottom:14, fontFamily:'inherit', resize:'vertical' as const }} />
            )}

            <div style={{ background:'#FCEBEB', padding:'10px 14px', fontSize:12, color:'#791F1F', marginBottom:20, lineHeight:1.5 }}>
              ⚠️ {t('Diese Aktion kann nicht rückgängig gemacht werden.', 'This action cannot be undone.')}
            </div>

            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleCancel} disabled={cancelling || (cancelReason==='other' && !cancelNote.trim())}
                style={{ flex:1, background:'#791F1F', color:'#fff', border:'none', padding:14, fontSize:12, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.05em', cursor:'pointer', opacity:(cancelling || (cancelReason==='other' && !cancelNote.trim()))?0.5:1 }}>
                {cancelling ? t('Storniere…', 'Cancelling…') : t('Jetzt stornieren', 'Cancel now')}
              </button>
              <button onClick={() => { setCancelModal(null); setCancelNote('') }}
                style={{ background:'none', border:'1px solid #c4c7c7', padding:'14px 18px', fontSize:12, cursor:'pointer', color:'#5e5e5b' }}>
                {t('Abbrechen', 'Back')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Damage Report Modal ── */}
      {damageReport && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1001 }}>
          <div style={{ background:'#fff', padding:28, maxWidth:480, width:'90%', maxHeight:'80vh', overflow:'auto' }}>
            <h2 style={{ fontFamily:"'Playfair Display', serif", fontSize:20, fontWeight:700, marginBottom:6 }}>{t('Schaden melden','Report damage')}</h2>
            <p style={{ fontSize:13, color:'#5e5e5b', marginBottom:20, lineHeight:1.5 }}>
              {t('Beschreibe den Schaden und lade Fotos als Beweis hoch.','Describe the damage and upload photos as proof.')}
            </p>
            <label style={{ fontSize:11, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.1em', color:'#5e5e5b', display:'block', marginBottom:6 }}>{t('Schwere','Severity')}</label>
            <select value={damageSev} onChange={e => setDamageSev(e.target.value)}
              style={{ width:'100%', padding:'10px 14px', fontSize:13, border:'1px solid #c4c7c7', outline:'none', marginBottom:14, boxSizing:'border-box' as const }}>
              <option value="minor">{t('Leichter Schaden','Minor damage')}</option>
              <option value="moderate">{t('Mittlerer Schaden','Moderate damage')}</option>
              <option value="severe">{t('Schwerer Schaden','Severe damage')}</option>
              <option value="late">{t('Verspätete Rückgabe','Late return')}</option>
              <option value="lost">{t('Nicht zurückgegeben','Not returned')}</option>
              <option value="lost">{t('Verloren','Lost')}</option>
            </select>
            <textarea value={damageDesc} onChange={e => setDamageDesc(e.target.value)}
              placeholder={t('Beschreibe den Schaden...','Describe the damage...')} rows={4}
              style={{ width:'100%', padding:'12px 14px', fontSize:13, border:'1px solid #c4c7c7', outline:'none', resize:'vertical', boxSizing:'border-box' as const, marginBottom:14 }} />
            <input type="file" multiple accept="image/*"
              onChange={e => setDamagePhotos(Array.from(e.target.files||[]).slice(0,5))}
              style={{ width:'100%', marginBottom:16, fontSize:13 }} />
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={submitDamageReport} disabled={!damageDesc.trim() || sendingReport}
                style={{ flex:1, background:'#ba1a1a', color:'#fff', border:'none', padding:12, fontSize:12, fontWeight:600, textTransform:'uppercase' as const, cursor:'pointer', opacity:(!damageDesc.trim()||sendingReport)?0.5:1 }}>
                {sendingReport ? t('Senden...','Sending...') : t('Schaden melden','Report damage')}
              </button>
              <button onClick={() => { setDamageReport(null); setDamageDesc(''); setDamageSev('minor'); setDamagePhotos([]) }}
                style={{ background:'none', border:'1px solid #c4c7c7', padding:'12px 16px', fontSize:12, cursor:'pointer', color:'#5e5e5b' }}>
                {t('Abbrechen','Cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Return Modal ── */}
      {returnModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
          <div style={{ background:'#fff', padding:32, maxWidth:440, width:'90%', maxHeight:'80vh', overflow:'auto' }}>
            <h2 style={{ fontFamily:"'Playfair Display', serif", fontSize:22, fontWeight:700, marginBottom:6 }}>{t('Rückgabe bestätigen','Confirm return')}</h2>
            <p style={{ fontSize:13, color:'#5e5e5b', marginBottom:24 }}>
              {t('In welchem Zustand ist das Kleid zurückgekommen?','What condition did the dress come back in?')}
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:20 }}>
              {([
                ['good',    t('✓ Guter Zustand — Kaution wird zurückgezahlt','✓ Good condition — deposit will be refunded'), '#EAF3DE', '#27500A'],
                ['damaged', t('⚠ Beschädigt — Admin prüft die Kaution','⚠ Damaged — admin reviews the deposit'),       '#FAEEDA', '#633806'],
                ['late',    t('⏱ Verspätet zurück — Admin prüft die Kaution','⏱ Returned late — admin reviews the deposit'), '#FAEEDA', '#8a5a00'],
                ['lost',    t('✗ Nicht zurückgekommen — Admin prüft','✗ Not returned — admin reviews'),         '#FCEBEB', '#791F1F'],
              ] as const).map(([val, label, bg, color]) => (
                <label key={val} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', background:returnCondition===val?bg:'#fdf8f8', border:`1.5px solid ${returnCondition===val?color:'#c4c7c7'}`, cursor:'pointer' }}>
                  <input type="radio" name="condition" value={val} checked={returnCondition===val} onChange={() => setReturnCondition(val)} style={{ accentColor: color }} />
                  <span style={{ fontSize:13, color, fontWeight:returnCondition===val?600:400 }}>{label}</span>
                </label>
              ))}
            </div>
            {returnCondition !== 'good' && (
              <>
                <textarea placeholder={t('Schadensbeschreibung (empfohlen)...','Damage description (recommended)...')} value={damageNotes}
                  onChange={e => setDamageNotes(e.target.value)} rows={3}
                  style={{ width:'100%', padding:'12px 14px', fontSize:13, border:'1px solid #c4c7c7', outline:'none', resize:'vertical', boxSizing:'border-box' as const, marginBottom:12 }} />
                <div style={{ marginBottom:16 }}>
                  <label style={{ fontSize:11, fontWeight:600, textTransform:'uppercase' as const, color:'#791F1F', display:'block', marginBottom:6 }}>{t('Fotos als Beweis','Photos as proof')}</label>
                  <input type="file" multiple accept="image/*"
                    onChange={e => setDamagePhotos(Array.from(e.target.files||[]).slice(0,5))}
                    style={{ fontSize:12, width:'100%' }} />
                  {damagePhotos.length > 0 && <p style={{ fontSize:11, color:'#9E896A', marginTop:4 }}>{damagePhotos.length} Foto(s)</p>}
                </div>
              </>
            )}
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={confirmReturn} disabled={!!updating}
                style={{ flex:1, background:'#1c1b1b', color:'#fff', border:'none', padding:'12px', fontSize:12, fontWeight:600, textTransform:'uppercase' as const, letterSpacing:'0.05em', cursor:'pointer', opacity:updating?0.6:1 }}>
                {updating ? t('Verarbeite...', 'Processing...') : t('Rückgabe bestätigen', 'Confirm Return')}
              </button>
              <button onClick={() => { setReturnModal(null); setReturnCondition('good'); setDamageNotes(''); setDamagePhotos([]) }}
                style={{ background:'none', border:'1px solid #c4c7c7', padding:'12px 20px', fontSize:12, cursor:'pointer', color:'#5e5e5b' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
