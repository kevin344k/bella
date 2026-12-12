"use client"

import React, { useEffect, useState } from 'react'
import { Minus, Plus, Trash2, X, MessageCircle, CreditCard, MapPin, ShoppingBag, Truck } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'
import { imgSrc, money } from './useProducts'

const WA = '593999312678'

export default function CartDrawer() {
  const {items,open,setOpen,setQty,remove,clear} = useCartStore()
  const [mounted,setMounted] = useState(false)
  const [step,setStep] = useState<'cart'|'form'>('cart')
  const [paying,setPaying] = useState(false)
  const [error,setError] = useState('')
  const [delivery,setDelivery] = useState<'shipping'|'pickup'>('shipping')
  const [cust,setCust] = useState({name:'',phone:'',email:'',address:'',city:'',reference:''})
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const subtotal = items.reduce((a,i) => a+i.price*i.qty,0)
  const shipping = delivery==='shipping' ? (subtotal>=55 ? 5 : 0) : 0
  const total = subtotal+shipping
  const checkout = () => {
    const lines = items.map((i) => `• ${i.qty} x ${i.name} — ${money(i.price*i.qty)}`).join('\n')
    const deliveryText = delivery==='shipping' ? `Entrega: ${cust.address || 'Por confirmar'}${cust.city ? `, ${cust.city}` : ''}` : 'Entrega: Retiro acordado'
    const text = `Hola Ponte Bella, quiero hacer este pedido:\n${lines}\n\nSubtotal: ${money(subtotal)}\nEnvío: ${money(shipping)}\nTotal: ${money(total)}\n${deliveryText}`
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`,'_blank')
  }
  const pay = async (e:React.FormEvent) => {
    e.preventDefault();setPaying(true);setError('')
    try {
      const fullAddress = delivery==='pickup' ? 'Retiro acordado con la tienda' : [cust.address,cust.city,cust.reference].filter(Boolean).join(' · ')
      const r = await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items.map((i)=>({id:i.id,qty:i.qty})),customer:{...cust,address:fullAddress}})})
      const d = await r.json(); if(!r.ok) throw new Error(d.error||'Error al iniciar el pago'); window.location.href=d.url
    } catch(err:any) {setError(err.message);setPaying(false)}
  }
  const inp='w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:bg-white'

  return (
    <div className={`fixed inset-0 z-[70] ${open?'':'pointer-events-none'}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 transition-opacity ${open?'opacity-100':'opacity-0'} bg-stone-950/55 backdrop-blur-sm`} />
      <aside className={`absolute right-0 top-0 h-full w-full max-w-[470px] bg-[#f7f6f2] shadow-2xl flex flex-col transition-transform duration-500 ${open?'translate-x-0':'translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-stone-200 bg-white"><div><p className="text-[10px] uppercase tracking-[.24em] text-rose-600 font-bold">Ponte Bella</p><h2 className="mt-1 font-serif text-2xl text-stone-900">{step==='form'?'Datos de entrega':'Tu carrito'}</h2></div><button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-100"><X className="w-5 h-5"/></button></div>
        {step==='form'&&items.length>0 ? (
          <form onSubmit={pay} className="flex-1 overflow-y-auto p-5">
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button type="button" onClick={() => setDelivery('shipping')} className={`rounded-2xl border p-4 text-left transition ${delivery==='shipping'?'border-stone-900 bg-white shadow-md':'border-stone-200 bg-stone-100/60'}`}><Truck className="w-5 h-5 mb-2"/><span className="block text-sm font-semibold">Envío a domicilio</span></button>
              <button type="button" onClick={() => setDelivery('pickup')} className={`rounded-2xl border p-4 text-left transition ${delivery==='pickup'?'border-stone-900 bg-white shadow-md':'border-stone-200 bg-stone-100/60'}`}><MapPin className="w-5 h-5 mb-2"/><span className="block text-sm font-semibold">Recoger pedido</span></button>
            </div>
            <div className="space-y-3"><input required className={inp} placeholder="Nombre completo" value={cust.name} onChange={(e)=>setCust({...cust,name:e.target.value})}/><input required className={inp} placeholder="Teléfono" inputMode="tel" value={cust.phone} onChange={(e)=>setCust({...cust,phone:e.target.value})}/><input required type="email" className={inp} placeholder="Correo electrónico" value={cust.email} onChange={(e)=>setCust({...cust,email:e.target.value})}/>{delivery==='shipping'&&<><input required className={inp} placeholder="Dirección exacta de envío" value={cust.address} onChange={(e)=>setCust({...cust,address:e.target.value})}/><input className={inp} placeholder="Ciudad / sector" value={cust.city} onChange={(e)=>setCust({...cust,city:e.target.value})}/><textarea rows={2} className={inp} placeholder="Referencia para encontrar la dirección" value={cust.reference} onChange={(e)=>setCust({...cust,reference:e.target.value})}/></>}</div>
            <div className="mt-5 rounded-2xl bg-white border border-stone-200 p-4 space-y-2"><div className="flex justify-between text-sm"><span className="text-stone-500">Subtotal</span><span>{money(subtotal)}</span></div><div className="flex justify-between text-sm"><span className="text-stone-500">Envío</span><span>{delivery==='pickup'?'Gratis':money(shipping)}</span></div><div className="border-t border-stone-200 pt-3 flex justify-between text-lg font-semibold"><span>Total</span><span>{money(total)}</span></div></div>
            {error&&<p className="mt-3 text-sm text-rose-600">{error}</p>}<button disabled={paying} className="mt-4 w-full rounded-full bg-stone-950 text-white py-4 font-semibold flex items-center justify-center gap-2 disabled:opacity-50"><CreditCard className="w-5 h-5"/> {paying?'Iniciando pago…':'Pagar con tarjeta'}</button><button type="button" onClick={()=>setStep('cart')} className="mt-3 w-full text-sm underline text-stone-500">Volver al carrito</button>
          </form>
        ) : (
          <><div className="flex-1 overflow-y-auto p-5 space-y-3">{items.length===0&&<div className="mt-20 text-center"><div className="mx-auto w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center"><ShoppingBag className="w-7 h-7 text-stone-400"/></div><p className="mt-4 font-serif text-xl">Tu carrito está vacío</p><p className="mt-1 text-sm text-stone-500">Agrega uno de nuestros modelos.</p></div>} {items.map((i)=>(<div key={i.id} className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-3">{i.image?<img src={imgSrc(i.image)} alt={i.name} className="w-24 h-24 rounded-xl object-cover"/>:<div className="w-24 h-24 rounded-xl bg-stone-100"/>}<div className="min-w-0 flex-1"><p className="font-semibold text-sm leading-snug">{i.name}</p><p className="mt-1 text-stone-500 text-sm">{money(i.price)}</p><div className="mt-4 flex items-center"><div className="flex items-center rounded-full border border-stone-200"><button onClick={()=>setQty(i.id,i.qty-1)} className="w-8 h-8 flex items-center justify-center"><Minus className="w-3.5 h-3.5"/></button><span className="w-7 text-center text-sm font-semibold">{i.qty}</span><button onClick={()=>setQty(i.id,i.qty+1)} className="w-8 h-8 flex items-center justify-center"><Plus className="w-3.5 h-3.5"/></button></div><button onClick={()=>remove(i.id)} className="ml-auto w-9 h-9 rounded-full text-rose-600 hover:bg-rose-50 flex items-center justify-center"><Trash2 className="w-4 h-4"/></button></div></div></div>))}</div>{items.length>0&&<div className="border-t border-stone-200 bg-white p-5 space-y-3"><div className="flex justify-between text-sm"><span className="text-stone-500">Subtotal</span><span className="font-semibold">{money(subtotal)}</span></div><div className="flex justify-between text-lg font-semibold"><span>Total</span><span>{money(subtotal)}</span></div><button onClick={()=>setStep('form')} className="w-full rounded-full bg-stone-950 text-white py-4 font-semibold flex items-center justify-center gap-2"><Truck className="w-5 h-5"/>Continuar con entrega</button><button onClick={checkout} className="w-full rounded-full border border-emerald-600 text-emerald-700 py-3.5 font-semibold flex items-center justify-center gap-2"><MessageCircle className="w-5 h-5"/>Pedir por WhatsApp</button><button onClick={clear} className="w-full text-xs text-stone-400 underline">Vaciar carrito</button></div>}</>
        )}
      </aside>
    </div>
  )
}