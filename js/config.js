/**
 * PSYCHE.OS STANDALONE - PLIK KONFIGURACYJNY I PŁATNOŚCI STRIPE
 * Konfiguracja cenowa (zgodna z dyrektywą Omnibus), klucze autoryzacyjne oraz dane sprzedawcy.
 */

window.PSYCHE_CONFIG = {
  // Cennik (PLN)
  PRICE_REGULAR: 50.00,
  PRICE_DISCOUNTED: 25.00,
  
  // Kody promocyjne uprawniające do zniżki 50% (do kwoty 25,00 zł)
  DISCOUNT_CODES: ['START50', 'RABAT50', 'PSYCHE50'],

  // Skróty SHA-256 kodów odblokowujących pełny raport bezpłatnie (bez płatności)
  FREE_ACCESS_CODE_HASHES: [
    '88866971e72de3444043d0059e9dfd8623d54dd44276b8b9da48ab8c556a9661'
  ],
  
  // Linki płatności Stripe Checkout (Payment Links)
  // UWAGA: W środowisku produkcyjnym zastąp poniższe linki swoimi live Payment Links ze Stripe Dashboard
  STRIPE_LINK_50PLN: 'https://buy.stripe.com/test_placeholder_50pln',
  STRIPE_LINK_25PLN: 'https://buy.stripe.com/test_placeholder_25pln',
  
  // Token powrotny po pomyślnej płatności Stripe (przekazywany w URL jako ?payment_token=...)
  // Automatycznie odblokowuje pełny raport i zapisuje trwały dostęp w przeglądarce
  PAYMENT_SUCCESS_TOKEN: 'psyche_verified_8841x',
  
  // Informacja o najniższej cenie z ostatnich 30 dni (wymóg dyrektywy Omnibus)
  OMNIBUS_LOWEST_PRICE_TEXT: 'Najniższa cena z 30 dni przed obniżką: 50,00 zł',
  
  // Dane sprzedawcy i nota prawna (zgodność z prawem konsumenckim w RP i UE)
  SELLER_INFO: {
    name: 'PSYCHE.OS Intelligence',
    legalForm: 'Działalność nierejestrowana / Usługi Edukacyjno-Cyfrowe',
    contactEmail: 'margrab7@o2.pl',
    address: 'Polska (obsługa cyfrowa)',
    complaintsPeriodDays: 14
  }
};
