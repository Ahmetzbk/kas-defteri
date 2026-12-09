/* The app's page lives on the phone, so it calls the Worker by its full address (the Worker allows the app's origins by CORS). On the web the path stays relative. */
import { yerli } from './yerli.js';
export const adres = (y) => (yerli() ? 'https://kas-defteri.ozbekahmet329.workers.dev' : '') + y;
