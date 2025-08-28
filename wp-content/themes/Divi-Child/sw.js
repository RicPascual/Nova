// Service Worker for United Garage Doors
// Provides offline capabilities and performance optimization

const CACHE_NAME = 'elite-garage-doors-v2.0';
const urlsToCache = [
    '/',
    '/wp-content/themes/Divi-Child/style.css',
    '/wp-content/themes/Divi-Child/js/custom.js',
    '/wp-content/themes/Divi-Child/js/smart-features.js',
    '/wp-content/themes/Divi-Child/js/interactive-elements.js',
    '/wp-content/themes/Divi-Child/manifest.json',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    // Critical images for offline use
    '/wp-content/themes/Divi-Child/images/icon-192x192.png',
    '/wp-content/themes/Divi-Child/images/icon-512x512.png'
];

// Install event - cache resources
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                // Return cached version or fetch from network
                if (response) {
                    return response;
                }
                return fetch(event.request);
            }
        )
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for form submissions
self.addEventListener('sync', function(event) {
    if (event.tag === 'contact-form-sync') {
        event.waitUntil(
            // Handle offline form submissions
            handleOfflineFormSubmission()
        );
    }
});

// Push notifications for emergency services
self.addEventListener('push', function(event) {
    const options = {
        body: event.data ? event.data.text() : 'Emergency garage door service available 24/7',
        icon: '/wp-content/themes/Divi-Child/images/icon-192x192.png',
        badge: '/wp-content/themes/Divi-Child/images/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'call',
                title: 'Call Now',
                icon: '/wp-content/themes/Divi-Child/images/call-icon.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/wp-content/themes/Divi-Child/images/close-icon.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification('United Garage Doors', options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', function(event) {
    event.notification.close();

    if (event.action === 'call') {
        // Open phone dialer
        event.waitUntil(
            clients.openWindow('tel:+1-555-GARAGE')
        );
    } else {
        // Open website
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Handle offline form submissions
function handleOfflineFormSubmission() {
    return new Promise(function(resolve, reject) {
        // Get stored form data from IndexedDB
        const request = indexedDB.open('GarageDoorForms', 1);
        
        request.onsuccess = function(event) {
            const db = event.target.result;
            const transaction = db.transaction(['forms'], 'readonly');
            const store = transaction.objectStore('forms');
            const getAllRequest = store.getAll();
            
            getAllRequest.onsuccess = function() {
                const forms = getAllRequest.result;
                
                // Submit each form
                const promises = forms.map(function(formData) {
                    return fetch('/wp-admin/admin-ajax.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: new URLSearchParams(formData)
                    }).then(function(response) {
                        if (response.ok) {
                            // Remove from IndexedDB after successful submission
                            const deleteTransaction = db.transaction(['forms'], 'readwrite');
                            const deleteStore = deleteTransaction.objectStore('forms');
                            deleteStore.delete(formData.id);
                        }
                        return response;
                    });
                });
                
                Promise.all(promises)
                    .then(function() {
                        resolve();
                    })
                    .catch(function(error) {
                        reject(error);
                    });
            };
        };
        
        request.onerror = function() {
            reject(new Error('Failed to open IndexedDB'));
        };
    });
}