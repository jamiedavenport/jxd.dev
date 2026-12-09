-- .borough/telemetry/views/contact-page.sql
-- title: Contact page to a booking or an email
-- chart: funnel
-- steps: /contact/, ContactClicked
-- within: 1 day
SELECT * FROM records WHERE app = 'jxd/web'
