import { loadConfig, DEFAULT_WHATSAPP_NUMBER } from '@/config/appConfig';
import { createWhatsAppContact, normalizeWhatsAppNumber, whatsAppUrl } from '@/domain/value-objects/WhatsAppContact';

describe('WhatsApp number handling', () => {
  it.each([
    ['201015550404', '201015550404'],
    ['+20 101 555 0404', '201015550404'],
    ['+20-101-555-0404', '201015550404'],
    ['(20) 1015550404', '201015550404'],
    ['00201015550404', '201015550404'],
  ])('normalizes %s', (input, expected) => {
    expect(normalizeWhatsAppNumber(input)).toBe(expected);
  });

  it.each(['', '   ', undefined, null, 'abc', '01015550404', '12345', '+0201015550404', '2010155504041234567', 'wa.me/201015550404'])(
    'rejects %s (a local or malformed number could open a chat with the wrong person)',
    (input) => {
      expect(normalizeWhatsAppNumber(input as string | undefined | null)).toBeNull();
    },
  );

  it('builds the exact direct-chat URL', () => {
    expect(whatsAppUrl('201015550404')).toBe('https://wa.me/201015550404');
    expect(createWhatsAppContact('201015550404', '01015550404')).toEqual({
      number: '201015550404',
      display: '01015550404',
      url: 'https://wa.me/201015550404',
    });
  });

  it('falls back to +digits for display', () => {
    expect(createWhatsAppContact('+20 101 555 0404')?.display).toBe('+201015550404');
  });
});

describe('WhatsApp and support configuration', () => {
  it('defaults to the official Wazzan WhatsApp number', () => {
    const c = loadConfig({});
    expect(DEFAULT_WHATSAPP_NUMBER).toBe('201015550404');
    expect(c.whatsapp).toEqual({ number: '201015550404', display: '01015550404', url: 'https://wa.me/201015550404' });
  });

  it('can be overridden or hidden', () => {
    expect(loadConfig({ VITE_SUPPORT_WHATSAPP: '+971 50 123 4567', VITE_SUPPORT_WHATSAPP_DISPLAY: '050 123 4567' }).whatsapp).toEqual({
      number: '971501234567',
      display: '050 123 4567',
      url: 'https://wa.me/971501234567',
    });
    expect(loadConfig({ VITE_SUPPORT_WHATSAPP: '' }).whatsapp).toBeNull();
    expect(loadConfig({ VITE_SUPPORT_WHATSAPP: '01015550404' }).whatsapp).toBeNull();
  });

  it('keeps support hours optional, with an Arabic variant that falls back to the English text', () => {
    expect(loadConfig({}).supportHours).toBe('');
    const c = loadConfig({ VITE_SUPPORT_HOURS: 'Sun-Thu 9-17' });
    expect([c.supportHours, c.supportHoursAr]).toEqual(['Sun-Thu 9-17', 'Sun-Thu 9-17']);
    expect(loadConfig({ VITE_SUPPORT_HOURS: 'Sun-Thu 9-17', VITE_SUPPORT_HOURS_AR: 'الأحد-الخميس' }).supportHoursAr).toBe('الأحد-الخميس');
  });
});
