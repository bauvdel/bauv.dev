import { useState, useEffect } from 'react';

export function useTiltifyStats() {
  const [totalRaised, setTotalRaised] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTiltifyData() {
      const clientId = import.meta.env.VITE_TILTIFY_CLIENT_ID;
      const clientSecret = import.meta.env.VITE_TILTIFY_CLIENT_SECRET;

      if (!clientId || !clientSecret) {
        setError('Tiltify credentials not configured');
        setLoading(false);
        return;
      }

      try {
        // Get OAuth access token
        const tokenResponse = await fetch('https://v5api.tiltify.com/oauth/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            grant_type: 'client_credentials',
            scope: 'public'
          })
        });

        if (!tokenResponse.ok) {
          throw new Error('Failed to get Tiltify access token');
        }

        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;

        // All campaign IDs to sum
        const campaignIds = [
          '53f6c87d-1426-4676-97e6-ee6e7a989aa3',
          'c6bd8f23-326d-4ca8-8689-a4a74903ca4e',
          '1aab319e-1585-491f-b504-aee7188b8903',
          '6da4dd2f-7f98-4687-82d6-686c947bc8f1'
        ];

        // Fetch all campaigns in parallel with authentication
        const promises = campaignIds.map(id =>
          fetch(`https://v5api.tiltify.com/api/public/campaigns/${id}`, {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          })
            .then(res => res.ok ? res.json() : null)
            .catch(() => null)
        );

        const results = await Promise.all(promises);

        // Sum up all the amounts raised
        let total = 0;
        results.forEach(data => {
          if (data?.data?.amount_raised?.value) {
            total += parseFloat(data.data.amount_raised.value);
          }
        });

        if (total > 0) {
          setTotalRaised(total);
        } else {
          throw new Error('No campaign data found');
        }
      } catch (err) {
        setError(err.message);
        console.error('Tiltify API Error:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchTiltifyData();
  }, []);

  return { totalRaised, loading, error };
}
