-- .borough/telemetry/views/contact-clicks.sql
-- title: Contact clicks a week
-- chart: bar
-- glance: true
SELECT date_trunc('week', at) AS week,
  count(*) FILTER (WHERE channel = 'booking') AS booking,
  count(*) FILTER (WHERE channel = 'email') AS email
FROM records
WHERE app = 'jxd/web' AND name = 'ContactClicked'
GROUP BY 1 ORDER BY 1
