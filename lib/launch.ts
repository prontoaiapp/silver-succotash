export const indexEnabled=process.env.NEXT_PUBLIC_SITE_INDEXABLE==='true';
export const officialOrigin='https://www.prontoaiapp.com.br';
export function registrationUrl(){const value=process.env.NEXT_PUBLIC_OPS_SIGNUP_URL;try{if(value){const url=new URL(value);if(url.protocol==='https:'&&!url.username&&!url.password)return url.href}}catch{}return indexEnabled?null:'https://prontoaiapp.com.br/#cadastro'}
