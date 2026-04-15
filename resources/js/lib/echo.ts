import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

// Check if Pusher credentials are available
const pusherKey = import.meta.env.VITE_PUSHER_APP_KEY;
const pusherCluster = import.meta.env.VITE_PUSHER_APP_CLUSTER || 'mt1';

// Initialize Laravel Echo only if credentials are available
let echo: Echo | null = null;

/* WebSocket initialization disabled in favor of AJAX polling
if (pusherKey && pusherKey !== 'your_pusher_app_key') {
    echo = new Echo({
        wsHost: import.meta.env.VITE_PUSHER_HOST || window.location.hostname,
        wsPort: import.meta.env.VITE_PUSHER_PORT || 6001,
        wssPort: import.meta.env.VITE_PUSHER_PORT || 6001,
        forceTLS: false,
        encrypted: false,
        enabledTransports: ['ws', 'wss'],
    });
} else {
    console.warn('Pusher credentials not configured. Real-time features will not work. Please set VITE_PUSHER_APP_KEY in your .env file.');
    // Create a mock echo object to prevent errors
    echo = {
        channel: () => ({
            listen: () => ({})
        }),
        private: () => ({
            listen: () => ({})
        }),
        leaveChannel: () => {}
    } as any;
}
*/

// Create a mock echo object to prevent errors if any component still imports this
echo = {
    channel: () => ({
        listen: () => ({})
    }),
    private: () => ({
        listen: () => ({})
    }),
    leaveChannel: () => {}
} as any;

export default echo;
