// Flight values use the same units and charge rate as the hangar and simulation.
export function flightComparison(kit){
  return [
    ['Cruise speed',Math.round(kit.cruise*3.6),'km/h',1],
    ['Boost speed',Math.round(kit.boost*3.6),'km/h',1],
    ['Full boost duration',Number((1/kit.charge).toFixed(1)),'s',1],
    ['Run speed',Number((kit.run*3.6).toFixed(1)),'km/h',1],
    ['Sprint speed',Number((kit.sprint*3.6).toFixed(1)),'km/h',1]
  ]
}

export function mountSuitCompare(suits,current,click){
  const by=id=>document.getElementById(id)
  const dialog=by('suitCompare'),first=by('compareFirst'),second=by('compareSecond')
  for(const select of [first,second]){
    suits.forEach((kit,i)=>select.add(new Option(kit.title,String(i))))
    select.addEventListener('change',render)
  }
  function render(){
    const a=flightComparison(suits[Number(first.value)])
    const b=flightComparison(suits[Number(second.value)])
    const results=by('compareResults')
    const rows=a.map(([label,left,unit],i)=>{
      const right=b[i][1],delta=Number((right-left).toFixed(1))
      const row=document.createElement('div')
      row.className='compare-row'
      const title=document.createElement('span')
      title.textContent=label
      const values=document.createElement('strong')
      values.textContent=left+' '+unit+'  /  '+right+' '+unit
      const diff=document.createElement('small')
      diff.textContent=delta===0?'Equal':(delta>0?'+':'')+delta+' '+unit+' for second suit'
      row.append(title,values,diff)
      return row
    })
    results.replaceChildren(...rows)
  }
  by('compareSuits').onclick=()=>{
    first.value=String(current())
    second.value=String((current()+1)%suits.length)
    render()
    dialog.showModal()
    click?.()
  }
  by('closeCompare').onclick=()=>dialog.close()
  by('swapCompare').onclick=()=>{
    const previous=first.value
    first.value=second.value
    second.value=previous
    render()
    click?.()
  }
  dialog.addEventListener('close',()=>by('compareSuits').focus({preventScroll:true}))
  return {get open(){return dialog.open}}
}
