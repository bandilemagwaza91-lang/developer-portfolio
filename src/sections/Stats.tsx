import Icon from '../components/icons'
export default function Stats() {
  return <section className="border-y border-white/10 bg-[#12141b]"><div className="wrap grid sm:grid-cols-2 lg:grid-cols-4 py-4 gap-y-4">
    {([['code','4+','Projects Built'],['cap','BICT','DUT'],['bulb','Continuous Learner','Always exploring'],['rocket','Future-Focused','Building what’s next']] as const).map(([i,a,b])=>
    <div key={a} className="flex items-center gap-5 px-8 lg:border-r last:border-0 border-white/10"><span className="text-violet-500"><Icon n={i} size={40}/></span><div><b className="text-lg">{a}</b><p className="text-sm text-slate-400">{b}</p></div></div>)}
  </div></section>
}
