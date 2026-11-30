-- Inspect actionable bookings assigned to inactive providers after the fixture cutoff.
SELECT a.id, a.provider_id, a.starts_at, a.status
FROM appointments AS a
JOIN providers AS p ON p.id = a.provider_id
WHERE p.active = 0
  AND a.starts_at >= '2030-01-01 00:00'
  AND a.status IN ('booked', 'pending')
ORDER BY a.id;

-- Identify exact-slot collisions among appointments that occupy capacity.
SELECT provider_id, starts_at, COUNT(*) AS appointment_count
FROM appointments
WHERE status IN ('booked', 'pending')
GROUP BY provider_id, starts_at
HAVING COUNT(*) > 1
ORDER BY provider_id, starts_at;

-- Include providers with no appointments in the distribution.
SELECT p.id AS provider_id, COUNT(a.id) AS appointment_count
FROM providers AS p
LEFT JOIN appointments AS a ON a.provider_id = p.id
GROUP BY p.id
ORDER BY p.id;
