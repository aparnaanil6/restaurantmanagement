import { useEffect, useCallback } from 'react';
import echo from '../lib/echo';

export function useEchoChannel(
    channelName: string,
    onEvent: (data: any) => void,
    eventName?: string
) {
    useEffect(() => {
        if (!echo || !echo.channel) {
            console.warn('Echo not initialized. Skipping channel subscription.');
            return;
        }

        const channel = echo.channel(channelName);
        const actualEventName = eventName || '.';

        const listener = channel.listen(actualEventName, (data: any) => {
            onEvent(data);
        });

        return () => {
            if (channel && typeof channel.stopListening === 'function') {
                channel.stopListening(actualEventName);
            }
            if (echo && typeof echo.leaveChannel === 'function') {
                echo.leaveChannel(channelName);
            }
        };
    }, [channelName, onEvent, eventName]);
}

export function useEchoPrivateChannel(
    channelName: string,
    onEvent: (data: any) => void,
    eventName?: string
) {
    useEffect(() => {
        if (!echo || !echo.private) {
            console.warn('Echo not initialized. Skipping private channel subscription.');
            return;
        }

        const channel = echo.private(channelName);
        const actualEventName = eventName || '.';

        const listener = channel.listen(actualEventName, (data: any) => {
            onEvent(data);
        });

        return () => {
            if (channel && typeof channel.stopListening === 'function') {
                channel.stopListening(actualEventName);
            }
            if (echo && typeof echo.leaveChannel === 'function') {
                echo.leaveChannel(channelName);
            }
        };
    }, [channelName, onEvent, eventName]);
}
