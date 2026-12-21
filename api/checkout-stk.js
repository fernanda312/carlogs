// Pagamento M-Pesa via Zumbo. Variáveis no servidor: ZUMBO_API_KEY, ZUMBO_MERCHANT_ID, ZUMBO_WALLET_MPESA, ZUMBO_WEBHOOK_SECRET.
export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({message:"Método não permitido."});
 const {phone,amount,description}=req.body||{};
 if(!phone||!amount)return res.status(400).json({message:"Faltam o número e o valor."});
 const key=process.env.ZUMBO_API_KEY,merchant=process.env.ZUMBO_MERCHANT_ID,wallet=process.env.ZUMBO_WALLET_MPESA;
 if(!key||!merchant||!wallet)return res.status(503).json({message:"Pagamento ainda não ligado neste servidor."});
 try{
  const r=await fetch("https://api.zumbo.co.mz/v1/charges",{method:"POST",
   headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
   body:JSON.stringify({merchant_id:merchant,wallet_id:wallet,method:"mpesa",phone:String(phone),amount:Number(amount),currency:"MZN",description:description||"Plano CarLogs"})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)return res.status(502).json({message:"O pagamento não foi aceite. Tente outra vez."});
  return res.status(200).json({message:"Confirme o pagamento no seu telemóvel.",charge:j.id||null});
 }catch(e){return res.status(502).json({message:"Sem ligação ao pagamento. Tente outra vez."})}
}