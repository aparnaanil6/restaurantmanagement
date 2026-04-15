# Laravel WebSocket Real-Time Implementation Guide

This document outlines the implementation of Laravel WebSockets for real-time notifications and order status updates.

## Architecture Overview

**Stack:**
- **Backend**: Laravel 13 + Broadcasting
- **Frontend**: React + Laravel Echo + Pusher.js  
- **WebSocket Server**: Pusher (or local alternative)
- **Event Broadcasting**: Laravel Events with ShouldBroadcast

## Components Implemented

### 1. Laravel Events

Three main events broadcast real-time updates:

#### AssistanceRequested
- **Channel**: `admin.assistance` (public)
- **Event**: `assistance.requested`
- **Data**: Table ID, number, request timestamp, status
- **Trigger**: User requests assistance (POST /table/{table}/assistance)
- **Listener**: Admin notification dropdown

```php
// Dispatched in AssistanceController@requestAssistance
AssistanceRequested::dispatch($tableRecord);
```

#### AssistanceConfirmed
- **Channel**: `table.{table_number}` (private)
- **Event**: `assistance.confirmed`
- **Data**: Table number, status reset to 'none'
- **Trigger**: Admin sends staff (PATCH /dashboard/tables/{table}/assistance)
- **Listener**: User's "Request Staff Assistance" button

```php
// Dispatched in AssistanceController@acknowledgeAssistance
AssistanceConfirmed::dispatch($table);
```

#### OrderStatusUpdated
- **Channels**: `order.{order_id}` (private) + `table.{table_number}` (public)
- **Event**: `order.status-updated`
- **Data**: Order ID, status, estimated time
- **Trigger**: Admin updates order status (PATCH /dashboard/orders/{order}/status)
- **Listener**: Order tracking page, table's public channel

```php
// Dispatched in AdminController@updateStatus
OrderStatusUpdated::dispatch($order);
```

### 2. React Components

#### useEcho Hook
Two custom React hooks for WebSocket listeners:

```typescript
export function useEchoChannel(
    channelName: string,
    onEvent: (data: any) => void,
    eventName?: string
)

export function useEchoPrivateChannel(
    channelName: string,
    onEvent: (data: any) => void,
    eventName?: string
)
```

**Location**: `resources/js/hooks/useEcho.ts`

#### AdminLayout
- **Listens to**: `admin.assistance` public channel
- **Event**: `assistance.requested`
- **Updates**: Assistance requests list in real-time
- **Action**: Dropdown shows new requests instantly when user requests help

#### DigitalMenu
- **Listens to**: `table.{tableNumber}` private channel
- **Event**: `assistance.confirmed`
- **Updates**: Assistance button re-enables when admin sends staff
- **Action**: User sees button change from "Pending..." to "Request Staff Assistance"

#### OrderTracking
- **Listens to**: `order.{orderId}` private channel
- **Event**: `order.status-updated`
- **Updates**: Order status, progress bar, estimated time
- **Action**: User sees live progress updates without page refresh

### 3. Broadcasting Configuration

**File**: `config/broadcasting.php`

Default broadcaster is set to Pusher. For development:

```php
'default' => env('BROADCAST_DRIVER', 'pusher'),

'connections' => [
    'pusher' => [
        'driver' => 'pusher',
        'key' => env('PUSHER_APP_KEY'),
        'secret' => env('PUSHER_APP_SECRET'),
        'app_id' => env('PUSHER_APP_ID'),
        // ... host, port, scheme configuration
    ],
    // ... other drivers
]
```

## Setup Instructions

### 1. Environment Configuration

Add these to your `.env` file:

```env
# Broadcasting
BROADCAST_CONNECTION=pusher

# Pusher credentials (get from pusher.com)
PUSHER_APP_ID=your_app_id
PUSHER_APP_KEY=your_app_key
PUSHER_APP_SECRET=your_app_secret
PUSHER_APP_CLUSTER=mt1

# Frontend Vite variables
VITE_PUSHER_APP_KEY=your_app_key
VITE_PUSHER_APP_CLUSTER=mt1
```

### 2. Queue Configuration

Ensure queue is configured (broadcasts are queued by default):

```env
QUEUE_CONNECTION=database
```

Run migration then start queue worker:

```bash
php artisan queue:work
```

### 3. Pusher Setup (Production / Development)

**Option A: Pusher.com** (Recommended for production)
1. Sign up at https://pusher.com
2. Create an app and get credentials
3. Add credentials to `.env`

**Option B: Local Development (Free)**

Use Soketi (open-source Pusher alternative):

```bash
npm install -g @soketi/soketi

# Run Soketi locally
soketi start
```

Update `.env`:
```env
PUSHER_HOST=localhost
PUSHER_PORT=6001
PUSHER_SCHEME=http
```

## How It Works

### User Requests Assistance

```
User clicks "Request Staff Assistance"
  ↓
[POST /table/{table}/assistance]
  ↓
AssistanceController@requestAssistance triggered
  - Updates DB: status = 'requested'
  - Dispatches: AssistanceRequested event
  ↓
Laravel broadcasts to admin.assistance channel
  ↓
Admin's browser receives via Laravel Echo
  - useEchoChannel listener fires
  - setAssistanceRequestsState called
  - Notification dropdown updates instantly ⚡
```

### Admin Sends Staff

```
Admin clicks "Send Staff"
  ↓
[PATCH /dashboard/tables/{table}/assistance]
  ↓
AssistanceController@acknowledgeAssistance triggered
  - Updates DB: status = 'none', assistance_requested_at = null
  - Dispatches: AssistanceConfirmed event
  ↓
Laravel broadcasts to table.{tableNumber} private channel
  ↓
User's browser receives via Laravel Echo
  - useEchoPrivateChannel listener fires
  - setAssistanceStatus('none') called
  - Button re-enables for new requests ⚡
```

### Admin Updates Order Status

```
Admin changes order status (e.g., "received" → "preparing")
  ↓
[PATCH /dashboard/orders/{order}/status]
  ↓
AdminController@updateStatus triggered
  - Updates DB: status = 'preparing'
  - Dispatches: OrderStatusUpdated event
  ↓
Laravel broadcasts to both channels:
  - order.{orderId} (private - order owner only)
  - table.{tableNumber} (public - entire table)
  ↓
Order tracking page receives via Laravel Echo
  - useEchoPrivateChannel listener fires
  - setOrder state updated with new status
  - Progress bar animates, time updates ⚡
```

## Private vs Public Channels

**Public Channels** (`Channel`)
- No authentication required
- Used for broadcast to many users (e.g., admin notifications)
- Example: `admin.assistance`

**Private Channels** (`PrivateChannel`)
- Requires authentication + authorization
- Laravel routes `/broadcasting/auth` for validation
- Used for sensitive data (e.g., order updates by owner only)
- Prefixed with `private-` in Pusher
- Example: `table.T01`, `order.123`

## Testing Real-Time Features

### 1. Test Admin Notifications
1. Open admin dashboard in one browser
2. Open menu page in another browser
3. Click "Request Staff Assistance" on menu
4. Watch notification badge update instantly on admin ✓

### 2. Test Order Status Updates
1. Open order tracking page
2. Update order status in admin panel
3. Watch progress bar and status update instantly ✓

### 3. Test Button Reset
1. Request assistance on menu
2. Watch "Pending approval..." text
3. Send staff from admin
4. Watch button re-enable for new request ✓

## Troubleshooting

### Notifications not appearing?
1. Check `BROADCAST_CONNECTION` is `pusher` not `log`
2. Verify queue worker is running: `php artisan queue:work`
3. Check Laravel/Pusher credentials in `.env`
4. Open browser console for Echo connection logs

### WebSocket connection failed?
1. Verify Pusher/Soketi is running
2. Check `PUSHER_HOST`, `PUSHER_PORT`, `PUSHER_SCHEME`
3. Ensure Pusher credentials match between `.env` and `config/broadcasting.php`

### Private channel authorization failing?
1. Ensure user is authenticated
2. Check `routes/web.php` has correct route binding
3. Verify `broadcasting/auth` route exists (auto-created by Laravel)

## Performance Notes

- **No polling**: Eliminated 2s-5s polling intervals
- **Real-time**: Events delivered in milliseconds
- **Scalable**: Pusher handles connection management
- **Bandwidth**: Reduced compared to continuous polling

## Files Modified/Created

**Backend:**
- `config/broadcasting.php` (created)
- `app/Events/AssistanceRequested.php` (created)
- `app/Events/AssistanceConfirmed.php` (created)
- `app/Events/OrderStatusUpdated.php` (created)
- `app/Http/Controllers/AssistanceController.php` (updated)
- `app/Http/Controllers/AdminController.php` (updated)

**Frontend:**
- `resources/js/lib/echo.ts` (created)
- `resources/js/hooks/useEcho.ts` (created)
- `resources/js/Layouts/AdminLayout.tsx` (updated)
- `resources/js/Pages/DigitalMenu.tsx` (updated)
- `resources/js/Pages/OrderTracking.tsx` (updated)

**Configuration:**
- `.env.example` (updated with Pusher variables)

## Next Steps (Optional Enhancements)

1. **Server-Sent Events (SSE)**: Alternative to Pusher for simpler deployments
2. **Notification Sounds**: Play sound when assistance requested
3. **User Presence**: Show online staff members
4. **Typing Indicators**: Real-time feedback for kitchen
5. **Photo/Video**: Send menu photos to kitchen display system
