module.exports = async function(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'Método no permitido'});
 const key=process.env.AZURE_PREDICTION_KEY;
 const url=process.env.AZURE_PREDICTION_URL;
 if(!key||!url)return res.status(503).json({error:'Faltan variables de Azure en Vercel'});
 try{
 let body=req.body;
 if(!Buffer.isBuffer(body)){if(typeof body==='string')body=Buffer.from(body);else{const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>4000000)return res.status(413).json({error:'Imagen demasiado grande'});chunks.push(chunk);}body=Buffer.concat(chunks);}}
 if(!body.length||body.length>4000000)return res.status(400).json({error:'Imagen inválida o demasiado grande'});
 const r=await fetch(url,{method:'POST',headers:{'Prediction-Key':key,'Content-Type':'application/octet-stream'},body});
 if(!r.ok)return res.status(502).json({error:'Azure respondió con código '+r.status});
 const data=await r.json();return res.status(200).json({predictions:data.predictions});
 }catch{return res.status(500).json({error:'No se pudo conectar con Azure'});}
};
