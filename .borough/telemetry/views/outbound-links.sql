-- .borough/telemetry/views/outbound-links.sql
-- title: Outbound links in the last 30 days
-- chart: table
SELECT host, count(*) AS clicks, count(DISTINCT visitor) AS visitors
FROM records
WHERE app = 'jxd/web' AND name = 'OutboundLinkClicked' AND at > now() - interval '30 days'
GROUP BY 1 ORDER BY 2 DESC
LIMIT 25
