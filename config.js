/* SR Cube Organics — shop settings.
   Leave firebase as null to run in DEMO mode (logins and orders stay in the visitor's browser,
   OTP is always 123456, payments use a practice screen).
   To go live, paste the Firebase web config here (see SETUP-GUIDE). */
window.SR_CONFIG = {
  firebase: null,
  /* firebase: {
       apiKey: "…", authDomain: "…", projectId: "…", storageBucket: "…", messagingSenderId: "…", appId: "…"
     }, */
  functionsRegion: 'asia-south1',
  whatsapp: '917557551333',
  deliveryFee: 0,            /* delivery charge in rupees for home delivery (0 = free) */
  freeDeliveryAbove: 0,      /* free delivery when the order is at least this much (0 = off) */
  deliveryPincodes: ['560'], /* home delivery only to pincodes starting with these */
  codEnabled: true           /* show Cash on delivery / Pay at store */
};
