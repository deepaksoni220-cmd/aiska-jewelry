import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ring: resolve(__dirname, 'diamond-ring.html'),
        about: resolve(__dirname, 'about-us.html'),
        contact: resolve(__dirname, 'contact-us.html'),
        privacy: resolve(__dirname, 'privacy-policy.html'),
        returns: resolve(__dirname, 'return-refund-policy.html'),
        shipping: resolve(__dirname, 'shipping-policy.html'),
        terms: resolve(__dirname, 'terms-and-conditions.html'),
        care: resolve(__dirname, 'jewelry-care.html'),
      },
    },
  },
});
