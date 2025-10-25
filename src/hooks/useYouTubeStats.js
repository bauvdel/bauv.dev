import { useState, useEffect } from 'react';
import { personalInfo } from '../data/config';

export function useYouTubeStats() {
  const [subscribers, setSubscribers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchYouTubeSubscribers() {
      const { youtubeApiKey, youtubeChannelId } = personalInfo.api;

      if (!youtubeApiKey || !youtubeChannelId) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${youtubeChannelId}&key=${youtubeApiKey}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch YouTube data');
        }

        const data = await response.json();
        const subscriberCount = data.items[0]?.statistics?.subscriberCount;

        if (subscriberCount) {
          setSubscribers(parseInt(subscriberCount, 10));
        } else {
          throw new Error('Subscriber count not found');
        }
      } catch (err) {
        setError(err.message);
        console.error('YouTube API Error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchYouTubeSubscribers();
  }, []);

  return { subscribers, loading, error };
}
