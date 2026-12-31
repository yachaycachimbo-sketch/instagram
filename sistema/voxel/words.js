// "palabra|inicio" separados por ·  ; el fin es el inicio de la siguiente
export function words(s,end){const w=s.split('·').map(x=>{const [t,a]=x.split('|');return [t,+a,0]});w.forEach((x,i)=>x[2]=i+1<w.length?w[i+1][1]-.04:end);return w}
