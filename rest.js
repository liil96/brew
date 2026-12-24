// ISO date-only strings use UTC midnight, so DST cannot change the day count.
function restLabel({roast,date}){
 if(!roast)return 'Roast date unknown'
 const days=(Date.parse(date)-Date.parse(roast))/86400000
 if(!Number.isInteger(days))return 'Check dates'
 if(days<0)return 'Brew date precedes roast'
 return days+(days===1?' day':' days')+' since roast'
}
function restRow(bag,date){
 if(!bag)return ''
 const label=bag.roast?restLabel({roast:bag.roast,date}):'Add roast date in Bags'
 return '<div class="wide doseCost" role="status"><span>Bean rest</span><strong>'+label+'</strong></div>'
}
