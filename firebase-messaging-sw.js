importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCyN3J5cK0J_vgolq8p7XbisETYqHkFv1Y",
  authDomain: "chore-702c7.firebaseapp.com",
  projectId: "chore-702c7",
  storageBucket: "chore-702c7.firebasestorage.app",
  messagingSenderId: "218224838801",
  appId: "1:218224838801:web:36c45e13a2849e695d1730"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'ChoreCritter';
  const body = payload.notification?.body || 'A chore is ready for approval!';
  self.registration.showNotification(title, {
    body,
    icon: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/2728.png',
    badge: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/2728.png',
    vibrate: [250, 100, 250, 100, 400],
    tag: 'chorecritter-approval',
    renotify: true,
    data: { url: './index.html' }
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      return clients.openWindow('./index.html');
    })
  );
});
