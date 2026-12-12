"use client"

import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, ZoomIn, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useCartStore } from '../store/useCartStore'

const zapatos = [
  ['zapato-01','01','/zapatos/WhatsApp Image 2026-12-12 at 13.28.24.jpeg',true],
  ['zapato-02','02','/zapatos/WhatsApp Image 2026-12-12 at 13.25.47.jpeg',true],
  ['zapato-03','03','/zapatos/WhatsApp Image 2026-12-12 at 13.28.25.jpeg',true],
  ['zapato-04','04','/zapatos/WhatsApp Image 2026-12-12 at 13.28.18.jpeg',false],
  ['zapato-05','05','/zapatos/WhatsApp Image 2026-12-12 at 13.28.19.jpeg',false],
  ['zapato-06','06','/zapatos/WhatsApp Image 2026-12-12 at 13.28.19 (1).jpeg',false],
  ['zapato-07','07','/zapatos/WhatsApp Image 2026-12-12 at 13.28.23.jpeg',false],
  ['zapato-08','08','/zapatos/WhatsApp Image 2026-12-12 at 13.28.20.jpeg',false],
  ['zapato-09','09','/zapatos/WhatsApp Image 2026-12-12 at 13.28.24 (2).jpeg',false],
  ['zapato-10','10','/zapatos/WhatsApp Image 2026-12-12 at 13.28.23 (1).jpeg',false],
  ['zapato-11','11','/zapatos/WhatsApp Image 2026-12-12 at 13.28.24 (4).jpeg',false],
  ['zapato-12','12','/zapatos/WhatsApp Image 2026-12-12 at 13.28.24 (1).jpeg',false],
  ['zapato-13','13','/zapatos/WhatsApp Image 2026-12-12 at 13.28.24 (3).jpeg',false],
  ['zapato-14','14','/zapatos/WhatsApp Image 2026-12-12 at 13.28.23 (2).jpeg',false],
] as const

type ZoomItem = { id:string; number:string; image:string; sale:boolean }

export default function ZapatosSection() {
  const rail = useRef<HTMLDivElement>(null)
  const offerRail = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState<ZoomItem|null>(null)
  const [wish, setWish] = useState<string[]>([])
  const add = useCartStore((s) => s.add)

  useEffect(() => {
    try { setWish(JSON.parse(localStorage.getItem('pb-wishlist') || '[]')) } catch {}
  }, [])

  const toggleWish = (id:string) => setWish((prev) => {
    const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev,id]
    localStorage.setItem('pb-wishlist', JSON.stringify(next))
    return next
  })
  const scroll = (ref:React.RefObject<HTMLDivElement>, dir:number) => ref.current?.scrollBy({left:dir*310, behavior:'smooth'})
  const addShoes = (item:ZoomItem) => add({ id:item.id, name:`Urban Style ${item.number}`, price:55, image:item.image, stock:8 })

  return (
    <section id="zapatos" className="relative overflow-hidden bg-[#111318] py-16 sm:py-20">
      <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:'radial-gradient(circle at 20% 20%, #fff 1px, transparent 1px)',backgroundSize:'24px 24px'}} />
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div><p className="text-amber-400 text-xs uppercase tracking-[0.32em] font-bold">Colección masculina</p><h2 className="mt-2 text-3xl sm:text-5xl font-serif font-semibold text-white">Sneakers & Urban</h2><p className="mt-3 text-stone-400 text-sm sm:text-base">14 estilos exclusivos · Todos a $55</p></div>
          <div className="hidden sm:flex gap-2"><button onClick={() => scroll(rail,-1)} className="w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-stone-900"><ChevronLeft /></button><button onClick={() => scroll(rail,1)} className="w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-stone-900"><ChevronRight /></button></div>
        </div>

        <div ref={rail} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-7 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {zapatos.map(([id,number,image,sale]) => (
            <article key={id} className="group snap-start shrink-0 w-[78vw] max-w-[300px] sm:w-[280px]">
              <div role="button" tabIndex={0} onKeyDown={(e) => e.key==='Enter' && setZoom({id,number,image,sale})} onClick={() => setZoom({id,number,image,sale})} className="relative w-full aspect-[4/5] overflow-hidden rounded-[26px] bg-stone-100 shadow-2xl cursor-zoom-in">
                <img src={image} alt={`Zapato urbano ${number}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {sale && <span className="absolute top-4 left-4 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-black text-stone-950">OFERTA</span>}
                <button type="button" onClick={(e) => {e.stopPropagation();toggleWish(id)}} aria-label="Agregar a lista de deseos" className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center"><Heart className={`w-5 h-5 ${wish.includes(id)?'fill-rose-600 text-rose-600':''}`} /></button>
                <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100"><ZoomIn className="w-4 h-4" /></span>
              </div>
              <div className="mt-4 flex items-end justify-between px-1"><div><p className="text-[11px] text-stone-400 tracking-[0.2em] uppercase">Modelo {number}</p><p className="mt-1 text-white font-serif text-xl">Urban Style</p></div><p className="text-amber-400 font-semibold">$55</p></div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="mb-5 flex items-center justify-between"><div><p className="text-amber-400 text-xs font-bold tracking-[.25em] uppercase">Oferta especial</p><h3 className="mt-1 text-2xl font-serif text-white">Los más destacados</h3></div><div className="flex gap-2"><button onClick={() => scroll(offerRail,-1)} className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center"><ChevronLeft /></button><button onClick={() => scroll(offerRail,1)} className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center"><ChevronRight /></button></div></div>
          <div ref={offerRail} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {zapatos.filter((x) => x[3]).map(([id,number,image,sale]) => (
              <button key={id} onClick={() => setZoom({id,number,image,sale})} className="snap-start shrink-0 w-[82vw] max-w-[360px] relative aspect-[4/3] rounded-[26px] overflow-hidden text-left bg-stone-900 shadow-2xl">
                <img src={image} alt={`Oferta modelo ${number}`} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" /><span className="absolute top-4 left-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-stone-950">OFERTA</span><div className="absolute bottom-5 left-5 text-white"><p className="text-xs tracking-widest">MODELO {number}</p><p className="mt-1 text-2xl font-serif">Urban Style · $55</p></div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {zoom && typeof document!== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" role="dialog" aria-modal="true">
          <button onClick={() => setZoom(null)} className="absolute inset-0" aria-label="Cerrar modal" /><div className="relative w-full max-w-5xl h-[86vh] rounded-[28px] overflow-hidden bg-white grid md:grid-cols-[1.35fr_.65fr] shadow-2xl">
            <button onClick={() => setZoom(null)} className="absolute right-4 top-4 z-10 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center"><X /></button><img src={zoom.image} alt={`Modelo ${zoom.number}`} className="w-full h-full object-cover" />
            <div className="p-7 flex flex-col justify-end bg-stone-950 text-white">{zoom.sale&&<span className="mb-3 self-start rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-stone-950">OFERTA</span>}<p className="text-stone-400 text-xs tracking-[.25em]">MODELO {zoom.number}</p><h3 className="mt-2 text-3xl font-serif">Urban Style</h3><p className="mt-3 text-3xl text-amber-400 font-semibold">$55</p><button onClick={() => {addShoes(zoom);setZoom(null)}} className="mt-7 rounded-full bg-white text-stone-950 py-4 font-semibold flex items-center justify-center gap-2"><ShoppingBag className="w-5 h-5"/>Añadir al carrito</button></div>
          </div>
        </div>, document.body
      )}
    </section>
  )
}