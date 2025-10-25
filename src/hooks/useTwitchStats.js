import { useState, useEffect } from 'react';
import { personalInfo } from '../data/config';

export function useTwitchStats() {
  const [followers, setFollowers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTwitchFollowers() {
      const { twitchClientId, twitchAccessToken } = personalInfo.api;

      if (!twitchClientId || !twitchAccessToken) {
        setLoading(false);
        return;
      }

      try {
        // First, get the user ID
        const userResponse = await fetch('https://api.twitch.tv/helix/users?login=bauvdel', {
          headers: {
            'Client-ID': twitchClientId,
            'Authorization': `Bearer ${twitchAccessToken}`,
          },
        });

        if (!userResponse.ok) {
          throw new Error('Failed to fetch Twitch user data');
        }

        const userData = await userResponse.json();
        const userId = userData.data[0]?.id;

        if (!userId) {
          throw new Error('User not found');
        }

        // Get followers count
        const followersResponse = await fetch(`https://api.twitch.tv/helix/channels/followers?broadcaster_id=${userId}`, {
          headers: {
            'Client-ID': twitchClientId,
            'Authorization': `Bearer ${twitchAccessToken}`,
          },
        });

        if (!followersResponse.ok) {
          throw new Error('Failed to fetch Twitch followers');
        }

        const followersData = await followersResponse.json();
        setFollowers(followersData.total);
      } catch (err) {
        setError(err.message);
        console.error('Twitch API Error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchTwitchFollowers();
  }, []);

  return { followers, loading, error };
}
