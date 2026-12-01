import { describe, expect, it } from 'vitest';
import { contactPrefill, validateContact, whatsappUrl } from '@/lib/wma-data';
describe('WMA service requests', () => {
 it('prefills the engineering request from the service URL value', () => { const result = contactPrefill('ingenierie-digitale'); expect(result.subject).toBe('Demande d’information – Ingénierie digitale'); expect(result.message).toContain('ingénierie digitale'); });
 it.each([['marketing-digital','Marketing digital'],['graphisme-et-communication','Graphisme et communication'],['formation-et-coaching','Formation et coaching']])('prefills %s without confusing services', (id,title) => { expect(contactPrefill(id).subject).toBe(`Demande d’information – ${title}`); });
 it('does not invent a request for an unknown service', () => { expect(contactPrefill('unknown')).toEqual({ subject: '', message: '' }); });
 it('opens WhatsApp using the explicitly confirmed Senegal number', () => { expect(whatsappUrl('Bonjour')).toBe('https://wa.me/221784552870?text=Bonjour'); });
 it('encodes the editable WhatsApp message without changing it', () => { const url = whatsappUrl('Bonjour WMA, parlons de mon projet à Dakar.'); expect(url).not.toBeNull(); if (!url) return; expect(new URL(url).searchParams.get('text')).toBe('Bonjour WMA, parlons de mon projet à Dakar.'); });
 it('validates all five requested contact fields', () => { expect(Object.keys(validateContact({ name:'',email:'invalid',phone:'abc',subject:'',message:'' }))).toEqual(['name','email','phone','subject','message']); });
 it('accepts a complete valid contact request', () => { expect(validateContact({ name:'Camille Martin',email:'camille@example.com',phone:'+33 6 19 56 45 21',subject:'Projet de site web',message:'Bonjour, je souhaite discuter de mon projet.' })).toEqual({}); });
});
