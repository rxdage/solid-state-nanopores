(function () {
  // The browser generates all curves in relative units.
  const families = {
    usb: [[2600, 0.64],[5200,0.35],[7800,0.27],[10400,0.24],[13000,0.2],[15600,0.17]],
    single: [[180000, 0.22]], alias: [[720,0.56],[960,0.42],[1200,0.28]],
    dcdc: [[60000,0.54],[120000,0.23]], kick: [[300000,0.46]]
  };
  const make = mode => {
    const f = Array.from({length:740},(_,i) => 20 * Math.pow(25000, i/739));
    Object.values(families).flat().forEach(([v]) => f.push(v*0.993,v,v*1.007));
    f.sort((a,b) => a-b);
    const peak = f.map((v,i) => {
      let a = (0.026 + 1.1/v) * (1 + 0.1*Math.sin(2.71*i) + 0.11*Math.cos(.47*i));
      for (const [name,lines] of Object.entries(families)) {
        const gain = (mode > 0 && name === 'alias') || (mode === 2 && name === 'usb') ? 0.025 : 1;
        for(const [center,h] of lines) a += gain*h*Math.exp(-Math.pow(Math.log(v/center)*380,2));
      }
      return a;
    });
    return {f,peak};
  };
  const low = filtered => {
    const f = Array.from({length:601},(_,i) => 25000*i/600);
    const peak = f.map((v,i) => (0.025+0.004*Math.cos(2*i)+0.002*Math.sin(.74*i)) + (filtered?0:0.022+0.13*Math.exp(-Math.pow((v-6400)/96,2))));
    return {f,peak};
  };
  window.SPECTRA = {families, curves:{before:make(0),fw:make(1),sw:make(2)}, low:{pick:low(false),filtered:low(true)}};
})();
