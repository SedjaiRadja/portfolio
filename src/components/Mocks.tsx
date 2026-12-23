import type { CSSProperties, ReactNode } from 'react'
import { Scaled } from './ui'
import type { MockKind } from '../lib/data'

const Box = ({ s, c = '', children }: { s: CSSProperties; c?: string; children?: ReactNode }) => <div className={c} style={{ position: 'absolute', ...s }}>{children}</div>
const Line = ({ x, y, w, h = 8, col, r = 4 }: { x: number; y: number; w: number; h?: number; col: string; r?: number }) => <Box s={{ left: x, top: y, width: w, height: h, background: col, borderRadius: r }} />
const T = ({ x, y, size = 14, col, w = 600, f = 'Space Grotesk, sans-serif', children }: { x: number; y: number; size?: number; col: string; w?: number; f?: string; children: ReactNode }) => (
  <Box s={{ left: x, top: y, fontSize: size, color: col, fontWeight: w, fontFamily: f, whiteSpace: 'nowrap', lineHeight: 1.1 }}>{children}</Box>
)
const grad = (a: string, b: string, d = 150) => `linear-gradient(${d}deg, ${a}, ${b})`

function Store({ v }: { v: number }) {
  const bg = '#f5efe6', ink = '#1d1a17', mut = '#8a7f72'
  const tones: [string, string][] = [['#d9c3a5', '#b89b78'], ['#2d2a27', '#4a443e'], ['#c9d3c2', '#9fb095'], ['#e3b9a6', '#c98f78']]
  return (
    <div style={{ width: 800, height: 500, background: bg, position: 'relative', fontFamily: 'Manrope, sans-serif' }}>
      <Line x={0} y={55} w={800} h={1} col="#e4d9ca" r={0} />
      <T x={32} y={20} size={18} col={ink} f="Audiowide, sans-serif">ALLURE</T>
      {['New', 'Women', 'Men', 'Journal'].map((l, i) => <T key={l} x={300 + i * 62} y={24} size={11} col={mut} w={500}>{l}</T>)}
      <Box s={{ right: 32, top: 20, width: 18, height: 18, border: `2px solid ${ink}`, borderRadius: 4 }} />
      {v === 0 && <>
        <T x={48} y={108} size={44} col={ink} w={600}>Quiet luxury,</T>
        <T x={48} y={160} size={44} col={ink} w={600}>everyday.</T>
        <Line x={48} y={232} w={250} h={8} col="#cdbfae" /><Line x={48} y={252} w={190} h={8} col="#cdbfae" />
        <Box s={{ left: 48, top: 292, width: 130, height: 38, background: ink, borderRadius: 19 }}><span style={{ color: bg, fontSize: 12, fontWeight: 700, position: 'absolute', left: 24, top: 12 }}>Shop now</span></Box>
        <Box s={{ left: 440, top: 84, width: 320, height: 250, borderRadius: 140, background: grad('#e3b9a6', '#b9806a', 160) }} />
        <Box s={{ left: 380, top: 190, width: 150, height: 150, borderRadius: 24, background: grad('#2d2a27', '#5a5148', 140) }} />
        {tones.map((t, i) => <Box key={i} s={{ left: 48 + i * 180, top: 372, width: 160, height: 90, borderRadius: 12, background: grad(t[0], t[1]) }}><Line x={0} y={100} w={90} h={7} col="#cdbfae" /></Box>)}
      </>}
      {v === 1 && <>
        <Box s={{ left: 48, top: 84, width: 360, height: 380, borderRadius: 18, background: grad('#d9c3a5', '#a98a66', 160) }} />
        {[0, 1, 2].map((i) => <Box key={i} s={{ left: 424, top: 84 + i * 66, width: 54, height: 58, borderRadius: 10, background: grad(tones[i][0], tones[i][1]) }} />)}
        <T x={500} y={92} size={11} col={mut} w={600}>NEW SEASON</T>
        <T x={500} y={116} size={28} col={ink}>Wool Overcoat</T>
        <T x={500} y={160} size={20} col={ink} w={500}>—</T>
        <Line x={500} y={200} w={240} h={7} col="#cdbfae" /><Line x={500} y={218} w={200} h={7} col="#cdbfae" />
        {['S', 'M', 'L', 'XL'].map((s, i) => <Box key={s} s={{ left: 500 + i * 56, top: 262, width: 46, height: 38, border: `1.5px solid ${i === 1 ? ink : '#d6c9b8'}`, borderRadius: 8, background: i === 1 ? ink : 'transparent' }}><span style={{ position: 'absolute', left: 17 - (s.length - 1) * 3, top: 12, fontSize: 12, fontWeight: 700, color: i === 1 ? bg : ink }}>{s}</span></Box>)}
        <Box s={{ left: 500, top: 340, width: 240, height: 46, background: ink, borderRadius: 23 }}><span style={{ position: 'absolute', left: 78, top: 16, fontSize: 13, fontWeight: 700, color: bg }}>Add to bag</span></Box>
      </>}
      {v === 2 && <>
        <T x={48} y={84} size={26} col={ink}>Your bag</T>
        {[0, 1, 2].map((i) => <Box key={i} s={{ left: 48, top: 134 + i * 100, width: 460, height: 84, borderBottom: '1px solid #e4d9ca' }}>
          <Box s={{ left: 0, top: 0, width: 70, height: 76, borderRadius: 10, background: grad(tones[i][0], tones[i][1]) }} />
          <Line x={92} y={12} w={180} h={10} col={ink} /><Line x={92} y={34} w={110} h={7} col="#cdbfae" /><Line x={92} y={52} w={70} h={7} col="#cdbfae" />
          <Line x={400} y={12} w={56} h={10} col={ink} />
        </Box>)}
        <Box s={{ left: 548, top: 134, width: 216, height: 260, borderRadius: 16, background: '#fffaf2', border: '1px solid #e4d9ca' }}>
          <T x={20} y={20} size={15} col={ink}>Summary</T>
          {[0, 1, 2].map((i) => <div key={i}><Line x={20} y={62 + i * 32} w={80} h={7} col="#cdbfae" /><Line x={150} y={62 + i * 32} w={46} h={7} col="#cdbfae" /></div>)}
          <Line x={20} y={170} w={176} h={1} col="#e4d9ca" r={0} />
          <Box s={{ left: 20, top: 196, width: 176, height: 40, background: ink, borderRadius: 20 }}><span style={{ position: 'absolute', left: 52, top: 14, fontSize: 12, fontWeight: 700, color: bg }}>Checkout</span></Box>
        </Box>
      </>}
    </div>
  )
}

function Admin({ v }: { v: number }) {
  const side = '#14141a', bg = '#f4f5f8', card = '#ffffff', ink = '#16161d', mut = '#9a9cab', ac = '#5b6cff'
  return (
    <div style={{ width: 800, height: 500, background: bg, position: 'relative', fontFamily: 'Manrope, sans-serif' }}>
      <Box s={{ left: 0, top: 0, width: 170, height: 500, background: side }}>
        <T x={22} y={24} size={15} col="#fff" f="Audiowide, sans-serif">ALLURE</T>
        <T x={22} y={46} size={8} col="#6d6f80" w={700}>ADMIN · PRIVATE</T>
        {['Overview', 'Orders', 'Products', 'Customers', 'Settings'].map((l, i) => {
          const on = i === v
          return <Box key={l} s={{ left: 12, top: 84 + i * 40, width: 146, height: 32, borderRadius: 8, background: on ? 'rgba(91,108,255,.22)' : 'transparent' }}>
            <Box s={{ left: 12, top: 10, width: 12, height: 12, borderRadius: 3, background: on ? ac : '#444658' }} />
            <T x={34} y={10} size={11} col={on ? '#fff' : '#8a8c9e'} w={600}>{l}</T>
          </Box>
        })}
      </Box>
      <T x={198} y={26} size={20} col={ink}>{['Overview', 'Orders', 'Products'][v]}</T>
      <Box s={{ right: 28, top: 22, width: 120, height: 30, borderRadius: 15, background: card, border: '1px solid #e6e8ef' }} />
      {v === 0 && <>
        {[0, 1, 2, 3].map((i) => <Box key={i} s={{ left: 198 + i * 148, top: 74, width: 136, height: 80, borderRadius: 12, background: card, border: '1px solid #e6e8ef' }}>
          <Line x={14} y={14} w={50} h={6} col={mut} /><Line x={14} y={36} w={70} h={14} col={ink} r={3} /><Line x={14} y={60} w={36} h={6} col={i % 2 ? '#e8a1a1' : '#8fd3a8'} />
        </Box>)}
        <Box s={{ left: 198, top: 172, width: 380, height: 176, borderRadius: 12, background: card, border: '1px solid #e6e8ef' }}>
          {[40, 70, 52, 96, 80, 118, 100, 136, 112].map((h, i) => <Box key={i} s={{ left: 24 + i * 38, top: 150 - h, width: 22, height: h, borderRadius: 4, background: i === 7 ? ac : '#dfe3ff' }} />)}
        </Box>
        <Box s={{ left: 594, top: 172, width: 178, height: 176, borderRadius: 12, background: card, border: '1px solid #e6e8ef' }}>
          <Box s={{ left: 34, top: 28, width: 110, height: 110, borderRadius: 55, border: `16px solid ${ac}`, borderRightColor: '#dfe3ff', borderBottomColor: '#aab4ff' }} />
        </Box>
        {[0, 1, 2].map((i) => <Box key={i} s={{ left: 198, top: 366 + i * 40, width: 574, height: 32, borderBottom: '1px solid #e6e8ef' }}><Line x={8} y={11} w={110} h={8} col={ink} /><Line x={250} y={11} w={80} h={8} col={mut} /><Line x={470} y={8} w={60} h={16} col={['#d6f3e2', '#ffe9c7', '#dfe3ff'][i]} r={8} /></Box>)}
      </>}
      {v === 1 && <>
        {['All', 'Pending', 'Shipped', 'Delivered'].map((l, i) => <Box key={l} s={{ left: 198 + i * 88, top: 74, width: 78, height: 28, borderRadius: 14, background: i === 0 ? ink : card, border: '1px solid #e6e8ef' }}><span style={{ position: 'absolute', left: 14, top: 8, fontSize: 10, fontWeight: 700, color: i === 0 ? '#fff' : mut }}>{l}</span></Box>)}
        <Box s={{ left: 198, top: 120, width: 574, height: 340, borderRadius: 12, background: card, border: '1px solid #e6e8ef' }}>
          {['Order', 'Customer', 'Items', 'Status'].map((h, i) => <T key={h} x={20 + [0, 120, 300, 440][i]} y={16} size={9} col={mut} w={700}>{h.toUpperCase()}</T>)}
          {Array.from({ length: 7 }).map((_, i) => <Box key={i} s={{ left: 0, top: 44 + i * 42, width: 574, height: 42, borderTop: '1px solid #eef0f5' }}>
            <Line x={20} y={16} w={64} h={8} col={ink} /><Box s={{ left: 120, top: 8, width: 24, height: 24, borderRadius: 12, background: '#dfe3ff' }} /><Line x={154} y={16} w={90} h={8} col="#c9ccda" />
            <Line x={300} y={16} w={40} h={8} col="#c9ccda" /><Line x={440} y={12} w={72} h={18} col={['#d6f3e2', '#ffe9c7', '#dfe3ff'][i % 3]} r={9} />
          </Box>)}
        </Box>
      </>}
      {v === 2 && <>
        <Box s={{ left: 198, top: 74, width: 220, height: 32, borderRadius: 8, background: card, border: '1px solid #e6e8ef' }} />
        <Box s={{ right: 28, top: 74, width: 120, height: 32, borderRadius: 8, background: ac }}><span style={{ position: 'absolute', left: 20, top: 10, fontSize: 11, fontWeight: 700, color: '#fff' }}>+ New product</span></Box>
        {Array.from({ length: 8 }).map((_, i) => <Box key={i} s={{ left: 198 + (i % 4) * 148, top: 126 + Math.floor(i / 4) * 170, width: 136, height: 158, borderRadius: 12, background: card, border: '1px solid #e6e8ef' }}>
          <Box s={{ left: 8, top: 8, width: 120, height: 84, borderRadius: 8, background: grad(['#d9c3a5', '#c9d3c2', '#e3b9a6', '#bdb7d6'][i % 4], ['#b89b78', '#9fb095', '#c98f78', '#8c85b5'][i % 4]) }} />
          <Line x={10} y={104} w={80} h={8} col={ink} /><Line x={10} y={122} w={44} h={6} col={mut} /><Line x={86} y={136} w={40} h={12} col={i % 3 ? '#d6f3e2' : '#ffe9c7'} r={6} />
        </Box>)}
      </>}
    </div>
  )
}

function Menu({ v }: { v: number }) {
  const bg = '#15110d', ink = '#f3e9d8', gold = '#d4a24c', mut = '#8f8271'
  const tones = [['#6b4a2b', '#3a2616'], ['#7a5c2e', '#46331a'], ['#5d3b2e', '#33201a'], ['#6f6130', '#3d3419'], ['#7b4a3a', '#432a20'], ['#5a4a2c', '#2f2616']]
  return (
    <div style={{ width: 800, height: 500, background: bg, position: 'relative' }}>
      <T x={0} y={34} size={11} col={gold} w={700}><span style={{ marginLeft: 330, letterSpacing: 4 }}>MENU</span></T>
      <T x={0} y={58} size={30} col={ink} f="Space Grotesk, sans-serif"><span style={{ marginLeft: 308 }}>La Carte</span></T>
      {['Starters', 'Mains', 'Desserts', 'Drinks'].map((l, i) => <Box key={l} s={{ left: 214 + i * 94, top: 112, width: 84, height: 28, borderRadius: 14, background: i === 1 ? gold : 'transparent', border: `1px solid ${i === 1 ? gold : '#3a3128'}` }}><span style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', top: 8, fontSize: 10, fontWeight: 700, color: i === 1 ? bg : mut }}>{l}</span></Box>)}
      {v === 0 && [0, 1, 2, 3, 4].map((i) => <Box key={i} s={{ left: 130, top: 170 + i * 62, width: 540, height: 50 }}>
        <Line x={0} y={6} w={150 + (i % 3) * 30} h={11} col={ink} /><Line x={0} y={28} w={260} h={6} col={mut} />
        <Box s={{ left: 300, top: 14, width: 180, height: 0, borderTop: `1px dotted #4a4034` }} /><Line x={492} y={6} w={48} h={11} col={gold} />
      </Box>)}
      {v === 1 && tones.map((t, i) => <Box key={i} s={{ left: 80 + (i % 3) * 230, top: 166 + Math.floor(i / 3) * 160, width: 210, height: 146, borderRadius: 14, background: '#1f1914', border: '1px solid #2e261d' }}>
        <Box s={{ left: 8, top: 8, width: 194, height: 80, borderRadius: 10, background: grad(t[0], t[1]) }} />
        <Line x={12} y={102} w={110} h={9} col={ink} /><Line x={12} y={122} w={70} h={6} col={mut} /><Line x={152} y={102} w={40} h={9} col={gold} />
      </Box>)}
    </div>
  )
}

function Estate({ v }: { v: number }) {
  const bg = '#f1f4f7', navy = '#0f2a43', mut = '#7b8a98', ac = '#c8a45c'
  const sky: [string, string][] = [['#9bb7d0', '#5d84a6'], ['#c9d6df', '#94a9ba'], ['#b4c6a8', '#7f9a72'], ['#d8c6a8', '#b49a72']]
  return (
    <div style={{ width: 800, height: 500, background: bg, position: 'relative', fontFamily: 'Manrope, sans-serif' }}>
      <T x={32} y={22} size={17} col={navy} f="Space Grotesk, sans-serif">velora<span style={{ color: ac }}>.</span></T>
      {['Buy', 'Rent', 'Sell', 'Contact'].map((l, i) => <T key={l} x={480 + i * 64} y={26} size={11} col={mut} w={600}>{l}</T>)}
      {v === 0 && <>
        <Box s={{ left: 32, top: 68, width: 736, height: 260, borderRadius: 18, background: grad('#7ea0bf', '#3b5f80', 170), overflow: 'hidden' }}>
          <Box s={{ left: 380, top: 70, width: 90, height: 190, background: '#27435f', borderRadius: '4px 4px 0 0' }} />
          <Box s={{ left: 480, top: 40, width: 120, height: 220, background: '#1c3550', borderRadius: '4px 4px 0 0' }} />
          <Box s={{ left: 610, top: 100, width: 100, height: 160, background: '#2f4d6b', borderRadius: '4px 4px 0 0' }} />
          {Array.from({ length: 12 }).map((_, i) => <Box key={i} s={{ left: 494 + (i % 3) * 34, top: 56 + Math.floor(i / 3) * 40, width: 18, height: 22, background: 'rgba(255,255,255,.22)', borderRadius: 2 }} />)}
          <T x={40} y={64} size={34} col="#fff">Find a place that</T><T x={40} y={108} size={34} col="#fff">feels like home.</T>
        </Box>
        <Box s={{ left: 70, top: 292, width: 560, height: 56, borderRadius: 14, background: '#fff', boxShadow: '0 10px 30px rgba(15,42,67,.18)' }}>
          {[0, 1, 2].map((i) => <div key={i}><Line x={24 + i * 160} y={14} w={50} h={6} col={mut} /><Line x={24 + i * 160} y={30} w={90} h={9} col={navy} /></div>)}
          <Box s={{ right: 8, top: 8, width: 90, height: 40, borderRadius: 10, background: navy }} />
        </Box>
        {[0, 1, 2].map((i) => <Box key={i} s={{ left: 32 + i * 252, top: 372, width: 232, height: 100, borderRadius: 12, background: grad(sky[i][0], sky[i][1]) }} />)}
      </>}
      {v === 1 && <>
        <T x={32} y={74} size={22} col={navy}>Featured properties</T>
        {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} s={{ left: 32 + (i % 3) * 252, top: 118 + Math.floor(i / 3) * 190, width: 232, height: 174, borderRadius: 14, background: '#fff', border: '1px solid #e1e7ed' }}>
          <Box s={{ left: 8, top: 8, width: 216, height: 98, borderRadius: 10, background: grad(sky[i % 4][0], sky[i % 4][1]) }} />
          <Line x={14} y={118} w={120} h={9} col={navy} /><Line x={14} y={138} w={160} h={6} col={mut} /><Line x={14} y={152} w={80} h={6} col={mut} /><Line x={176} y={118} w={42} h={9} col={ac} />
        </Box>)}
      </>}
      {v === 2 && <>
        <Box s={{ left: 32, top: 68, width: 470, height: 270, borderRadius: 16, background: grad('#9bb7d0', '#5d84a6') }} />
        {[0, 1, 2, 3].map((i) => <Box key={i} s={{ left: 32 + i * 120, top: 350, width: 110, height: 70, borderRadius: 10, background: grad(sky[i][0], sky[i][1]) }} />)}
        <Box s={{ left: 526, top: 68, width: 242, height: 352, borderRadius: 16, background: '#fff', border: '1px solid #e1e7ed' }}>
          <Line x={20} y={22} w={170} h={14} col={navy} /><Line x={20} y={50} w={110} h={8} col={mut} /><Line x={20} y={80} w={90} h={18} col={ac} />
          {[0, 1, 2].map((i) => <div key={i}><Line x={20 + i * 76} y={124} w={56} h={44} col="#eef2f6" r={8} /></div>)}
          <Line x={20} y={192} w={200} h={7} col="#dde4ea" /><Line x={20} y={210} w={180} h={7} col="#dde4ea" /><Line x={20} y={228} w={150} h={7} col="#dde4ea" />
          <Box s={{ left: 20, top: 286, width: 202, height: 44, borderRadius: 12, background: navy }} />
        </Box>
      </>}
    </div>
  )
}

export function Mock({ kind, v = 0, img, className = '' }: { kind: MockKind; v?: number; img?: string; className?: string }) {
  if (img) return <img src={img} alt="" className={`aspect-[8/5] w-full object-cover object-top ${className}`} />
  return <Scaled className={className}>{kind === 'store' ? <Store v={v} /> : kind === 'admin' ? <Admin v={v} /> : kind === 'menu' ? <Menu v={v} /> : <Estate v={v} />}</Scaled>
}
