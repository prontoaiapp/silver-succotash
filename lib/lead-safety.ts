// Client-side checks preserve the legacy Apps Script payload and are not a server security boundary.
export function validateLeadContact({nome,whatsapp,email,cidade}: {nome:string;whatsapp:string;email:string;cidade:string}): string {
  if (!nome.trim() || nome.trim().length > 150) return 'Informe um nome válido (até 150 caracteres).';
  const digits=whatsapp.replace(/\D/g,'');
  if (digits.length < 10 || digits.length > 11) return 'Informe um WhatsApp válido com DDD.';
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return 'Informe um e-mail válido.';
  if (!cidade.trim() || cidade.trim().length > 100) return 'Informe uma cidade válida.';
  return '';
}
// This records the user's browser-reported acceptance in the already supported opinion field.
// The receiving service must supply a trustworthy timestamp and durable audit record.
export function appendAcceptance(opiniao:string):string {
  return opiniao+' | Aceite declarado: Termos Gerais de Uso v3.2; Política de Privacidade v2.1 | Data informada pelo navegador: '+new Date().toISOString();
}
