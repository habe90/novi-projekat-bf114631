import {z} from 'zod';
export const credentialsSchema=z.object({email:z.string().email('Unesite ispravnu email adresu.').transform(v=>v.toLowerCase()),password:z.string().min(10,'Lozinka mora imati najmanje 10 znakova.')});
export const registrationSchema=credentialsSchema.extend({name:z.string().trim().min(2,'Unesite ime.')});
