export default async () => {
 const url='https://worldbeyblade.org/tournaments/battle-of-the-4-kingdoms-beyblade-south-qualifier/';
 try {
 const r=await fetch(url,{signal:AbortSignal.timeout(10000)}); if(!r.ok) throw Error('WBO HTTP '+r.status);
 const html=await r.text(); const text=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
 const matches=[...text.matchAll(/\b(\d{1,3})\s*(?:\/|out of)\s*(\d{1,3})\s*(?:participants|players|bladers|spots)\b/gi)];
 const pairs=[...new Set(matches.map(m=>m[1]+'/'+m[2]))]; if(pairs.length!==1) throw Error('Registration count not recognized');
 const [count,capacity]=pairs[0].split('/').map(Number); if(count>capacity||capacity<1) throw Error('Invalid count');
 return Response.json({count,capacity,updated:new Date().toISOString()},{headers:{'Cache-Control':'public, max-age=300'}});
 } catch(e){return Response.json({error:e.message},{status:502,headers:{'Cache-Control':'no-store'}});}
};
